import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bike,
  DollarSign,
  Package,
  Star,
  Phone,
  Navigation,
  CheckCircle,
  TrendingUp,
  History,
  Power,
} from 'lucide-react';
import { formatPrice } from '../lib/utils';

export default function RiderDashboard() {
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('active');

  const stats = [
    { label: "Today's Deliveries", value: '8', icon: Package, color: 'text-blue-500 bg-blue-50' },
    { label: "Today's Earnings", value: 'Tsh 32,000', icon: DollarSign, color: 'text-green-500 bg-green-50' },
    { label: 'Total Deliveries', value: '1,245', icon: Bike, color: 'text-primary bg-primary/10' },
    { label: 'Rating', value: '4.9', icon: Star, color: 'text-yellow-500 bg-yellow-50' },
  ];

  const activeOrders = [
    {
      id: 'ORD-201',
      restaurant: 'Mama Ntilie',
      restaurantAddress: 'Mikocheni, Dar es Salaam',
      customer: 'Grace M.',
      customerAddress: 'Sinza, Dar es Salaam',
      customerPhone: '+255 712 345 678',
      total: 21000,
      earnings: 3500,
      status: 'picking_up',
      distance: '2.3 km',
    },
  ];

  const deliveryHistory = [
    { id: 'ORD-195', restaurant: 'Pizza Palace', customer: 'John K.', earnings: 4000, time: '1 hour ago', rating: 5 },
    { id: 'ORD-192', restaurant: 'Burger Bae', customer: 'Sarah L.', earnings: 3000, time: '3 hours ago', rating: 4 },
    { id: 'ORD-188', restaurant: 'Mama Ntilie', customer: 'David M.', earnings: 3500, time: '5 hours ago', rating: 5 },
    { id: 'ORD-185', restaurant: 'Wok & Roll', customer: 'Anna P.', earnings: 5000, time: 'Yesterday', rating: 5 },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Rider Dashboard</h1>
          <p className="text-muted text-sm">Welcome, John!</p>
        </div>
        <button
          onClick={() => setIsOnline(!isOnline)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            isOnline
              ? 'bg-success text-white'
              : 'bg-gray-200 text-muted'
          }`}
        >
          <Power size={16} />
          {isOnline ? 'Online' : 'Offline'}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-card p-4"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.color} mb-2`}>
                <Icon size={18} />
              </div>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-[11px] text-muted">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6">
        <button
          onClick={() => setActiveTab('active')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium ${
            activeTab === 'active'
              ? 'bg-white shadow-sm text-secondary'
              : 'text-muted'
          }`}
        >
          <Package size={16} />
          Active ({activeOrders.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium ${
            activeTab === 'history'
              ? 'bg-white shadow-sm text-secondary'
              : 'text-muted'
          }`}
        >
          <History size={16} />
          History
        </button>
      </div>

      {activeTab === 'active' && (
        <div className="space-y-4">
          {activeOrders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-card">
              <Bike size={48} className="text-muted mx-auto mb-3" />
              <h3 className="font-semibold mb-1">No Active Orders</h3>
              <p className="text-sm text-muted">
                {isOnline
                  ? 'Waiting for new delivery requests...'
                  : 'Go online to receive delivery requests'}
              </p>
            </div>
          ) : (
            activeOrders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-card overflow-hidden"
              >
                {/* Map placeholder */}
                <div className="h-32 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
                  <div className="text-center">
                    <Navigation size={24} className="text-primary mx-auto mb-1" />
                    <p className="text-xs font-medium">{order.distance} away</p>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold">{order.id}</span>
                    <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-lg">
                      PICKING UP
                    </span>
                  </div>

                  {/* Pickup */}
                  <div className="flex gap-3 mb-3">
                    <div className="w-6 flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <div className="w-0.5 h-8 bg-gray-200" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-primary">PICKUP</p>
                      <p className="text-sm font-semibold">{order.restaurant}</p>
                      <p className="text-xs text-muted">{order.restaurantAddress}</p>
                    </div>
                  </div>

                  {/* Dropoff */}
                  <div className="flex gap-3 mb-4">
                    <div className="w-6 flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-success" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-success">DROP-OFF</p>
                      <p className="text-sm font-semibold">{order.customer}</p>
                      <p className="text-xs text-muted">{order.customerAddress}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mb-4">
                    <div>
                      <p className="text-xs text-muted">Order Total</p>
                      <p className="font-semibold">{formatPrice(order.total)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted">Your Earnings</p>
                      <p className="font-semibold text-success">{formatPrice(order.earnings)}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={`tel:${order.customerPhone}`}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-100 text-sm font-medium"
                    >
                      <Phone size={16} />
                      Call Customer
                    </a>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold">
                      <Navigation size={16} />
                      Navigate
                    </button>
                  </div>

                  <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-success text-white text-sm font-semibold mt-3">
                    <CheckCircle size={16} />
                    Mark as Picked Up
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {deliveryHistory.map((delivery, index) => (
            <motion.div
              key={delivery.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-card p-4 flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
                <CheckCircle size={20} className="text-success" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{delivery.id}</span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: delivery.rating }).map((_, i) => (
                      <Star key={i} size={10} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted">
                  {delivery.restaurant} → {delivery.customer}
                </p>
                <p className="text-[10px] text-muted">{delivery.time}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-success">
                  +{formatPrice(delivery.earnings)}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Earnings Summary */}
          <div className="bg-white rounded-2xl shadow-card p-5 mt-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <TrendingUp size={18} />
              Earnings This Week
            </h3>
            <div className="space-y-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                const amount = [15000, 22000, 18000, 32000, 28000, 45000, 20000][i];
                const maxAmount = 45000;
                return (
                  <div key={day} className="flex items-center gap-3">
                    <span className="text-xs text-muted w-8">{day}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(amount / maxAmount) * 100}%` }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-success h-full rounded-full"
                      />
                    </div>
                    <span className="text-xs font-medium w-20 text-right">
                      {formatPrice(amount)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 p-3 bg-success/5 rounded-xl flex justify-between">
              <span className="text-sm font-medium">Total This Week</span>
              <span className="text-sm font-bold text-success">
                {formatPrice(180000)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
