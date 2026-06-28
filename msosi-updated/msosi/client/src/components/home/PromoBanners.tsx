import { motion } from 'framer-motion';
import { ArrowRight, Percent, Truck, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const promos = [
  {
    id: 1,
    title: 'Get 30% Off',
    subtitle: 'On your first order',
    description: 'Use code MSOSI30 at checkout',
    icon: Percent,
    gradient: 'from-primary to-orange-400',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
  },
  {
    id: 2,
    title: 'Free Delivery',
    subtitle: 'Orders above Tsh 20,000',
    description: 'No minimum order required',
    icon: Truck,
    gradient: 'from-emerald-500 to-green-400',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
  },
  {
    id: 3,
    title: 'Flash Sale',
    subtitle: 'Ends in 2 hours',
    description: 'Up to 50% off selected restaurants',
    icon: Clock,
    gradient: 'from-purple-600 to-pink-500',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400',
  },
];

export default function PromoBanners() {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {promos.map((promo, index) => {
          const Icon = promo.icon;
          return (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate('/search')}
              className={`min-w-[300px] md:flex-1 bg-gradient-to-r ${promo.gradient} rounded-2xl p-6 cursor-pointer relative overflow-hidden`}
            >
              <div className="relative z-10">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="text-white text-xl font-bold">{promo.title}</h3>
                <p className="text-white/90 text-sm mt-1">{promo.subtitle}</p>
                <p className="text-white/70 text-xs mt-1">{promo.description}</p>
                <button className="flex items-center gap-1 text-white text-sm font-semibold mt-3 hover:gap-2 transition-all">
                  Order Now <ArrowRight size={14} />
                </button>
              </div>
              {/* Decorative circles */}
              <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full" />
              <div className="absolute right-8 -top-4 w-20 h-20 bg-white/10 rounded-full" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
