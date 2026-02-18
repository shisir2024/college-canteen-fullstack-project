import { Plus, Minus, Trash2 } from 'lucide-react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200">
      <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
        <span className="text-2xl">🍽️</span>
      </div>
      
      <div className="flex-1">
        <h4 className="font-semibold">{item.name}</h4>
        <p className="text-sm text-gray-500">₹{item.price} each</p>
      </div>
      
      <div className="flex items-center gap-3">
        <button onClick={() => onUpdateQuantity(item._id, item.quantity - 1)} className="p-1 hover:bg-gray-100 rounded">
          <Minus size={18} />
        </button>
        <span className="font-semibold w-8 text-center">{item.quantity}</span>
        <button onClick={() => onUpdateQuantity(item._id, item.quantity + 1)} className="p-1 hover:bg-gray-100 rounded">
          <Plus size={18} />
        </button>
      </div>
      
      <div className="font-bold text-lg">₹{item.price * item.quantity}</div>
      
      <button onClick={() => onRemove(item._id)} className="p-2 hover:bg-red-50 rounded text-red-500">
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default CartItem;
