import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, LogOut, User, Sparkles, Bell } from 'lucide-react';
import api from '../../utils/api';
import socket from '../../utils/socket';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (user) {
      fetchNotifications();
      
      const handleOrderUpdate = (order) => {
        // If it's the current user's order or we are just refreshing notifications aggressively
        if (order.userId === user._id || order.userId?._id === user._id) {
          fetchNotifications();
        }
      };

      socket.on('orderStatusUpdate', handleOrderUpdate);

      return () => {
        socket.off('orderStatusUpdate', handleOrderUpdate);
      };
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const { data } = await api.get('/notifications');
      setNotifications(data);
    } catch (error) {
      console.error('Failed to fetch notifications');
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch (error) {
      console.error('Error marking as read');
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 shadow-xl border-b-4 border-orange-600 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to={user?.role === 'admin' ? '/admin' : user?.role === 'staff' ? '/staff' : '/dashboard'} className="flex items-center gap-3 group">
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
            {/* Notification Bell */}
            <div className="relative group">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="bg-white/20 backdrop-blur-sm p-2 rounded-xl group-hover:bg-white/30 transition-all focus:outline-none"
              >
                <Bell className="text-white" size={24} />
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                  <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">Notifications</h3>
                    <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full font-semibold">
                      {unreadCount} new
                    </span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-center text-gray-500 py-6 text-sm">You're all caught up!</p>
                    ) : (
                      notifications.map(notification => (
                        <div 
                          key={notification._id}
                          onClick={() => !notification.isRead && markAsRead(notification._id)}
                          className={`p-4 border-b border-gray-50 cursor-pointer transition-colors hover:bg-gray-50 ${
                            notification.isRead ? 'opacity-60' : 'bg-blue-50/30'
                          }`}
                        >
                          <p className="text-sm text-gray-800">{notification.message}</p>
                          <span className="text-xs text-gray-400 mt-1 block">
                            {new Date(notification.createdAt).toLocaleString()}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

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
