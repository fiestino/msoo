import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import FoodCard from '../components/home/FoodCard';
import { foods } from '../lib/mockData';

export default function FavoritesPage() {
  // Mock favorites - in real app this would come from the store/API
  const favorites = foods.slice(0, 4);

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="w-24 h-24 bg-red-50 rounded-3xl flex items-center justify-center mb-6">
          <Heart size={40} className="text-red-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2">No Favorites Yet</h2>
        <p className="text-muted mb-6">Save your favorite foods for quick access</p>
        <Link
          to="/"
          className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-24 md:pb-8">
      <h1 className="text-2xl font-bold mb-2">Favorites</h1>
      <p className="text-muted text-sm mb-6">Your saved dishes</p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {favorites.map((food, index) => (
          <FoodCard key={food.id} food={food} index={index} />
        ))}
      </div>
    </div>
  );
}
