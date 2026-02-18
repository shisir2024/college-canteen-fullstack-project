import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import CartItem from '../components/common/CartItem';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../utils/mockData';
import toast from 'react-hot-toast';
import { ShoppingCart, CreditCard, Wallet, Smartphone, Building2 } from 'lucide-react';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, total } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const navigate = useNavigate();

  const paymentOptions = [
    { id: 'cash', name: 'Cash on Pickup', icon: Wallet, color: 'from-green-500 to-emerald-500' },
    { id: 'upi', name: 'UPI Payment', icon: Smartphone, color: 'from-purple-500 to-indigo-500' },
    { id: 'card', name: 'Card Payment', icon: CreditCard, color: 'from-blue-500 to-cyan-500' },
    { id: 'wallet', name: 'Digital Wallet', icon: Building2, color: 'from-orange-500 to-amber-500' }
  ];

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        userId: user._id,
        items: cart.map(item => ({
          menuItem: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: total,
        paymentMethod,
        paymentStatus: paymentMethod === 'cash' ? 'pending' : 'paid'
      };

      createOrder(orderData);
      toast.success(`Order placed! Payment: ${paymentOptions.find(p => p.id === paymentMethod)?.name}`);
      clearCart();
      navigate('/track');
    } catch (error) {
      toast.error('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            {cart.length === 0 ? (
              <div className="text-center py-16 card">
                <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
                <button onClick={() => navigate('/menu')} className="btn-primary">
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-4 mb-8">
                  {cart.map(item => (
                    <CartItem
                      key={item._id}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeFromCart}
                    />
                  ))}
                </div>

                <div className="card">
                  {/* Payment Method Selection */}
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <CreditCard className="text-orange-500" />
                    Select Payment Method
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    {paymentOptions.map(option => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.id}
                          onClick={() => setPaymentMethod(option.id)}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            paymentMethod === option.id
                              ? 'border-orange-500 bg-orange-50 shadow-lg scale-105'
                              : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-3 rounded-lg bg-gradient-to-r ${option.color}`}>
                              <Icon className="text-white" size={24} />
                            </div>
                            <div className="text-left">
                              <p className="font-semibold text-gray-800">{option.name}</p>
                              <p className="text-xs text-gray-500">
                                {option.id === 'cash' ? 'Pay at counter' : 'Pay now'}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Order Summary */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-semibold">Subtotal</span>
                      <span className="text-lg">₹{total}</span>
                    </div>
                    <div className="flex justify-between items-center mb-6 pb-6 border-b">
                      <span className="text-xl font-bold">Total</span>
                      <span className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">₹{total}</span>
                    </div>
                    <button
                      onClick={handleCheckout}
                      disabled={loading}
                      className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-2"
                    >
                      {loading ? 'Processing...' : (
                        <>
                          <CreditCard size={20} />
                          {paymentMethod === 'cash' ? 'Place Order' : 'Pay & Place Order'}
                        </>
                      )}
                    </button>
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

export default Cart;
