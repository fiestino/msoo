import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FoodCard from './FoodCard';
import { foods } from '../../lib/mockData';

export default function PopularFoods() {
  const popularFoods = foods.filter((f) =>
    f.tags.includes('Popular') || f.tags.includes('Best Seller')
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Popular Right Now</h2>
          <p className="text-muted text-sm mt-1">Most ordered dishes this week</p>
        </div>
        <Link
          to="/search?sort=popular"
          className="flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {popularFoods.map((food, index) => (
          <FoodCard key={food.id} food={food} index={index} />
        ))}
      </div>
    </section>
  );
}
