import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Clock,
  Minus,
  Plus,
  Heart,
  Share2,
  ShoppingCart,
  MessageSquare,
} from 'lucide-react';
import { foods } from '../lib/mockData';
import { useCartStore } from '../stores/cartStore';
import { formatPrice } from '../lib/utils';
import toast from 'react-hot-toast';

export default function FoodDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const food = foods.find((f) => f.id === id) || foods[0];
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = () => {
    addItem(food, quantity, instructions || undefined);
    toast.success(`${food.name} added to cart!`, {
      style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
    });
    navigate('/cart');
  };

  const relatedFoods = foods.filter(
    (f) => f.category === food.category && f.id !== food.id
  );

  return (
    <div className="max-w-4xl mx-auto pb-32 md:pb-8">
      {/* Hero Image */}
      <div className="relative h-64 md:h-80">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Navigation */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 glass rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-10 h-10 glass rounded-full flex items-center justify-center"
            >
              <Heart
                size={20}
                className={isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}
              />
            </button>
            <button className="w-10 h-10 glass rounded-full flex items-center justify-center">
              <Share2 size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Discount Badge */}
        {food.discount && (
          <div className="absolute bottom-4 left-4 gradient-primary text-white text-sm font-bold px-3 py-1.5 rounded-xl">
            {food.discount}% OFF
          </div>
        )}
      </div>

      <div className="px-4 -mt-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-card p-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold">{food.name}</h1>
              <button
                onClick={() => navigate(`/restaurant/${food.restaurantId}`)}
                className="text-sm text-primary font-medium hover:underline"
              >
                {food.restaurantName}
              </button>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">
                {formatPrice(food.price)}
              </div>
              {food.originalPrice && (
                <div className="text-sm text-muted line-through">
                  {formatPrice(food.originalPrice)}
                </div>
              )}
            </div>
          </div>

          {/* Meta */}
          <div className="flex items-center gap-4 py-4 border-y border-gray-100 my-4">
            <div className="flex items-center gap-1.5">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="font-semibold text-sm">{food.rating}</span>
              <span className="text-xs text-muted">({food.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted">
              <Clock size={16} />
              {food.prepTime}
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold text-sm mb-2">Description</h3>
            <p className="text-sm text-muted leading-relaxed">{food.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {food.tags.map((tag) => (
              <span
                key={tag}
                className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Special Instructions */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-semibold mb-2">
              <MessageSquare size={16} />
              Special Instructions
            </label>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g., No onions, extra spicy..."
              rows={2}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 resize-none"
            />
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center"
              >
                <Plus size={16} />
              </button>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="flex-1 gradient-primary text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <ShoppingCart size={18} />
              Add to Cart - {formatPrice(food.price * quantity)}
            </motion.button>
          </div>
        </motion.div>

        {/* Related Items */}
        {relatedFoods.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-bold mb-4">You May Also Like</h3>
            <div className="grid grid-cols-2 gap-4">
              {relatedFoods.slice(0, 4).map((f, i) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => navigate(`/food/${f.id}`)}
                  className="bg-white rounded-2xl shadow-card overflow-hidden cursor-pointer"
                >
                  <img
                    src={f.image}
                    alt={f.name}
                    className="w-full h-28 object-cover"
                  />
                  <div className="p-3">
                    <p className="text-sm font-semibold line-clamp-1">{f.name}</p>
                    <p className="text-xs text-primary font-bold mt-1">
                      {formatPrice(f.price)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
