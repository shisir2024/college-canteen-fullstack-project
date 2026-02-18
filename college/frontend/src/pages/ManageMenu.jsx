import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import { getMenuItems, addMenuItem, updateMenuItem, deleteMenuItem, initializeMockData } from '../utils/mockData';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2 } from 'lucide-react';
import Loader from '../components/common/Loader';

const ManageMenu = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    availability: true,
    description: '',
    rating: 4.0,
    reviews: 0
  });

  useEffect(() => {
    initializeMockData();
    fetchMenu();
  }, []);

  const fetchMenu = () => {
    const items = getMenuItems();
    setMenu(items);
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (editItem) {
        updateMenuItem(editItem._id, formData);
        toast.success('Item updated');
      } else {
        addMenuItem(formData);
        toast.success('Item added');
      }
      fetchMenu();
      resetForm();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = (id) => {
    if (!confirm('Delete this item?')) return;
    try {
      deleteMenuItem(id);
      toast.success('Item deleted');
      fetchMenu();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setFormData({
      name: item.name,
      price: item.price,
      category: item.category,
      availability: item.availability
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', category: '', availability: true, description: '', rating: 4.0, reviews: 0 });
    setEditItem(null);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold">Manage Menu</h1>
              <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
                <Plus size={20} />
                Add Item
              </button>
            </div>

            {loading ? (
              <Loader />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menu.map(item => (
                  <div key={item._id} className="card">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.category}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${item.availability ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {item.availability ? 'Available' : 'Unavailable'}
                      </span>
                    </div>
                    <p className="text-xl font-bold text-primary mb-4">₹{item.price}</p>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(item)} className="btn-secondary flex-1 flex items-center justify-center gap-2">
                        <Edit size={16} />
                        Edit
                      </button>
                      <button onClick={() => handleDelete(item._id)} className="bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-lg">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">{editItem ? 'Edit Item' : 'Add Item'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Price</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.checked })}
                  className="w-4 h-4"
                />
                <label className="text-sm font-medium">Available</label>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex-1">
                  {editItem ? 'Update' : 'Add'}
                </button>
                <button type="button" onClick={resetForm} className="btn-secondary flex-1">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageMenu;
