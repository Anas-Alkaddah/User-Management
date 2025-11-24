
import { useState, useEffect } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../services/userService';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('فشل في تحميل بيانات المستخدمين');
      setLoading(false);
    }
  };

  const addUser = async (userData) => {
    try {
      const newUser = await createUser(userData);
      setUsers(prevUsers => [...prevUsers, newUser]);
      return { success: true, data: newUser };
    } catch (err) {
      console.error('Error adding user:', err);
      return { 
        success: false, 
        error: 'فشل في إضافة مستخدم جديد' 
      };
    }
  };

  const editUser = async (id, userData) => {
    try {
      await updateUser(id, userData);
      setUsers(prevUsers => 
        prevUsers.map(user => 
          user.id === id ? { ...user, ...userData } : user
        )
      );
      return { success: true };
    } catch (err) {
      console.error('Error updating user:', err);
      return { 
        success: false, 
        error: 'فشل في تحديث بيانات المستخدم' 
      };
    }
  };

  const removeUser = async (id) => {
    try {
      await deleteUser(id);
      setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
      return { success: true };
    } catch (err) {
      console.error('Error deleting user:', err);
      return { 
        success: false, 
        error: 'فشل في حذف المستخدم' 
      };
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { 
    users, 
    loading, 
    error, 
    addUser, 
    editUser, 
    removeUser,
    refetch: fetchUsers
  };
};