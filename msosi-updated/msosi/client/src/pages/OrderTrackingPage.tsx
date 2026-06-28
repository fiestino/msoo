import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  ChefHat,
  Bike,
  Package,
  Home,
} from 'lucide-react';
import { sampleOrders } from '../lib/mockData';
import { formatPrice } from '../lib/utils';

const trackingSteps = [
  { key: 'placed', label: 'Order Placed', icon: Package, description: 'Your order has been received' },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle, description: 'Restaurant confirmed your order' },
  { key: 'preparing', label: 'Preparing', icon: ChefHat, description: 'Chef is preparing your food' },
  { key: 'ready', label: 'Ready', icon: Package, description: 'Food is ready for pickup' },
  { key: 'picked_up', label: 'Picked Up', icon: Bike, description: 'Rider picked up your order' },
  { key: 'on_the_way', label: 'On the Way', icon: Bike, description: 'Rider is on the way to you' },
  { key: 'delivered', label: 'Delivered', icon: Home, description: 'Order delivered successfully' },
];

const statusOrder = ['placed', 'confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way', 'delivered'];

export default function OrderTrackingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = sampleOrders.find((o) => o.id === id) || sampleOrders[0];

  const currentStepIndex = statusOrder.indexOf(order.status);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold">Order #{order.id}</h1>
          <p className="text-xs text-muted">
            {order.restaurantName}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Map Placeholder */}
          <div className="bg-white rounded-2xl shadow-card overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center relative">
              <div className="text-center">
                <MapPin size={32} className="text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">Live Tracking</p>
                <p className="text-xs text-muted">
                  Map will show rider location
                </p>
              </div>
              {order.estimatedDelivery && (
                <div className="absolute top-4 right-4 glass rounded-xl px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-primary" />
                    <span className="text-sm font-semibold">
                      ETA: {order.estimatedDelivery}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tracking Steps */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h3 className="font-semibold mb-6">Order Status</h3>
            <div className="space-y-0">
              {trackingSteps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                return (
                  <div key={step.key} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <motion.div
                        initial={isCurrent ? { scale: 0.8 } : {}}
                        animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                        transition={
                          isCurrent
                            ? { duration: 2, repeat: Infinity }
                            : {}
                        }
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isCompleted
                            ? 'gradient-primary text-white'
                            : 'bg-gray-100 text-muted'
                        }`}
                      >
                        <Icon size={18} />
                      </motion.div>
                      {index < trackingSteps.length - 1 && (
                        <div
                          className={`w-0.5 h-12 ${
                            index < currentStepIndex
                              ? 'bg-primary'
                              : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                    <div className="pb-8">
                      <p
                        className={`font-medium text-sm ${
                          isCompleted ? 'text-secondary' : 'text-muted'
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-xs text-muted mt-0.5">
                        {step.description}
                      </p>
                      {isCurrent && (
                        <span className="inline-block text-xs text-primary font-medium mt-1">
                          Current status
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Side Info */}
        <div className="space-y-4">
          {/* Rider Info */}
          {order.riderName && (
            <div className="bg-white rounded-2xl shadow-card p-5">
              <h3 className="font-semibold text-sm mb-3">Your Rider</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                  {order.riderName.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-sm">{order.riderName}</p>
                  <p className="text-xs text-muted">Delivery Partner</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors">
                  <Phone size={16} />
                  Call
                </button>
                <button
                  onClick={() => navigate('/chat')}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                >
                  <MessageCircle size={16} />
                  Chat
                </button>
              </div>
            </div>
          )}

          {/* Order Items */}
          <div className="bg-white rounded-2xl shadow-card p-5">
            <h3 className="font-semibold text-sm mb-3">Order Items</h3>
            {order.items.map((item) => (
              <div
                key={item.food.id}
                className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
              >
                <img
                  src={item.food.image}
                  alt={item.food.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="text-xs font-medium">{item.food.name}</p>
                  <p className="text-[10px] text-muted">x{item.quantity}</p>
                </div>
                <span className="text-xs font-semibold">
                  {formatPrice(item.food.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="border-t border-gray-100 mt-3 pt-3 flex justify-between">
              <span className="text-sm font-semibold">Total</span>
              <span className="text-sm font-bold text-primary">
                {formatPrice(order.total)}
              </span>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white rounded-2xl shadow-card p-5">
            <h3 className="font-semibold text-sm mb-3">Delivery Address</h3>
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium">
                  {order.deliveryAddress.label}
                </p>
                <p className="text-xs text-muted">
                  {order.deliveryAddress.street}, {order.deliveryAddress.city}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
