import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FoodCard from './FoodCard';
import { foods, categories } from '../../lib/mockData';

export default function AllFoods() {
  const [activeCategory, setActiveCategory] = useState('All');
  const allCategories = ['All', ...categories.map((c) => c.name)];

  const filteredFoods =
    activeCategory === 'All'
      ? foods
      : foods.filter((f) => f.category === activeCategory);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Explore Menu</h2>
          <p className="text-muted text-sm mt-1">
            Discover delicious meals near you
          </p>
        </div>
        <Link
          to="/search"
          className="flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-4">
        {allCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'gradient-primary text-white'
                : 'bg-white text-muted hover:bg-gray-50 border border-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredFoods.map((food, index) => (
          <FoodCard key={food.id} food={food} index={index} />
        ))}
      </div>

      {filteredFoods.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted text-lg">No items found in this category</p>
        </div>
      )}
    </section>
  );
}
