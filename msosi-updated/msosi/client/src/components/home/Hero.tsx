import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Clock, Star } from 'lucide-react';

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 relative">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Clock size={14} />
              Delivery in 20-30 min
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Delicious Food,{' '}
              <span className="text-gradient">Delivered</span> to Your Door
            </h1>
            <p className="text-muted text-lg mb-8 max-w-md">
              Order from the best restaurants in Dar es Salaam. Fresh, fast, and
              always satisfying.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="relative mb-6">
              <div className="flex items-center bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden">
                <div className="flex items-center gap-2 pl-5 text-muted">
                  <Search size={20} />
                </div>
                <input
                  type="text"
                  placeholder="Search food, restaurants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-4 text-sm bg-transparent outline-none placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  className="gradient-primary text-white px-6 py-3 m-1.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-muted">
              <MapPin size={16} className="text-primary" />
              <span>Delivering to: </span>
              <button className="text-primary font-semibold hover:underline">
                Dar es Salaam, Tanzania
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-8">
              {[
                { value: '500+', label: 'Restaurants' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '50K+', label: 'Deliveries' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-secondary">{stat.value}</p>
                  <p className="text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
                alt="Delicious food spread"
                className="rounded-3xl shadow-2xl w-full h-[420px] object-cover"
              />
              {/* Floating Card 1 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -left-8 top-16 glass rounded-2xl p-4 shadow-card-hover"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100"
                      alt="Burger"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Chicken Burger</p>
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-muted">4.8</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card 2 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -right-6 bottom-20 glass rounded-2xl p-4 shadow-card-hover"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
                    <Clock size={18} className="text-success" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Fast Delivery</p>
                    <p className="text-xs text-muted">20-30 minutes</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
