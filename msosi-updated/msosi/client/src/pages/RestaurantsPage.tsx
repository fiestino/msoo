import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin, Search } from 'lucide-react';
import { restaurants } from '../lib/mockData';

export default function RestaurantsPage() {
  const [query, setQuery] = useState('');

  const filtered = restaurants.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.categories.some((c) => c.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
      <h1 className="text-2xl font-bold mb-2">Restaurants</h1>
      <p className="text-muted text-sm mb-6">
        Discover the best restaurants near you
      </p>

      {/* Search */}
      <div className="flex items-center bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden mb-6">
        <Search size={20} className="ml-4 text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search restaurants..."
          className="flex-1 px-3 py-3.5 text-sm bg-transparent outline-none"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((restaurant, index) => (
          <motion.div
            key={restaurant.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={`/restaurant/${restaurant.id}`}
              className="flex bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all overflow-hidden group"
            >
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-32 h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="flex-1 p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold">{restaurant.name}</h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      restaurant.isOpen
                        ? 'bg-success/10 text-success'
                        : 'bg-danger/10 text-danger'
                    }`}
                  >
                    {restaurant.isOpen ? 'OPEN' : 'CLOSED'}
                  </span>
                </div>
                <p className="text-xs text-muted mb-2">
                  {restaurant.categories.join(' • ')}
                </p>
                <p className="text-xs text-muted line-clamp-2 mb-3">
                  {restaurant.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted">
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-medium text-secondary">
                      {restaurant.rating}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    {restaurant.deliveryTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={12} />
                    {restaurant.address.split(',')[0]}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
