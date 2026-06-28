import { Link, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingCart, ClipboardList, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCartStore } from '../../stores/cartStore';
import { useAuthStore } from '../../stores/authStore';

export default function BottomNav() {
  const location = useLocation();
  const itemCount = useCartStore((s) => s.getItemCount());
  const { isAuthenticated } = useAuthStore();

  const links = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/search', icon: Search, label: 'Search' },
    { to: '/cart', icon: ShoppingCart, label: 'Cart', badge: itemCount },
    { to: '/orders', icon: ClipboardList, label: 'Orders' },
    { to: isAuthenticated ? '/profile' : '/login', icon: User, label: 'Account' },
  ];

  // Hide on dashboard pages
  if (
    location.pathname.startsWith('/restaurant/') ||
    location.pathname.startsWith('/rider/') ||
    location.pathname.startsWith('/admin/')
  ) {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/20">
      <div className="flex items-center justify-around py-2 px-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className="relative flex flex-col items-center gap-0.5 py-1 px-3"
            >
              <div className="relative">
                <Icon
                  size={22}
                  className={isActive ? 'text-primary' : 'text-muted'}
                />
                {link.badge ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-2.5 w-4.5 h-4.5 gradient-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold"
                  >
                    {link.badge}
                  </motion.span>
                ) : null}
              </div>
              <span
                className={`text-[10px] font-medium ${
                  isActive ? 'text-primary' : 'text-muted'
                }`}
              >
                {link.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 gradient-primary rounded-full"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
