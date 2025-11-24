import React from 'react';
import { FaBell, FaSearch, FaUserCircle } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="fixed right-64 left-0 bg-white shadow-sm z-10 p-4">
      <div className="flex items-center justify-between">
        <div className="relative w-80">
          <input
            type="text"
            placeholder="ابحث هنا..."
            className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
        </div>
        
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="relative">
            <button className="text-gray-600 hover:text-gray-800">
              <FaBell size={20} />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </button>
          </div>
          
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="text-right">
              <p className="font-medium text-gray-800">أحمد محمد</p>
              <p className="text-sm text-gray-500">مدير النظام</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
              <FaUserCircle className="text-gray-500 text-2xl" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
