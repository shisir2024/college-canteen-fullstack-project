import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import MenuCard from '../components/common/MenuCard';
import { useCart } from '../context/CartContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { Search } from 'lucide-react';

const Menu = () => {
  const [menu, setMenu] = useState([]);
  const [filteredMenu, setFilteredMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const { cart, addToCart, updateQuantity } = useCart();

  useEffect(() => {
    api.get('/menu').then(({ data }) => {
      setMenu(data);
      setFilteredMenu(data);
      setLoading(false);
    }).catch(() => {
      toast.error('Failed to load menu');
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let filtered = menu;
    
    if (category !== 'all') {
      filtered = filtered.filter(item => item.category === category);
    }
    
    if (search) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    setFilteredMenu(filtered);
  }, [search, category, menu]);

  const categories = [
    { value: 'all', label: 'All Items', icon: '🍽️' },
    { value: 'Breakfast', label: 'Breakfast', icon: '🌅' },
    { value: 'Main Course', label: 'Lunch', icon: '🍛' },
    { value: 'Non-Veg', label: 'Non-Veg', icon: '🍗' },
    { value: 'Snacks', label: 'Snacks', icon: '🍟' },
    { value: 'Rice & Noodles', label: 'Rice & Noodles', icon: '🍜' },
    { value: 'Beverages', label: 'Beverages', icon: '☕' },
    { value: 'Desserts', label: 'Desserts', icon: '🍰' },
    { value: 'Breads', label: 'Breads', icon: '🍞' }
  ];

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Our Menu</h1>

            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search menu items..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input-field pl-11 w-full"
                />
              </div>
            </div>

            {/* Category Tabs */}
            <div className="mb-8 overflow-x-auto">
              <div className="flex gap-3 pb-2">
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => setCategory(cat.value)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all shadow-lg ${
                      category === cat.value
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xl scale-105'
                        : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white hover:scale-105'
                    }`}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <span>{cat.label}</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                      category === cat.value ? 'bg-white/30 text-white' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {cat.value === 'all' 
                        ? menu.length 
                        : menu.filter(item => item.category === cat.value).length
                      }
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <Loader />
            ) : filteredMenu.length === 0 ? (
              <div className="text-center py-16">
                <span className="text-6xl mb-4 block">🔍</span>
                <p className="text-gray-600 text-lg">No items found</p>
              </div>
            ) : (
              <>
                {/* Category Header */}
                {category !== 'all' && (
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                      <span className="text-3xl">
                        {categories.find(c => c.value === category)?.icon}
                      </span>
                      {categories.find(c => c.value === category)?.label}
                      <span className="text-sm font-normal text-gray-500">
                        ({filteredMenu.length} items)
                      </span>
                    </h2>
                  </div>
                )}

                {/* Menu Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredMenu.map(item => (
                    <MenuCard
                      key={item._id}
                      item={item}
                      onAdd={handleAddToCart}
                      quantity={cart.find(c => c._id === item._id)?.quantity || 0}
                      onUpdateQuantity={updateQuantity}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Menu;
