import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import ReviewModal from './ReviewModal';

const MenuCard = ({ item, onAdd, quantity = 0, onUpdateQuantity }) => {
  const [imgError, setImgError] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  return (
    <>
      <div className="group relative">
        <div className="card hover:scale-105 transition-transform duration-300 flex flex-col">
          {/* Food Image */}
          <Link to={`/menu/${item._id}`} className="aspect-video rounded-xl mb-4 overflow-hidden relative block">
            {item.image && !imgError ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-400 flex items-center justify-center">
                <span className="text-5xl group-hover:scale-125 transition-transform duration-300">🍽️</span>
              </div>
            )}
          </Link>

          <Link to={`/menu/${item._id}`} className="block hover:text-orange-600 transition-colors">
            <h3 className="font-bold text-lg mb-1 text-gray-800">{item.name}</h3>
          </Link>
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>

          {/* Rating */}
          <div 
            className="flex items-center gap-2 mb-3 cursor-pointer hover:bg-gray-50 p-1 rounded-lg transition-colors inline-flex"
            onClick={() => setShowReviews(true)}
          >
            <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded-lg">
              <span className="text-yellow-500">⭐</span>
              <span className="text-sm font-bold text-green-700">{item.rating?.toFixed(1) || 0}</span>
            </div>
            <span className="text-xs text-blue-500 hover:underline">({item.reviews || 0} reviews)</span>
          </div>

          {/* Price and Category */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              ₹{item.price}
            </p>
            <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold">
              {item.category}
            </span>
          </div>

          {/* Add to Cart Button */}
          {!item.availability ? (
            <button disabled className="w-full py-2.5 bg-gray-200 text-gray-500 rounded-xl cursor-not-allowed font-medium">
              Unavailable
            </button>
          ) : quantity > 0 ? (
            <div className="flex items-center justify-between bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl p-2 shadow-lg">
              <button onClick={() => onUpdateQuantity(item._id, quantity - 1)} className="p-2 hover:bg-white/20 rounded-lg transition-all">
                <Minus size={18} className="text-white font-bold" />
              </button>
              <span className="font-bold text-white text-lg px-4">{quantity}</span>
              <button onClick={() => onUpdateQuantity(item._id, quantity + 1)} className="p-2 hover:bg-white/20 rounded-lg transition-all">
                <Plus size={18} className="text-white font-bold" />
              </button>
            </div>
          ) : (
            <button onClick={() => onAdd(item)} className="btn-primary w-full">
              Add to Cart
            </button>
          )}
        </div>
      </div>
      {showReviews && <ReviewModal item={item} onClose={() => setShowReviews(false)} />}
    </>
  );
};

export default MenuCard;
