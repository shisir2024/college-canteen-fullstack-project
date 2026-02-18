import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import { getOrders, getUsers } from '../utils/mockData';
import Loader from '../components/common/Loader';
import { Users, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const orders = getOrders();
    const users = getUsers();
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const ordersByStatus = orders.reduce((acc, o) => {
      acc[o.status] = (acc[o.status] || 0) + 1;
      return acc;
    }, {});

    setStats({
      totalOrders: orders.length,
      totalRevenue,
      totalUsers: users.length,
      ordersByStatus: Object.entries(ordersByStatus).map(([_id, count]) => ({ _id, count }))
    });
    setLoading(false);
  }, []);

  const cards = [
    { icon: Users, label: 'Total Users', value: stats?.totalUsers || 0, color: 'bg-blue-500' },
    { icon: ShoppingBag, label: 'Total Orders', value: stats?.totalOrders || 0, color: 'bg-green-500' },
    { icon: DollarSign, label: 'Total Revenue', value: `₹${stats?.totalRevenue || 0}`, color: 'bg-purple-500' },
    { icon: TrendingUp, label: 'Avg Order Value', value: `₹${stats?.totalOrders ? Math.round(stats.totalRevenue / stats.totalOrders) : 0}`, color: 'bg-orange-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            {loading ? (
              <Loader />
            ) : (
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

                <div className="card">
                  <h2 className="text-xl font-bold mb-4">Orders by Status</h2>
                  <div className="space-y-3">
                    {stats?.ordersByStatus?.map(({ _id, count }) => (
                      <div key={_id} className="flex justify-between items-center">
                        <span className="capitalize font-medium">{_id}</span>
                        <span className="bg-gray-100 px-4 py-1 rounded-full font-semibold">{count}</span>
                      </div>
                    ))}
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
