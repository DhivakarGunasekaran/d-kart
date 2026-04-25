import { NavLink, Outlet } from 'react-router-dom';
import { MdDashboard, MdInventory, MdShoppingCart, MdPeople, MdArrowBack } from 'react-icons/md';

const adminLinks = [
  { to: '/admin', icon: MdDashboard, label: 'Dashboard', end: true },
  { to: '/admin/products', icon: MdInventory, label: 'Products' },
  { to: '/admin/orders', icon: MdShoppingCart, label: 'Orders' },
  { to: '/admin/users', icon: MdPeople, label: 'Users' },
];

const AdminLayout = () => {
  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <div className="glass-light p-4 sticky top-24 space-y-1">
              <NavLink
                to="/"
                className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm text-surface-500 hover:text-surface-900 hover:bg-white/5 transition-all mb-3"
              >
                <MdArrowBack className="w-4 h-4" />
                <span>Back to Store</span>
              </NavLink>
              <div className="border-t border-surface-200 pt-2">
                {adminLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                        isActive
                          ? 'bg-primary-600/20 text-primary-400 font-medium'
                          : 'text-surface-500 hover:text-surface-900 hover:bg-white/5'
                      }`
                    }
                  >
                    <link.icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          </aside>

          {/* Mobile nav */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-surface-200" style={{ borderRadius: 0 }}>
            <div className="flex justify-around py-2">
              {adminLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `flex flex-col items-center p-2 text-xs transition-colors ${
                      isActive ? 'text-primary-400' : 'text-surface-500'
                    }`
                  }
                >
                  <link.icon className="w-5 h-5 mb-1" />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>
          </div>

          {/* Content */}
          <main className="flex-1 min-w-0 pb-20 md:pb-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
