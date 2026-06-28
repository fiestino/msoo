import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ClipboardList, ArrowRight, Clock, MapPin, RefreshCw } from 'lucide-react';
import { sampleOrders } from '../lib/mockData';
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor } from '../lib/utils';

export default function OrdersPage() {
  const orders = sampleOrders;

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mb-6">
          <ClipboardList size={40} className="text-primary" />
        </div>
        <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
        <p className="text-muted mb-6">Start ordering delicious food!</p>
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
    <div className="max-w-4xl mx-auto px-4 py-6 pb-24 md:pb-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={`/order/${order.id}`}
              className="block bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold">{order.restaurantName}</h3>
                  <p className="text-xs text-muted mt-0.5">
                    Order #{order.id}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-lg ${getOrderStatusColor(
                    order.status
                  )}`}
                >
                  {getOrderStatusLabel(order.status)}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-3">
                {order.items.slice(0, 3).map((item) => (
                  <img
                    key={item.food.id}
                    src={item.food.image}
                    alt={item.food.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                ))}
                {order.items.length > 3 && (
                  <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-muted">
                    +{order.items.length - 3}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4 text-muted text-xs">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {formatDate(order.createdAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} />
                    {order.deliveryAddress.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-primary">
                    {formatPrice(order.total)}
                  </span>
                  <ArrowRight size={16} className="text-muted" />
                </div>
              </div>

              {order.status === 'delivered' && (
                <button
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center gap-2 text-primary text-xs font-semibold mt-3 hover:underline"
                >
                  <RefreshCw size={12} />
                  Reorder
                </button>
              )}
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
