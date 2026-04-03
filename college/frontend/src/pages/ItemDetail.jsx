import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { useCart } from '../context/CartContext';
import MenuCard from '../components/common/MenuCard';
import { ChevronLeft, ShoppingCart, Star, Clock, Info } from 'lucide-react';

const ItemDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [suggestedItems, setSuggestedItems] = useState([]);
  const { cart, addToCart, updateQuantity } = useCart();

  useEffect(() => {
    const fetchItemAndSuggestions = async () => {
      setLoading(true);
      try {
        const { data: itemData } = await api.get(`/menu/${id}`);
        setItem(itemData);

        const { data: menuData } = await api.get('/menu');
        const filteredSuggestions = menuData.filter(
          (m) => m.category === itemData.category && m._id !== itemData._id
        );
        setSuggestedItems(filteredSuggestions);
      } catch (error) {
        toast.error('Failed to load item details');
      } finally {
        setLoading(false);
      }
    };

    fetchItemAndSuggestions();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <Loader />
        </main>
      </div>
    </div>
  );

  if (!item) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 text-center mt-20">
          <p className="text-xl text-gray-600">Item not found.</p>
          <Link to="/menu" className="btn-primary mt-4 inline-block">Back to Menu</Link>
        </main>
      </div>
    </div>
  );

  const cartItem = cart.find(c => c._id === item._id);
  const quantity = cartItem?.quantity || 0;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">
          <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Breadcrumbs */}
            <div className="mb-6">
              <Link to="/menu" className="flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition-colors bg-orange-100/50 w-fit px-4 py-2 rounded-xl">
                <ChevronLeft size={20} />
                Back to Menu
              </Link>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              {/* Image Section */}
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl bg-gray-100">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-8xl bg-gradient-to-br from-orange-400 to-amber-400">
                    🍽️
                  </div>
                )}
                {!item.availability && (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-white text-3xl font-bold px-8 py-4 border-4 border-white rounded-2xl rotate-[-15deg]">
                      OUT OF STOCK
                    </span>
                  </div>
                )}
              </div>

              {/* Details Section */}
              <div className="flex flex-col">
                <div className="mb-2">
                  <span className="text-sm font-bold uppercase tracking-widest text-orange-600 px-4 py-1.5 bg-orange-100 rounded-full">
                    {item.category}
                  </span>
                </div>
                <h1 className="text-5xl font-black text-gray-900 mb-4 leading-tight">{item.name}</h1>
                
                <div className="flex items-center gap-6 mb-8">
                  <div className="flex items-center gap-1 bg-green-100 px-4 py-2 rounded-xl border border-green-200">
                    <Star className="text-yellow-500" size={24} fill="currentColor" />
                    <span className="text-xl font-bold text-green-700">{item.rating?.toFixed(1) || 0}</span>
                  </div>
                  <span className="text-gray-500 font-medium text-lg border-l-2 pl-6 border-gray-100">
                    {item.reviews || 0} customer reviews
                  </span>
                </div>

                <div className="mb-10 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <h3 className="text-gray-400 font-bold uppercase tracking-wider text-sm mb-3 flex items-center gap-2">
                    <Info size={16} />
                    Description
                  </h3>
                  <p className="text-xl text-gray-600 leading-relaxed font-medium">
                    {item.description || "Our classic and delicious kitchen specialty. Made fresh with premium ingredients from the campus gardens daily."}
                  </p>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <p className="text-gray-400 font-bold uppercase tracking-wider text-sm mb-1">Price</p>
                      <p className="text-5xl font-black text-gray-900 tracking-tight">₹{item.price}</p>
                    </div>
                    {item.availability && (
                      <div className="flex items-center gap-2 text-sm font-bold text-green-600 bg-green-50 px-4 py-2 rounded-xl">
                        <Clock size={18} />
                        Ready in 15 mins
                      </div>
                    )}
                  </div>

                  {item.availability ? (
                    quantity > 0 ? (
                      <div className="flex items-center gap-6">
                        <div className="flex items-center justify-between bg-orange-100/50 rounded-2xl p-2 border-2 border-orange-200 flex-1">
                          <button 
                            onClick={() => updateQuantity(item._id, quantity - 1)}
                            className="w-12 h-12 flex items-center justify-center bg-white text-orange-600 rounded-xl shadow-md hover:bg-orange-500 hover:text-white transition-all text-2xl font-bold"
                          >
                            -
                          </button>
                          <span className="text-2xl font-black text-orange-900 w-12 text-center">{quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item._id, quantity + 1)}
                            className="w-12 h-12 flex items-center justify-center bg-orange-600 text-white rounded-xl shadow-lg hover:bg-orange-700 transition-all text-2xl font-bold"
                          >
                            +
                          </button>
                        </div>
                        <Link to="/cart" className="flex items-center gap-3 px-8 py-5 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-all shadow-xl hover:scale-105 active:scale-95">
                          <ShoppingCart size={24} />
                          Checkout
                        </Link>
                      </div>
                    ) : (
                      <button 
                        onClick={handleAddToCart}
                        className="w-full py-6 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-2xl font-black text-xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group"
                      >
                        <ShoppingCart size={28} className="group-hover:animate-bounce" />
                        ADD TO BAG
                      </button>
                    )
                  ) : (
                    <button disabled className="w-full py-6 bg-gray-200 text-gray-400 rounded-2xl font-black text-xl cursor-not-allowed">
                      PRODUCT UNAVAILABLE
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Suggestions Section */}
            {suggestedItems.length > 0 && (
              <div className="mb-20">
                <div className="flex items-end justify-between mb-10">
                  <div>
                    <h2 className="text-4xl font-black text-gray-900 mb-2">You Might Also Like</h2>
                    <p className="text-gray-500 font-medium text-lg">Delicious pairings from our "{item.category}" collection</p>
                  </div>
                  <Link to="/menu" className="text-orange-600 font-bold hover:underline mb-2">View All Items →</Link>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {suggestedItems.slice(0, 4).map(suggested => (
                    <MenuCard
                      key={suggested._id}
                      item={suggested}
                      onAdd={addToCart}
                      quantity={cart.find(c => c._id === suggested._id)?.quantity || 0}
                      onUpdateQuantity={updateQuantity}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ItemDetail;
