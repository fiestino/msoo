import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Home,
  Heart,
  ClipboardList,
  LogOut,
  ChefHat,
  Bike,
  Shield,
  Bell,
  MessageCircle,
} from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';
import { useAuthStore } from '../../stores/authStore';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const itemCount = useCartStore((s) => s.getItemCount());
  const { user, isAuthenticated, logout } = useAuthStore();

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/restaurants', label: 'Restaurants', icon: ChefHat },
    { to: '/orders', label: 'Orders', icon: ClipboardList },
    { to: '/favorites', label: 'Favorites', icon: Heart },
  ];

  const getDashboardLink = () => {
    if (!user) return null;
    switch (user.role) {
      case 'restaurant': return { to: '/restaurant/dashboard', label: 'Dashboard', icon: ChefHat };
      case 'rider': return { to: '/rider/dashboard', label: 'Dashboard', icon: Bike };
      case 'admin': return { to: '/admin/dashboard', label: 'Admin', icon: Shield };
      default: return null;
    }
  };

  const dashboardLink = getDashboardLink();

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold text-secondary">
              Mso<span className="text-primary">si</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-muted hover:bg-gray-100 hover:text-secondary'
                  }`}
                >
                  <Icon size={18} />
                  {link.label}
                </Link>
              );
            })}
            {dashboardLink && (
              <Link
                to={dashboardLink.to}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  location.pathname.startsWith(dashboardLink.to)
                    ? 'bg-primary text-white'
                    : 'text-muted hover:bg-gray-100 hover:text-secondary'
                }`}
              >
                <dashboardLink.icon size={18} />
                {dashboardLink.label}
              </Link>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button
              onClick={() => navigate('/search')}
              className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-muted"
            >
              <Search size={20} />
            </button>

            {isAuthenticated && (
              <>
                {/* Notifications */}
                <button
                  onClick={() => navigate('/notifications')}
                  className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-muted relative"
                >
                  <Bell size={20} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
                </button>

                {/* Chat */}
                <button
                  onClick={() => navigate('/chat')}
                  className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-muted"
                >
                  <MessageCircle size={20} />
                </button>
              </>
            )}

            {/* Cart */}
            <button
              onClick={() => navigate('/cart')}
              className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-muted relative"
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 gradient-primary text-white text-xs rounded-full flex items-center justify-center font-bold"
                >
                  {itemCount}
                </motion.span>
              )}
            </button>

            {/* Profile / Login */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                </button>
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-card-hover border border-gray-100 overflow-hidden"
                    >
                      <div className="p-4 border-b border-gray-100">
                        <p className="font-semibold text-sm">{user?.name}</p>
                        <p className="text-xs text-muted">{user?.email}</p>
                      </div>
                      <div className="p-2">
                        <Link
                          to="/profile"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                        >
                          <User size={16} />
                          My Profile
                        </Link>
                        <Link
                          to="/orders"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                        >
                          <ClipboardList size={16} />
                          My Orders
                        </Link>
                        <button
                          onClick={() => {
                            logout();
                            setIsProfileOpen(false);
                            navigate('/');
                          }}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-red-50 text-danger transition-colors w-full"
                        >
                          <LogOut size={16} />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="gradient-primary text-white px-5 py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 bg-white"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={20} />
                    {link.label}
                  </Link>
                );
              })}
              {dashboardLink && (
                <Link
                  to={dashboardLink.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted hover:bg-gray-50"
                >
                  <dashboardLink.icon size={20} />
                  {dashboardLink.label}
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
