import { useState, useRef, useEffect } from 'react';
import { FaEllipsisV, FaEdit, FaUserCog, FaUserCheck, FaUserTimes } from 'react-icons/fa';

const UserActionsMenu = ({ user, onEdit, onDelete, onToggleStatus }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMenuClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsOpen(!isOpen);
  };

  const handleAction = (e, action) => {
    e.stopPropagation();
    e.preventDefault();
    setIsOpen(false);
    action();
  };

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        type="button"
        onClick={handleMenuClick}
        className="flex items-center text-text-secondary hover:text-text-primary p-1 rounded-full hover:bg-bg-hover transition-colors"
        aria-expanded="true"
        aria-haspopup="true"
      >
        <FaEllipsisV className="h-5 w-5" />
      </button>

      {isOpen && (
        <div 
          className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-bg-card ring-1 ring-black ring-opacity-5 z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="py-1" role="menu" aria-orientation="vertical">
            <button
              onClick={(e) => handleAction(e, () => onEdit(user))}
              className="w-full text-right px-4 py-2 text-sm text-text-primary hover:bg-bg-hover flex items-center justify-end"
              role="menuitem"
            >
              <span>edit user</span>
              <FaEdit className="mr-2 text-text-secondary" />
            </button>
            
            <button
              onClick={(e) => handleAction(e, onToggleStatus)}
              className="w-full text-right px-4 py-2 text-sm text-text-primary hover:bg-bg-hover flex items-center justify-end"
              role="menuitem"
            >
              <span>{user.status === 'active' ? 'no active' : 'active'}</span>
              {user.status === 'active' ? (
                <FaUserTimes className="mr-2 text-text-secondary" />
              ) : (
                <FaUserCheck className="mr-2 text-text-secondary" />
              )}
            </button>
            
            <button
              onClick={(e) => {
                if (window.confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
                  handleAction(e, onDelete);
                }
              }}
              className="w-full text-right px-4 py-2 text-sm text-red-500 hover:bg-red-50 hover:bg-opacity-10 flex items-center justify-end"
              role="menuitem"
            >
              <span>delete user</span>
              <FaUserTimes className="mr-2" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserActionsMenu;
