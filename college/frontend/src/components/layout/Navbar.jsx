import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, LogOut, User, Sparkles } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 shadow-xl border-b-4 border-orange-600 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to={user.role === 'admin' ? '/admin' : user.role === 'staff' ? '/staff' : '/dashboard'} className="flex items-center gap-3 group">
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl group-hover:scale-110 transition-transform">
              <span className="text-3xl">🍽️</span>
            </div>
            <div>
              <span className="text-2xl font-bold text-white drop-shadow-lg flex items-center gap-2">
                College Canteen
                <Sparkles size={20} className="text-yellow-200" />
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            {user?.role === 'student' && (
              <Link to="/cart" className="relative group">
                <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl group-hover:bg-white/30 transition-all">
                  <ShoppingCart className="text-white" size={24} />
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                      {cart.length}
                    </span>
                  )}
                </div>
              </Link>
            )}
            
            <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
              <div className="bg-white/30 p-1.5 rounded-lg">
                <User size={18} className="text-white" />
              </div>
              <div>
                <span className="font-semibold text-white text-sm">{user?.name}</span>
                <span className="ml-2 text-xs bg-white/30 text-white px-2 py-1 rounded-full font-semibold uppercase">
                  {user?.role}
                </span>
              </div>
            </div>

            <button 
              onClick={handleLogout} 
              className="flex items-center gap-2 bg-white/20 backdrop-blur-sm hover:bg-red-500 text-white px-4 py-2 rounded-xl transition-all font-medium"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
