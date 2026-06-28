import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  CreditCard,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Heart,
  ClipboardList,
  Settings,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

export default function ProfilePage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const menuItems = [
    { icon: ClipboardList, label: 'My Orders', to: '/orders', color: 'text-blue-500 bg-blue-50' },
    { icon: Heart, label: 'Favorites', to: '/favorites', color: 'text-red-500 bg-red-50' },
    { icon: MapPin, label: 'Saved Addresses', to: '/addresses', color: 'text-green-500 bg-green-50' },
    { icon: CreditCard, label: 'Payment Methods', to: '/payments', color: 'text-purple-500 bg-purple-50' },
    { icon: Bell, label: 'Notifications', to: '/notifications', color: 'text-orange-500 bg-orange-50' },
    { icon: Shield, label: 'Privacy & Security', to: '/privacy', color: 'text-indigo-500 bg-indigo-50' },
    { icon: Settings, label: 'Settings', to: '/settings', color: 'text-gray-500 bg-gray-100' },
    { icon: HelpCircle, label: 'Help & Support', to: '/help', color: 'text-teal-500 bg-teal-50' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24 md:pb-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-card p-6 mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center">
            <span className="text-white text-2xl font-bold">
              {user?.name?.charAt(0) || 'U'}
            </span>
          </div>
          <div>
            <h1 className="text-xl font-bold">{user?.name || 'Guest User'}</h1>
            <p className="text-sm text-muted">{user?.email}</p>
            <p className="text-sm text-muted">{user?.phone}</p>
          </div>
        </div>
        <button className="w-full mt-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors">
          Edit Profile
        </button>
      </motion.div>

      {/* Menu Items */}
      <div className="bg-white rounded-3xl shadow-card overflow-hidden">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigate(item.to)}
              className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}
              >
                <Icon size={20} />
              </div>
              <span className="flex-1 text-left text-sm font-medium">
                {item.label}
              </span>
              <ChevronRight size={18} className="text-muted" />
            </motion.button>
          );
        })}
      </div>

      {/* Logout */}
      <button
        onClick={() => {
          logout();
          navigate('/');
        }}
        className="w-full flex items-center justify-center gap-2 mt-6 py-3.5 rounded-2xl bg-red-50 text-danger font-semibold text-sm hover:bg-red-100 transition-colors"
      >
        <LogOut size={18} />
        Sign Out
      </button>
    </div>
  );
}
