import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { ShoppingBag, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import Loader from '../components/common/Loader';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/user').then(({ data }) => {
      const pending = data.filter(o => o.status === 'pending' || o.status === 'preparing').length;
      const completed = data.filter(o => o.status === 'completed').length;
      const total = data.reduce((sum, o) => sum + o.totalAmount, 0);
      setStats({ total: data.length, pending, completed, totalSpent: total });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const cards = [
    { icon: ShoppingBag, label: 'Total Orders', value: stats?.total || 0, color: 'bg-blue-500' },
    { icon: Clock, label: 'Pending', value: stats?.pending || 0, color: 'bg-yellow-500' },
    { icon: CheckCircle, label: 'Completed', value: stats?.completed || 0, color: 'bg-green-500' },
    { icon: TrendingUp, label: 'Total Spent', value: `₹${stats?.totalSpent || 0}`, color: 'bg-purple-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Welcome Back, {user?.name}! 👋</h1>

            {loading ? <Loader /> : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {cards.map(({ icon: Icon, label, value, color }) => (
                    <div key={label} className="card">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">{label}</p>
                          <p className="text-2xl font-bold">{value}</p>
                        </div>
                        <div className={`${color} p-3 rounded-lg`}>
                          <Icon className="text-white" size={24} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Link to="/menu" className="card hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="text-center py-8">
                      <span className="text-6xl mb-4 block">🍽️</span>
                      <h3 className="text-xl font-semibold mb-2">Browse Menu</h3>
                      <p className="text-gray-600">Explore our delicious offerings</p>
                    </div>
                  </Link>
                  <Link to="/orders" className="card hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="text-center py-8">
                      <span className="text-6xl mb-4 block">📍</span>
                      <h3 className="text-xl font-semibold mb-2">Track Order</h3>
                      <p className="text-gray-600">Check your order status in real-time</p>
                    </div>
                  </Link>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
