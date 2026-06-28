import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Package,
  DollarSign,
  Clock,
  Plus,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Users,
  Star,
  ChefHat,
  CheckCircle,
  XCircle,
  Image,
} from 'lucide-react';
import { foods } from '../lib/mockData';
import { formatPrice } from '../lib/utils';

const tabs = ['Overview', 'Orders', 'Menu', 'Analytics'];

export default function RestaurantDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [showAddItem, setShowAddItem] = useState(false);

  const stats = [
    { label: "Today's Orders", value: '24', change: '+12%', icon: Package, color: 'text-blue-500 bg-blue-50' },
    { label: "Today's Revenue", value: 'Tsh 486,000', change: '+8%', icon: DollarSign, color: 'text-green-500 bg-green-50' },
    { label: 'Avg. Prep Time', value: '22 min', change: '-5%', icon: Clock, color: 'text-orange-500 bg-orange-50' },
    { label: 'Rating', value: '4.8', change: '+0.1', icon: Star, color: 'text-yellow-500 bg-yellow-50' },
  ];

  const pendingOrders = [
    { id: 'ORD-101', customer: 'Grace M.', items: 'Pilau Special x2, Chips Mayai', total: 21000, time: '3 min ago', status: 'new' },
    { id: 'ORD-102', customer: 'James K.', items: 'Nyama Choma Platter x1', total: 22000, time: '8 min ago', status: 'preparing' },
    { id: 'ORD-103', customer: 'Sarah L.', items: 'Chicken Burger x3, Smoothie x2', total: 48000, time: '15 min ago', status: 'ready' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Restaurant Dashboard</h1>
          <p className="text-muted text-sm">Mama Ntilie - Mikocheni</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 bg-success/10 text-success px-3 py-1.5 rounded-xl text-sm font-medium">
            <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
            Open
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-white shadow-sm text-secondary'
                : 'text-muted hover:text-secondary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-card p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-medium text-success flex items-center gap-0.5">
                      <TrendingUp size={12} />
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted mt-0.5">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Pending Orders */}
          <div className="bg-white rounded-2xl shadow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Active Orders</h3>
              <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-lg">
                {pendingOrders.length} Active
              </span>
            </div>
            <div className="space-y-3">
              {pendingOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-primary/30 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold">{order.id}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          order.status === 'new'
                            ? 'bg-blue-100 text-blue-700'
                            : order.status === 'preparing'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-muted">{order.customer} - {order.items}</p>
                    <p className="text-xs text-muted">{order.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary">
                      {formatPrice(order.total)}
                    </p>
                    <div className="flex gap-1 mt-2">
                      <button className="p-1.5 rounded-lg bg-success/10 text-success hover:bg-success/20">
                        <CheckCircle size={14} />
                      </button>
                      <button className="p-1.5 rounded-lg bg-danger/10 text-danger hover:bg-danger/20">
                        <XCircle size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Menu' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">Menu Items</h3>
            <button
              onClick={() => setShowAddItem(!showAddItem)}
              className="flex items-center gap-2 gradient-primary text-white px-4 py-2 rounded-xl text-sm font-medium"
            >
              <Plus size={16} />
              Add Item
            </button>
          </div>

          {showAddItem && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-white rounded-2xl shadow-card p-6"
            >
              <h3 className="font-semibold mb-4">Add New Menu Item</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium block mb-1.5">Food Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Chicken Biryani"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1.5">Price (Tsh)</label>
                  <input
                    type="number"
                    placeholder="e.g., 15000"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1.5">Category</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary">
                    <option>Local Food</option>
                    <option>Grills</option>
                    <option>Fast Food</option>
                    <option>Drinks</option>
                    <option>Desserts</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1.5">Prep Time</label>
                  <input
                    type="text"
                    placeholder="e.g., 20-30 min"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium block mb-1.5">Description</label>
                  <textarea
                    rows={2}
                    placeholder="Describe the dish..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium block mb-1.5">Food Photo</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Image size={32} className="text-muted mx-auto mb-2" />
                    <p className="text-sm text-muted">Click to upload or drag & drop</p>
                    <p className="text-xs text-muted mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setShowAddItem(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium"
                >
                  Cancel
                </button>
                <button className="flex-1 gradient-primary text-white py-3 rounded-xl text-sm font-semibold">
                  Add Item
                </button>
              </div>
            </motion.div>
          )}

          {/* Menu Items List */}
          <div className="space-y-3">
            {foods.filter((f) => f.restaurantId === 'r1').map((food) => (
              <div
                key={food.id}
                className="bg-white rounded-2xl shadow-card p-4 flex items-center gap-4"
              >
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{food.name}</h4>
                  <p className="text-xs text-muted">{food.category}</p>
                  <p className="text-sm font-bold text-primary mt-1">
                    {formatPrice(food.price)}
                  </p>
                </div>
                <div className="flex gap-1">
                  <button className="p-2 rounded-lg hover:bg-gray-100 text-muted">
                    <Eye size={16} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 text-muted">
                    <Edit size={16} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-red-50 text-danger">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Orders' && (
        <div className="bg-white rounded-2xl shadow-card p-5">
          <h3 className="font-semibold mb-4">All Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-muted font-medium">Order ID</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Customer</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Items</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Total</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {pendingOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50">
                    <td className="py-3 px-2 font-medium">{order.id}</td>
                    <td className="py-3 px-2">{order.customer}</td>
                    <td className="py-3 px-2 text-muted max-w-[200px] truncate">{order.items}</td>
                    <td className="py-3 px-2 font-semibold text-primary">{formatPrice(order.total)}</td>
                    <td className="py-3 px-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        order.status === 'new' ? 'bg-blue-100 text-blue-700'
                          : order.status === 'preparing' ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {order.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'Analytics' && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl shadow-card p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <BarChart3 size={18} />
              Sales Overview
            </h3>
            <div className="space-y-3">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                const width = [60, 75, 45, 90, 80, 100, 70][i];
                return (
                  <div key={day} className="flex items-center gap-3">
                    <span className="text-xs text-muted w-8">{day}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${width}%` }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="gradient-primary h-full rounded-full"
                      />
                    </div>
                    <span className="text-xs font-medium w-16 text-right">
                      {formatPrice(width * 5000)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <ChefHat size={18} />
              Top Dishes
            </h3>
            <div className="space-y-3">
              {foods.filter((f) => f.restaurantId === 'r1').slice(0, 5).map((food, i) => (
                <div key={food.id} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted w-5">#{i + 1}</span>
                  <img src={food.image} alt={food.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{food.name}</p>
                    <p className="text-xs text-muted">{food.reviewCount} orders</p>
                  </div>
                  <span className="text-sm font-semibold">{formatPrice(food.price)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Users size={18} />
              Customer Stats
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <p className="text-2xl font-bold">342</p>
                <p className="text-xs text-muted">Total Customers</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <p className="text-2xl font-bold">28</p>
                <p className="text-xs text-muted">New This Week</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <p className="text-2xl font-bold">65%</p>
                <p className="text-xs text-muted">Return Rate</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <p className="text-2xl font-bold">4.8</p>
                <p className="text-xs text-muted">Avg. Rating</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
