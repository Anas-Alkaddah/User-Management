import { useState, useRef, useEffect } from 'react';
import { useUsers } from '../hooks/useUsers';
import { exportUsersToFile } from '../services/userService';
import { 
  FaSearch, 
  FaPlus, 
  FaFilter, 
  FaDownload, 
  FaChevronDown, 
  FaEllipsisV, 
  FaUserCheck, 
  FaUserTimes, 
  FaUserCog,
  FaEdit,
  FaSort,
  FaSortUp,
  FaSortDown
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import UserForm from './UserForm';
import UserActionsMenu from './UserActionsMenu';

const UserTable = () => {
  const { users, loading, error, removeUser, addUser, editUser } = useUsers();
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [filters, setFilters] = useState({
    city: 'all',
    role: 'all'
  });
  
  const cities = [...new Set(users.map(user => user.address?.city).filter(Boolean))];
  const roles = [...new Set(users.map(user => user.role).filter(Boolean))];

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <FaChevronDown className="w-3 h-3 mr-1 opacity-0" />;
    }
    return sortConfig.direction === 'asc' 
      ? <FaChevronDown className="w-3 h-3 mr-1" /> 
      : <FaChevronDown className="w-3 h-3 mr-1 transform rotate-180" />;
  };

  const filteredUsers = [...users]
    .sort((a, b) => {

      const aValue = sortConfig.key.includes('.') 
        ? sortConfig.key.split('.').reduce((obj, key) => obj?.[key], a)
        : a[sortConfig.key];
      
      const bValue = sortConfig.key.includes('.')
        ? sortConfig.key.split('.').reduce((obj, key) => obj?.[key], b)
        : b[sortConfig.key];
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    })
    .filter(user => {
      // Search filter
      const matchesSearch = 
        searchTerm === '' ||
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.website?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.address?.city?.toLowerCase().includes(searchTerm.toLowerCase());
      
      // City filter
      const matchesCity = filters.city === 'all' || user.address?.city === filters.city;
      
      // Role filter
      const matchesRole = filters.role === 'all' || user.role === filters.role;
      
      return matchesSearch && matchesCity && matchesRole;
    });

  const handleSave = async (userData) => {
    try {
      let result;
      if (editingUser) {
        result = await editUser(editingUser.id, userData);
      } else {
        result = await addUser(userData);
      }
      if (result && !result.success) {
        throw new Error(result.error || 'Error saving data');
      }
      setShowForm(false);
      setEditingUser(null);
      toast.success(editingUser ? 'User updated successfully' : 'User added successfully');
    } catch (error) {
      console.error('Error saving user:', error);
      toast.error(error.message || 'Error saving data');
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;

  return (
    <div className="w-full min-h-screen bg-bg-dark text-text-primary font-cairo relative overflow-auto" dir="ltr">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col space-y-4 mb-6">
          <div className="w-full text-left">
            <h1 className="text-2xl font-bold text-text-primary">User Management</h1>
          </div>
          
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-3">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-2 w-full items-center">
              {/* Search */}
              <div className="relative w-[297.54px] h-[53px]">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <FaSearch className="h-4 w-4 text-text-secondary" />
                </div>
                <input
                  type="text"
                  className="block w-full h-full pr-10 pl-4 border-4 border-border bg-bg-card text-text-primary placeholder-text-secondary focus:outline-none focus:ring-1 focus:ring-accent focus:border-transparent"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ padding: '17px' }}
                />
              </div>

              {/* City Filter */}
              <div className="relative w-[242.06px] h-[53px]">
                <select
                  className="appearance-none block w-full h-full pr-10 pl-4 border-4 border-border bg-bg-card text-text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-transparent"
                  value={filters.city}
                  onChange={(e) => setFilters({...filters, city: e.target.value})}
                  style={{ padding: '17px', paddingLeft: '40px' }}
                >
                  <option value="all">All Cities</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <FaChevronDown className="w-3 h-3 text-text-secondary" />
                </div>
              </div>

              {/* Role Filter */}
              <div className="relative w-[242.06px] h-[53px]">
                <select
                  className="appearance-none block w-full h-full pr-10 pl-4 border-4 border-border bg-bg-card text-text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-transparent"
                  value={filters.role}
                  onChange={(e) => setFilters({...filters, role: e.target.value})}
                  style={{ padding: '17px', paddingLeft: '40px' }}
                >
                  <option value="all">All Roles</option>
                  {roles.map(role => (
                    <option key={role} value={role}>
                      {role.charAt(0).toUpperCase() + role.slice(1)}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <FaChevronDown className="w-3 h-3 text-text-secondary" />
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-3 w-full sm:w-auto">
              <button 
                onClick={async () => {
                  try {
                    const result = await exportUsersToFile();
                    if (result && result.success) {
                      toast.success('تم تصدير البيانات بنجاح');
                    }
                  } catch (error) {
                    console.error('Export failed:', error);
                    toast.error('Error exporting file');
                  }
                }}
                className="flex items-center justify-between w-[112.96px] h-[53px] border-2 border-border px-[10px] py-[10px] gap-[10px] bg-bg-card hover:bg-bg-hover text-text-primary transition-colors"
              >
                <FaDownload className="text-text-secondary" />
                <span>Export</span>
              </button>
              
              <button
                onClick={() => {
                  setEditingUser(null);
                  setShowForm(true);
                }}   className="flex items-center justify-between gap-2 text-white rounded-[5px] transition-colors w-[202.73px] h-[53px] border-2 border-white/20 pl-[30px] pr-[35px] py-[10px]"
                style={{ background: 'linear-gradient(250.44deg, rgba(251, 107, 3, 0.8) 0.76%, rgba(255, 139, 55, 0.8) 121.19%)' }}
              >
                <FaPlus className="text-sm" />
                <span>Add User</span>
              </button>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="mt-8 border border-border rounded-xl overflow-hidden shadow-sm" style={{ backgroundColor: 'rgba(73, 73, 73, 1)' }}>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border ltr:text-left">
              <thead className="bg-bg-selected">
                <tr>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => requestSort('name')}
                  >
                    <div className="flex items-center">
                      <span>Name</span>
                      {getSortIcon('name')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => requestSort('email')}
                  >
                    <div className="flex items-center">
                      <span>Email</span>
                      {getSortIcon('email')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => requestSort('address.city')}
                  >
                    <div className="flex items-center">
                      <span>City</span>
                      {getSortIcon('address.city')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => requestSort('phone')}
                  >
                    <div className="flex items-center w-full">
                      <span>Phone</span>
                      {getSortIcon('phone')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => requestSort('website')}
                  >
                    <div className="flex items-center w-full">
                      <span>Website</span>
                      {getSortIcon('website')}
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-bg-card divide-y divide-border">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-bg-hover transition-colors">
                    {/* Name */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-accent flex items-center justify-center text-white font-semibold text-base">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-text-primary">{user.name}</div>
                          <div className="text-xs text-text-secondary">@{user.username}</div>
                        </div>
                      </div>
                    </td>
                    
                    {/* Email */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-primary">{user.email}</div>
                    </td>
                    
                    {/* City */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-secondary">{user.address?.city || 'N/A'}</div>
                    </td>
                    
                    {/* Phone */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-secondary">{user.phone || 'N/A'}</div>
                    </td>
                    
                    {/* Website */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-secondary">
                        {user.website ? (
                          <a 
                            href={`http://${user.website}`} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-blue-500 hover:underline"
                          >
                            {user.website}
                          </a>
                        ) : 'N/A'}
                      </div>
                    </td>
                    
                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium">
                      <div className="flex justify-end">
                        <UserActionsMenu
                          user={user}
                          onEdit={(user) => {
                            setEditingUser(user);
                            setShowForm(true);
                          }}
                          onDelete={async () => {
                            try {
                              const result = await removeUser(user.id);
                              if (!result || !result.success) {
                                throw new Error(result?.error || 'Failed to delete user');
                              }
                              toast.success('User deleted successfully');
                            } catch (error) {
                              console.error('Delete error:', error);
                              toast.error(`خطأ: ${error.message}`);
                            }
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="bg-bg-selected px-6 py-3 flex items-center justify-between border-t border-border">
              <div className="flex-1 flex justify-between sm:hidden">
                <button className="relative inline-flex items-center px-4 py-2 border border-border rounded-md text-sm font-medium text-text-primary bg-bg-card hover:bg-bg-hover">
                  Previous
                </button>
                <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-border rounded-md text-sm font-medium text-text-primary bg-bg-card hover:bg-bg-hover">
                  Next
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-text-secondary">
                    Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
                    <span className="font-medium">{filteredUsers.length}</span> results
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-border bg-bg-card text-sm font-medium text-text-secondary hover:bg-bg-hover">
                      <span className="sr-only">Previous</span>
                      <FaChevronDown className="h-4 w-4 transform -rotate-90" />
                    </button>
                    <button className="relative inline-flex items-center px-4 py-2 border border-border bg-accent text-white text-sm font-medium">
                      1
                    </button>
                    <button className="relative inline-flex items-center px-4 py-2 border border-border bg-bg-card text-sm font-medium text-text-primary hover:bg-bg-hover">
                      2
                    </button>
                    <button className="relative inline-flex items-center px-4 py-2 border border-border bg-bg-card text-sm font-medium text-text-primary hover:bg-bg-hover">
                      3
                    </button>
                    <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-border bg-bg-card text-sm font-medium text-text-secondary hover:bg-bg-hover">
                      <span className="sr-only">Next</span>
                      <FaChevronDown className="h-4 w-4 transform rotate-90" />
                    </button>
                  </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Form Modal */}
      {showForm && (
        <UserForm
          user={editingUser}
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setEditingUser(null);
          }}
        />
      )}
    </div>
  );
};

export default UserTable;
