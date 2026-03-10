import { Link, useLocation } from 'react-router-dom';

const SidebarItem = ({ to, children, icon, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  const baseStyles = 'flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors';
  const activeStyles = isActive
    ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-600'
    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900';

  const content = (
    <>
      {icon && <span className="mr-3">{icon}</span>}
      {children}
    </>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`${baseStyles} ${activeStyles} w-full text-left`}
      >
        {content}
      </button>
    );
  }

  return (
    <Link to={to} className={`${baseStyles} ${activeStyles}`}>
      {content}
    </Link>
  );
};

export default SidebarItem;

