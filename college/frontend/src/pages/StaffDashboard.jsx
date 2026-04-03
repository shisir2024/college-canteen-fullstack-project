import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import OrderStatusBadge from '../components/common/OrderStatusBadge';
import api from '../utils/api';
import socket from '../utils/socket';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';

const StaffDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = async (pageNum = page) => {
    try {
      setLoading(true);
      const { data } = await api.get(`/orders?page=${pageNum}&limit=20`);
      setOrders(data.orders);
      setTotalPages(data.totalPages);
      setPage(data.currentPage);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();

    socket.on('newOrder', (order) => {
      setOrders(prev => [order, ...prev]);
      toast.success(`New order from ${order.userId?.name}!`);
    });

    socket.on('orderStatusUpdate', (updated) => {
      setOrders(prev => prev.map(o => o._id === updated._id ? updated : o));
    });

    return () => {
      socket.off('newOrder');
      socket.off('orderStatusUpdate');
    };
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const { data } = await api.patch(`/orders/${orderId}/status`, { status });
      setOrders(prev => prev.map(o => o._id === orderId ? data : o));
      toast.success('Order status updated');
    } catch {
      toast.error('Failed to update status');
    }
  };

  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'preparing');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Staff Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="card">
                <p className="text-sm text-gray-600 mb-1">Total Orders</p>
                <p className="text-3xl font-bold">{orders.length}</p>
              </div>
              <div className="card">
                <p className="text-sm text-gray-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{pendingOrders.length}</p>
              </div>
              <div className="card">
                <p className="text-sm text-gray-600 mb-1">Completed Today</p>
                <p className="text-3xl font-bold text-green-600">
                  {orders.filter(o => o.status === 'completed').length}
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>

            {loading ? (
              <Loader />
            ) : orders.length === 0 ? (
              <div className="text-center py-16 card">
                <p className="text-gray-600 text-lg">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order._id} className="card">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-semibold">{order.userId?.name}</p>
                        <p className="text-sm text-gray-500">{order.userId?.email}</p>
                        <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                      </div>
                      <OrderStatusBadge status={order.status} />
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Items:</h4>
                      <div className="space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span>{item.name} x {item.quantity}</span>
                            <span>₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t mt-2 pt-2 flex justify-between font-semibold">
                        <span>Total</span>
                        <span>₹{order.totalAmount}</span>
                      </div>
                    </div>

                    {order.status !== 'completed' && order.status !== 'cancelled' && (
                      <div className="flex gap-2">
                        {order.status === 'pending' && (
                          <button onClick={() => updateStatus(order._id, 'preparing')} className="btn-primary flex-1">
                            Start Preparing
                          </button>
                        )}
                        {order.status === 'preparing' && (
                          <button onClick={() => updateStatus(order._id, 'ready')} className="btn-primary flex-1">
                            Mark Ready
                          </button>
                        )}
                        {order.status === 'ready' && (
                          <button onClick={() => updateStatus(order._id, 'completed')} className="btn-primary flex-1">
                            Complete Order
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                
                {totalPages > 1 && (
                  <div className="flex justify-between items-center mt-8 p-4 bg-white rounded-xl shadow-sm">
                    <button
                      onClick={() => fetchOrders(page - 1)}
                      disabled={page === 1}
                      className="px-4 py-2 bg-orange-100 text-orange-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed font-semibold hover:bg-orange-200 transition-colors"
                    >
                      Previous
                    </button>
                    <span className="text-gray-600 font-medium">Page {page} of {totalPages}</span>
                    <button
                      onClick={() => fetchOrders(page + 1)}
                      disabled={page === totalPages}
                      className="px-4 py-2 bg-orange-100 text-orange-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed font-semibold hover:bg-orange-200 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StaffDashboard;
