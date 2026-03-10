import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import PageTransition from '../components/ui/PageTransition';
import { 
  HiHome, 
  HiUsers, 
  HiBookOpen,
  HiCurrencyDollar,
  HiChartBar,
  HiCog,
  HiLogout,
  HiMenu,
  HiX
} from 'react-icons/hi';
import { useState } from 'react';

const GlobalAdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { 
      path: '/global', 
      label: 'Dashboard', 
      icon: HiHome,
      exact: true
    },
    { 
      path: '/global/admins', 
      label: 'Admins', 
      icon: HiUsers,
      exact: true
    },
    { 
      path: '/global/platform', 
      label: 'Platform', 
      icon: HiBookOpen,
      exact: true
    },
    { 
      path: '/global/revenue', 
      label: 'Revenue', 
      icon: HiCurrencyDollar,
      exact: true
    },
    { 
      path: '/global/analytics', 
      label: 'Analytics', 
      icon: HiChartBar,
      exact: true
    },
    { 
      path: '/global/settings', 
      label: 'Settings', 
      icon: HiCog,
      exact: true
    },
  ];

  const isActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname === item.path || location.pathname.startsWith(item.path + '/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
            <Link to="/global" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <HiCog className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Global Admin</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <HiX className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    setSidebarOpen(false);
                    // Smooth scroll to top on navigation
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    active
                      ? 'bg-purple-50 text-purple-700 shadow-sm'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:translate-x-1'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 transition-colors ${active ? 'text-purple-600' : 'text-gray-400'}`} />
                  <span className="transition-all">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center px-4 py-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <HiUsers className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.name || 'Global Admin'}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.email || 'global@example.com'}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <HiLogout className="w-5 h-5 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <HiMenu className="w-6 h-6" />
            </button>
            <div className="flex-1" />
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-900">{user?.name || 'Global Admin'}</p>
                <p className="text-xs text-gray-500">{user?.email || 'global@example.com'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
      </div>
    </div>
  );
};

export default GlobalAdminLayout;
