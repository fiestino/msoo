import { motion } from 'framer-motion';
import { Bell, Package, Percent, AlertCircle, Check } from 'lucide-react';

const notifications = [
  {
    id: '1',
    title: 'Order Delivered!',
    message: 'Your order from Mama Ntilie has been delivered. Enjoy your meal!',
    type: 'order' as const,
    time: '5 min ago',
    read: false,
  },
  {
    id: '2',
    title: '30% Off This Weekend!',
    message: 'Get 30% off on all orders this weekend. Use code WEEKEND30.',
    type: 'promo' as const,
    time: '1 hour ago',
    read: false,
  },
  {
    id: '3',
    title: 'Rider on the Way',
    message: 'Your rider John is heading to your location. ETA: 10 minutes.',
    type: 'order' as const,
    time: '2 hours ago',
    read: true,
  },
  {
    id: '4',
    title: 'New Restaurant Added',
    message: 'Check out Wok & Roll - Fresh Asian cuisine now available on Msosi!',
    type: 'system' as const,
    time: '1 day ago',
    read: true,
  },
  {
    id: '5',
    title: 'Flash Sale Alert',
    message: 'Pizza Palace is offering 50% off for the next 2 hours!',
    type: 'promo' as const,
    time: '2 days ago',
    read: true,
  },
];

const iconMap = {
  order: { icon: Package, color: 'text-blue-500 bg-blue-50' },
  promo: { icon: Percent, color: 'text-primary bg-primary/10' },
  system: { icon: AlertCircle, color: 'text-purple-500 bg-purple-50' },
};

export default function NotificationsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24 md:pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-muted text-sm mt-1">Stay updated with your orders</p>
        </div>
        <button className="flex items-center gap-1 text-sm text-primary font-medium">
          <Check size={16} />
          Mark all read
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif, index) => {
          const { icon: Icon, color } = iconMap[notif.type];
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white rounded-2xl shadow-card p-4 flex gap-4 ${
                !notif.read ? 'border-l-4 border-primary' : ''
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}
              >
                <Icon size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className={`text-sm ${!notif.read ? 'font-bold' : 'font-medium'}`}>
                    {notif.title}
                  </h3>
                  {!notif.read && (
                    <span className="w-2 h-2 bg-primary rounded-full shrink-0 mt-1.5" />
                  )}
                </div>
                <p className="text-xs text-muted mt-0.5 line-clamp-2">
                  {notif.message}
                </p>
                <p className="text-[10px] text-muted mt-1">{notif.time}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {notifications.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell size={32} className="text-muted" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No Notifications</h3>
          <p className="text-muted text-sm">You're all caught up!</p>
        </div>
      )}
    </div>
  );
}
