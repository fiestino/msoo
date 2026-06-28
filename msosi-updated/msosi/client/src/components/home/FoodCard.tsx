import { motion } from 'framer-motion';
import { Star, Clock, Plus, Heart } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { FoodItem } from '../../types';
import { useCartStore } from '../../stores/cartStore';
import { formatPrice } from '../../lib/utils';
import toast from 'react-hot-toast';

interface FoodCardProps {
  food: FoodItem;
  index?: number;
}

export default function FoodCard({ food, index = 0 }: FoodCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(food);
    toast.success(`${food.name} added to cart!`, {
      icon: '🛒',
      style: {
        borderRadius: '12px',
        background: '#1E1E1E',
        color: '#fff',
      },
    });
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    toast.success(
      isFavorite ? 'Removed from favorites' : 'Added to favorites!',
      {
        icon: isFavorite ? '💔' : '❤️',
        style: {
          borderRadius: '12px',
          background: '#1E1E1E',
          color: '#fff',
        },
      }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/food/${food.id}`)}
      className="bg-white rounded-[20px] shadow-card hover:shadow-card-hover transition-all cursor-pointer overflow-hidden group"
    >
      {/* Image Container */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Discount Badge */}
        {food.discount && (
          <div className="absolute top-3 left-3 gradient-primary text-white text-xs font-bold px-2.5 py-1 rounded-lg">
            -{food.discount}%
          </div>
        )}
        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 w-8 h-8 glass rounded-full flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Heart
            size={16}
            className={isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}
          />
        </button>
        {/* Tags */}
        {food.tags.length > 0 && (
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            {food.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="glass-dark text-white text-[10px] font-medium px-2 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-[15px] leading-snug line-clamp-1">
            {food.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star size={13} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium">{food.rating}</span>
          </div>
        </div>

        <p className="text-xs text-muted mb-2">{food.restaurantName}</p>

        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1 text-xs text-muted">
            <Clock size={12} />
            {food.prepTime}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              {formatPrice(food.price)}
            </span>
            {food.originalPrice && (
              <span className="text-xs text-muted line-through">
                {formatPrice(food.originalPrice)}
              </span>
            )}
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center text-white hover:opacity-90 transition-opacity"
          >
            <Plus size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
