import React from 'react';
import { FaUsers, FaCog, FaSignOutAlt, FaChevronRight } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <div className="w-64 bg-white h-screen shadow-lg fixed right-0 top-0 p-6">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-2xl font-bold text-gray-800">LOGO</h1>
        <button className="text-gray-500">
          <FaChevronRight />
        </button>
      </div>
      
      <nav className="mt-10">
        <div className="mb-1">
          <a 
            href="#" 
            className="flex items-center px-4 py-3 text-blue-600 bg-blue-50 rounded-lg"
          >
            <FaUsers className="ml-3" />
            <span>المستخدمين</span>
          </a>
        </div>
        
        <div className="mb-1">
          <a 
            href="#" 
            className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FaCog className="ml-3" />
            <span>الإعدادات</span>
          </a>
        </div>
        
        <div className="absolute bottom-6 right-0 left-0 px-6">
          <button className="w-full flex items-center justify-center px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
            <FaSignOutAlt className="ml-2" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
