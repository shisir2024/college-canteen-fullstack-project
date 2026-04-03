import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import OrderStatusBadge from '../components/common/OrderStatusBadge';
import RealTimeTracker from '../components/common/RealTimeTracker';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import socket from '../utils/socket';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { Clock, CheckCircle, ChefHat, Package } from 'lucide-react';

const OrderTracking = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = async (pageNum = page) => {
    try {
      setLoading(true);
      const { data } = await api.get(`/orders/user?page=${pageNum}&limit=10`);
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

    socket.on('orderStatusUpdate', (updatedOrder) => {
      setOrders(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
      toast.success(`Order #${updatedOrder._id.slice(-6)} is now ${updatedOrder.status}`);
    });

    return () => socket.off('orderStatusUpdate');
  }, []);

  const handleCancel = async (orderId) => {
    try {
      const { data } = await api.patch(`/orders/${orderId}/cancel`);
      setOrders(prev => prev.map(o => o._id === orderId ? data : o));
      toast.success('Order cancelled');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cannot cancel order');
    }
  };

  const getEstimatedTime = (order) => {
    if (order.status === 'completed') return 'Completed';
    if (order.status === 'ready') return 'Ready for pickup!';
    if (order.status === 'preparing') {
      const elapsed = Math.floor((new Date() - new Date(order.updatedAt)) / 60000);
      const remaining = Math.max(0, 15 - elapsed);
      return `~${remaining} min remaining`;
    }
    return '~15 min estimated';
  };

  const getStatusSteps = (status) => {
    const steps = ['pending', 'preparing', 'ready', 'completed'];
    const currentIndex = steps.indexOf(status);
    return steps.map((step, index) => ({
      label: step,
      active: index <= currentIndex,
      completed: index < currentIndex
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Track Your Orders</h1>

            {loading ? (
              <Loader />
            ) : orders.length === 0 ? (
              <div className="text-center py-16 card">
                <Clock size={64} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600 text-lg">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map(order => (
                  <div key={order._id} className="card">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <p className="text-sm text-gray-500">Order ID: #{order._id.slice(-6)}</p>
                        <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                        {order.paymentMethod && (
                          <p className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded mt-1 inline-block">
                            Payment: {order.paymentMethod.toUpperCase()}
                          </p>
                        )}
                      </div>
                      <OrderStatusBadge status={order.status} />
                    </div>

                    {order.status !== 'cancelled' && order.status !== 'completed' && (
                      <div className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border-2 border-orange-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Clock className="text-orange-600 animate-pulse" size={20} />
                            <span className="font-bold text-orange-600">Live Tracking</span>
                          </div>
                          <span className="text-lg font-bold text-orange-600">{getEstimatedTime(order)}</span>
                        </div>
                        {order.status === 'preparing' && (
                          <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                            <ChefHat size={16} className="text-orange-500" />
                            <span>Your food is being prepared...</span>
                          </div>
                        )}
                        {order.status === 'ready' && (
                          <div className="flex items-center gap-2 text-sm text-green-600 mt-2 animate-pulse">
                            <Package size={16} />
                            <span className="font-semibold">Ready! Please collect from counter</span>
                          </div>
                        )}
                      </div>
                    )}

                    {order.status !== 'cancelled' && (
                      <div className="mb-6">
                        <RealTimeTracker order={order} />
                      </div>
                    )}

                    <div className="mb-6">
                      <h3 className="font-semibold mb-3">Items:</h3>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span>{item.name} x {item.quantity}</span>
                            <span>₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t mt-3 pt-3 flex justify-between font-semibold">
                        <span>Total</span>
                        <span>₹{order.totalAmount}</span>
                      </div>
                    </div>

                    {order.status !== 'cancelled' && (
                      <div className="flex items-center justify-between">
                        {getStatusSteps(order.status).map((step, idx) => (
                          <div key={step.label} className="flex items-center flex-1">
                            <div className="flex flex-col items-center">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                step.completed ? 'bg-green-500' : step.active ? 'bg-primary' : 'bg-gray-300'
                              }`}>
                                {step.completed ? (
                                  <CheckCircle className="text-white" size={20} />
                                ) : (
                                  <span className="text-white font-semibold">{idx + 1}</span>
                                )}
                              </div>
                              <span className="text-xs mt-2 capitalize">{step.label}</span>
                            </div>
                            {idx < 3 && <div className={`flex-1 h-1 ${step.active ? 'bg-primary' : 'bg-gray-300'}`} />}
                          </div>
                        ))}
                      </div>
                    )}

                    {order.status === 'pending' && (
                      <button
                        onClick={() => handleCancel(order._id)}
                        className="mt-4 w-full py-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg font-medium transition-all"
                      >
                        Cancel Order
                      </button>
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

export default OrderTracking;
