import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import { getOrders } from '../utils/mockData';
import Loader from '../components/common/Loader';
import { BarChart3, TrendingUp, DollarSign } from 'lucide-react';

const Reports = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const orders = getOrders();
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const ordersByStatus = orders.reduce((acc, o) => {
      acc[o.status] = (acc[o.status] || 0) + 1;
      return acc;
    }, {});

    setReports({
      totalOrders: orders.length,
      totalRevenue,
      ordersByStatus: Object.entries(ordersByStatus).map(([_id, count]) => ({ _id, count }))
    });
    setLoading(false);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Reports & Analytics</h1>

            {loading ? (
              <Loader />
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="card">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-500 p-3 rounded-lg">
                        <BarChart3 className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Orders</p>
                        <p className="text-2xl font-bold">{reports?.totalOrders || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="flex items-center gap-4">
                      <div className="bg-green-500 p-3 rounded-lg">
                        <DollarSign className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Revenue</p>
                        <p className="text-2xl font-bold">₹{reports?.totalRevenue || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-500 p-3 rounded-lg">
                        <TrendingUp className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Avg Order Value</p>
                        <p className="text-2xl font-bold">
                          ₹{reports?.totalOrders ? Math.round(reports.totalRevenue / reports.totalOrders) : 0}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h2 className="text-xl font-bold mb-6">Order Status Distribution</h2>
                  <div className="space-y-4">
                    {reports?.ordersByStatus?.map(({ _id, count }) => {
                      const percentage = (count / reports.totalOrders) * 100;
                      return (
                        <div key={_id}>
                          <div className="flex justify-between mb-2">
                            <span className="capitalize font-medium">{_id}</span>
                            <span className="font-semibold">{count} ({percentage.toFixed(1)}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                              className="bg-primary h-3 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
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

export default Reports;
