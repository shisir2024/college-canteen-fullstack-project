import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Clock, Users, Settings, BarChart3, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const studentLinks = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/menu', icon: UtensilsCrossed, label: 'Menu' },
    { to: '/orders', icon: ShoppingBag, label: 'My Orders' },
    { to: '/track', icon: Clock, label: 'Track Order' }
  ];

  const staffLinks = [
    { to: '/staff', icon: Home, label: 'Dashboard' },
    { to: '/staff/orders', icon: ShoppingBag, label: 'All Orders' }
  ];

  const adminLinks = [
    { to: '/admin', icon: Home, label: 'Dashboard' },
    { to: '/admin/menu', icon: UtensilsCrossed, label: 'Manage Menu' },
    { to: '/admin/users', icon: Users, label: 'Manage Users' },
    { to: '/admin/reports', icon: BarChart3, label: 'Reports' }
  ];

  const links = user?.role === 'admin' ? adminLinks : user?.role === 'staff' ? staffLinks : studentLinks;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)] p-4">
      <nav className="space-y-2">
        {links.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              location.pathname === to
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Icon size={20} />
            <span className="font-medium">{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
