import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import api from '../utils/api';
import Loader from '../components/common/Loader';
import { Users, ShoppingBag, DollarSign, TrendingUp, Trophy } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/reports').then(({ data }) => {
      setStats(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const cards = [
    { icon: ShoppingBag, label: 'Total Orders', value: stats?.totalOrders || 0, color: 'bg-green-500' },
    { icon: DollarSign, label: 'Total Revenue', value: `₹${stats?.totalRevenue || 0}`, color: 'bg-purple-500' },
    { icon: TrendingUp, label: 'Avg Order Value', value: `₹${stats?.totalOrders ? Math.round(stats.totalRevenue / stats.totalOrders) : 0}`, color: 'bg-orange-500' }
  ];

  const medalColors = ['text-yellow-500', 'text-gray-400', 'text-amber-700', 'text-blue-400', 'text-green-400'];
  const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            {loading ? <Loader /> : (
              <>
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
                  {/* Orders by Status */}
                  <div className="card">
                    <h2 className="text-xl font-bold mb-4">Orders by Status</h2>
                    <div className="space-y-3">
                      {stats?.ordersByStatus?.map(({ _id, count }) => (
                        <div key={_id} className="flex justify-between items-center">
                          <span className="capitalize font-medium">{_id}</span>
                          <span className="bg-gray-100 px-4 py-1 rounded-full font-semibold">{count}</span>
                        </div>
                      ))}
                      {(!stats?.ordersByStatus || stats.ordersByStatus.length === 0) && (
                        <p className="text-gray-500 text-center py-4">No orders yet</p>
                      )}
                    </div>
                  </div>

                  {/* Top Selling Items */}
                  <div className="card">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Trophy className="text-yellow-500" size={22} />
                      Top Selling Items
                    </h2>
                    <div className="space-y-3">
                      {stats?.topItems?.map((item, index) => (
                        <div key={item.name} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{medals[index]}</span>
                            <div>
                              <p className="font-semibold text-sm">{item.name}</p>
                              <p className="text-xs text-gray-500">{item.totalSold} units sold</p>
                            </div>
                          </div>
                          <span className="font-bold text-green-600">₹{item.revenue}</span>
                        </div>
                      ))}
                      {(!stats?.topItems || stats.topItems.length === 0) && (
                        <p className="text-gray-500 text-center py-4">No sales data yet</p>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
