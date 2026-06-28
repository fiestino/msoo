import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin, ArrowRight } from 'lucide-react';
import { restaurants } from '../../lib/mockData';

export default function RestaurantCards() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Top Restaurants</h2>
          <p className="text-muted text-sm mt-1">Best rated restaurants near you</p>
        </div>
        <Link
          to="/restaurants"
          className="flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {restaurants.map((restaurant, index) => (
          <motion.div
            key={restaurant.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <Link
              to={`/restaurant/${restaurant.id}`}
              className="block bg-white rounded-[20px] shadow-card hover:shadow-card-hover transition-all overflow-hidden group"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {restaurant.isOpen ? (
                  <span className="absolute top-3 right-3 bg-success text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                    OPEN
                  </span>
                ) : (
                  <span className="absolute top-3 right-3 bg-danger text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                    CLOSED
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-[15px] mb-1">
                  {restaurant.name}
                </h3>
                <p className="text-xs text-muted line-clamp-1 mb-2">
                  {restaurant.categories.join(' • ')}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted">
                  <div className="flex items-center gap-1">
                    <Star
                      size={12}
                      className="text-yellow-400 fill-yellow-400"
                    />
                    <span className="font-medium text-secondary">
                      {restaurant.rating}
                    </span>
                    <span>({restaurant.reviewCount})</span>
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
    </section>
  );
}
