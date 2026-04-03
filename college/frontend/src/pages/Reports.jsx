import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { BarChart3, TrendingUp, DollarSign, Trophy } from 'lucide-react';

const Reports = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const fetchReports = async (fromDate = from, toDate = to) => {
    setLoading(true);
    try {
      const params = {};
      if (fromDate) params.from = fromDate;
      if (toDate) params.to = toDate;
      const { data } = await api.get('/admin/reports', { params });
      setReports(data);
    } catch {
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReports(); }, []);

  const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Reports & Analytics</h1>

            {/* Date Filter */}
            <div className="card mb-8 flex flex-wrap gap-4 items-end">
              <div>
                <label className="block text-sm font-medium mb-1">From</label>
                <input type="date" value={from} onChange={e => setFrom(e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">To</label>
                <input type="date" value={to} onChange={e => setTo(e.target.value)} className="input-field" />
              </div>
              <button onClick={() => fetchReports(from, to)} className="btn-primary">Apply Filter</button>
              <button onClick={() => { setFrom(''); setTo(''); fetchReports('', ''); }} className="btn-secondary">Reset</button>
            </div>

            {loading ? <Loader /> : (
              <>
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="card">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-500 p-3 rounded-lg"><BarChart3 className="text-white" size={24} /></div>
                      <div>
                        <p className="text-sm text-gray-600">Total Orders</p>
                        <p className="text-2xl font-bold">{reports?.totalOrders || 0}</p>
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="flex items-center gap-4">
                      <div className="bg-green-500 p-3 rounded-lg"><DollarSign className="text-white" size={24} /></div>
                      <div>
                        <p className="text-sm text-gray-600">Total Revenue</p>
                        <p className="text-2xl font-bold">₹{reports?.totalRevenue || 0}</p>
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-500 p-3 rounded-lg"><TrendingUp className="text-white" size={24} /></div>
                      <div>
                        <p className="text-sm text-gray-600">Avg Order Value</p>
                        <p className="text-2xl font-bold">₹{reports?.totalOrders ? Math.round(reports.totalRevenue / reports.totalOrders) : 0}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Order Status */}
                  <div className="card">
                    <h2 className="text-xl font-bold mb-6">Order Status Distribution</h2>
                    <div className="space-y-4">
                      {reports?.ordersByStatus?.map(({ _id, count }) => {
                        const percentage = reports.totalOrders ? (count / reports.totalOrders) * 100 : 0;
                        return (
                          <div key={_id}>
                            <div className="flex justify-between mb-2">
                              <span className="capitalize font-medium">{_id}</span>
                              <span className="font-semibold">{count} ({percentage.toFixed(1)}%)</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                              <div className="bg-primary h-3 rounded-full transition-all" style={{ width: `${percentage}%` }} />
                            </div>
                          </div>
                        );
                      })}
                      {(!reports?.ordersByStatus || reports.ordersByStatus.length === 0) && (
                        <p className="text-gray-500 text-center py-8">No data available</p>
                      )}
                    </div>
                  </div>

                  {/* Top 5 Items */}
                  <div className="card">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Trophy className="text-yellow-500" size={22} />
                      Top 5 Selling Items
                    </h2>
                    <div className="space-y-4">
                      {reports?.topItems?.map((item, index) => (
                        <div key={item.name} className="flex items-center justify-between py-2 border-b last:border-0">
                          <div className="flex items-center gap-3">
                            <span className="text-xl w-8">{medals[index]}</span>
                            <div>
                              <p className="font-semibold">{item.name}</p>
                              <p className="text-xs text-gray-500">{item.totalSold} units sold</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-green-600">₹{item.revenue}</p>
                            <p className="text-xs text-gray-500">revenue</p>
                          </div>
                        </div>
                      ))}
                      {(!reports?.topItems || reports.topItems.length === 0) && (
                        <p className="text-gray-500 text-center py-8">No sales data yet</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Daily Revenue */}
                <div className="card">
                  <h2 className="text-xl font-bold mb-6">Daily Revenue</h2>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {reports?.dailyRevenue?.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">No data available</p>
                    ) : (
                      reports?.dailyRevenue?.map(({ _id, revenue, count }) => (
                        <div key={_id} className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">{_id}</span>
                          <div className="text-right">
                            <p className="font-semibold">₹{revenue}</p>
                            <p className="text-xs text-gray-500">{count} orders</p>
                          </div>
                        </div>
                      ))
                    )}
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
