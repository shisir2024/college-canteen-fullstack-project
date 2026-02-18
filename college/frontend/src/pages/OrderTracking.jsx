import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import OrderStatusBadge from '../components/common/OrderStatusBadge';
import RealTimeTracker from '../components/common/RealTimeTracker';
import { useAuth } from '../context/AuthContext';
import { getOrders } from '../utils/mockData';
import Loader from '../components/common/Loader';
import { Clock, CheckCircle, ChefHat, Package } from 'lucide-react';

const OrderTracking = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = () => {
      const userOrders = getOrders(user._id);
      setOrders(userOrders);
      setLoading(false);
    };
    
    loadOrders();
    
    // Auto-refresh every 5 seconds for real-time effect
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, [user]);

  const getTimeElapsed = (startTime) => {
    if (!startTime) return null;
    const elapsed = Math.floor((new Date() - new Date(startTime)) / 60000);
    return elapsed;
  };

  const getEstimatedTime = (order) => {
    if (order.status === 'completed') return 'Completed';
    if (order.status === 'ready') return 'Ready for pickup!';
    if (order.status === 'preparing') {
      const elapsed = getTimeElapsed(order.preparationStartTime);
      const remaining = Math.max(0, (order.estimatedTime || 15) - elapsed);
      return `${remaining} min remaining`;
    }
    return `${order.estimatedTime || 15} min estimated`;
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
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                        {order.paymentMethod && (
                          <p className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded mt-1 inline-block">
                            Payment: {order.paymentMethod.toUpperCase()}
                          </p>
                        )}
                      </div>
                      <OrderStatusBadge status={order.status} />
                    </div>

                    {/* Real-Time Tracking */}
                    {order.status !== 'cancelled' && order.status !== 'completed' && (
                      <div className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border-2 border-orange-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Clock className="text-orange-600 animate-pulse" size={20} />
                            <span className="font-bold text-orange-600">Live Tracking</span>
                          </div>
                          <span className="text-lg font-bold text-orange-600">
                            {getEstimatedTime(order)}
                          </span>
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

                    {/* Visual Progress Tracker */}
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
                            {idx < 3 && (
                              <div className={`flex-1 h-1 ${step.active ? 'bg-primary' : 'bg-gray-300'}`} />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default OrderTracking;
