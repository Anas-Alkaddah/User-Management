
import usersData from '../data/users';


let users = [...usersData];


const generateId = () => {
  return Math.max(...users.map(user => user.id), 0) + 1;
};


const saveUsers = () => {
  localStorage.setItem('users', JSON.stringify(users));
};


const loadUsers = () => {
  const savedUsers = localStorage.getItem('users');
  if (savedUsers) {
    users = JSON.parse(savedUsers);
  }
  return users;
};

export const getUsers = async () => {
  try {
    
    users = loadUsers();
    return [...users];
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

export const createUser = async (userData) => {
  try {
    const newUser = {
      ...userData,
      id: generateId(),
      status: userData.status || 'active',
      role: userData.role || 'viewer',
      joinDate: new Date().toISOString().split('T')[0] 
    };
    
    users.push(newUser);
    saveUsers();
    return newUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

export const updateUser = async (id, userData) => {
  try {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    
    const updatedUser = {
      ...users[userIndex],
      ...userData,
      id: id 
    };
    
    users[userIndex] = updatedUser;
    saveUsers();
    return updatedUser;
  } catch (error) {
    console.error(`Error updating user ${id}:`, error);
    throw error;
  }
};

export const deleteUser = async (id) => {
  try {
    users = users.filter(user => user.id !== id);
    saveUsers();
    return { success: true };
  } catch (error) {
    console.error(`Error deleting user ${id}:`, error);
    throw error;
  }
};


export const updateUsersData = async (usersData) => {
  try {
    const fs = await import('fs/promises');
    const path = await import('path');
    
    const filePath = path.join(process.cwd(), 'src', 'data', 'users.js');
    const fileContent = `const users = ${JSON.stringify(usersData, null, 2)};\n\nexport default users;`;
    
    await fs.writeFile(filePath, fileContent, 'utf8');
    return { success: true };
  } catch (error) {
    console.error('Error updating users data:', error);
    throw error;
  }
};

export const exportUsersToFile = async () => {
  try {
    saveUsers();
    

    const data = JSON.stringify(users, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users_export.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    return { success: true, message: 'تم تصدير البيانات بنجاح' };
  } catch (error) {
    console.error('Error exporting users:', error);
    throw error;
  }
};