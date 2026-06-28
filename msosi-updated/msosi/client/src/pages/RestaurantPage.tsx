import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Clock, MapPin, Phone, Heart, Share2 } from 'lucide-react';
import { restaurants, foods } from '../lib/mockData';
import FoodCard from '../components/home/FoodCard';

export default function RestaurantPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find((r) => r.id === id) || restaurants[0];
  const restaurantFoods = foods.filter((f) => f.restaurantId === restaurant.id);

  return (
    <div className="pb-24 md:pb-8">
      {/* Cover Image */}
      <div className="relative h-56 md:h-72">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 glass rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 glass rounded-full flex items-center justify-center">
              <Heart size={20} className="text-white" />
            </button>
            <button className="w-10 h-10 glass rounded-full flex items-center justify-center">
              <Share2 size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-card p-6 mb-6"
        >
          <div className="flex items-start gap-4">
            <img
              src={restaurant.logo}
              alt={restaurant.name}
              className="w-16 h-16 rounded-2xl object-cover"
            />
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-xl font-bold">{restaurant.name}</h1>
                  <p className="text-sm text-muted mt-0.5">
                    {restaurant.categories.join(' • ')}
                  </p>
                </div>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-lg ${
                    restaurant.isOpen
                      ? 'bg-success/10 text-success'
                      : 'bg-danger/10 text-danger'
                  }`}
                >
                  {restaurant.isOpen ? 'OPEN' : 'CLOSED'}
                </span>
              </div>

              <div className="flex items-center gap-4 mt-3 text-sm">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold">{restaurant.rating}</span>
                  <span className="text-muted">({restaurant.reviewCount})</span>
                </div>
                <div className="flex items-center gap-1 text-muted">
                  <Clock size={14} />
                  {restaurant.deliveryTime}
                </div>
                <div className="flex items-center gap-1 text-muted">
                  <MapPin size={14} />
                  {restaurant.address.split(',')[0]}
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted mt-4 leading-relaxed">
            {restaurant.description}
          </p>

          <div className="flex gap-3 mt-4">
            <a
              href={`tel:${restaurant.phone}`}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary text-sm font-medium"
            >
              <Phone size={16} />
              Call
            </a>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 text-secondary text-sm font-medium">
              <MapPin size={16} />
              Directions
            </button>
          </div>
        </motion.div>

        {/* Menu */}
        <h2 className="text-xl font-bold mb-4">
          Menu ({restaurantFoods.length} items)
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {restaurantFoods.map((food, index) => (
            <FoodCard key={food.id} food={food} index={index} />
          ))}
        </div>

        {restaurantFoods.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-card">
            <p className="text-muted">No menu items available</p>
          </div>
        )}
      </div>
    </div>
  );
}
