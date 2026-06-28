import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Pizza,
  Beef,
  Drumstick,
  Soup,
  Salad,
  CakeSlice,
  Coffee,
  Sandwich,
} from 'lucide-react';
import { categories } from '../../lib/mockData';

const iconMap: Record<string, React.ElementType> = {
  pizza: Pizza,
  beef: Beef,
  drumstick: Drumstick,
  soup: Soup,
  salad: Salad,
  'cake-slice': CakeSlice,
  coffee: Coffee,
  sandwich: Sandwich,
};

const bgColors = [
  'bg-orange-50',
  'bg-red-50',
  'bg-amber-50',
  'bg-emerald-50',
  'bg-green-50',
  'bg-pink-50',
  'bg-blue-50',
  'bg-purple-50',
];

const iconColors = [
  'text-orange-500',
  'text-red-500',
  'text-amber-500',
  'text-emerald-500',
  'text-green-500',
  'text-pink-500',
  'text-blue-500',
  'text-purple-500',
];

export default function Categories() {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Browse Categories</h2>
          <p className="text-muted text-sm mt-1">Find your favorite food type</p>
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
        {categories.map((cat, index) => {
          const Icon = iconMap[cat.icon] || Pizza;
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/search?category=${cat.name}`)}
              className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-2xl bg-white shadow-card hover:shadow-card-hover transition-all cursor-pointer group"
            >
              <div
                className={`w-12 h-12 md:w-14 md:h-14 rounded-xl ${bgColors[index]} flex items-center justify-center group-hover:scale-110 transition-transform`}
              >
                <Icon size={24} className={iconColors[index]} />
              </div>
              <span className="text-xs md:text-sm font-medium text-center leading-tight">
                {cat.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
