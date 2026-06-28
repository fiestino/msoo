import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  ArrowLeft,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { useCartStore } from '../stores/cartStore';
import { formatPrice } from '../lib/utils';

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, getSubtotal } =
    useCartStore();
  const navigate = useNavigate();
  const subtotal = getSubtotal();
  const deliveryFee = items.length > 0 ? 2500 : 0;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <ShoppingCart size={40} className="text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
          <p className="text-muted mb-6">
            Browse our menu and add some delicious food!
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Browse Menu
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-32 md:pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold">Your Cart</h1>
            <p className="text-muted text-sm">
              {items.length} item{items.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-danger font-medium hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.food.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                className="bg-white rounded-2xl shadow-card p-4"
              >
                <div className="flex gap-4">
                  <img
                    src={item.food.image}
                    alt={item.food.name}
                    className="w-24 h-24 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-sm">
                          {item.food.name}
                        </h3>
                        <p className="text-xs text-muted mt-0.5">
                          {item.food.restaurantName}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.food.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-muted hover:text-danger transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {item.specialInstructions && (
                      <div className="flex items-start gap-1.5 mt-2 text-xs text-muted">
                        <MessageSquare size={12} className="mt-0.5 shrink-0" />
                        {item.specialInstructions}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-primary font-bold">
                        {formatPrice(item.food.price * item.quantity)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.food.id, item.quantity - 1)
                          }
                          className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-semibold text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.food.id, item.quantity + 1)
                          }
                          className="w-8 h-8 rounded-lg gradient-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-card p-5 sticky top-20">
            <h3 className="font-semibold mb-4">Order Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Delivery Fee</span>
                <span className="font-medium">{formatPrice(deliveryFee)}</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-primary text-lg">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full gradient-primary text-white py-3.5 rounded-xl text-sm font-semibold mt-5 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              Proceed to Checkout
              <ArrowRight size={18} />
            </button>

            <Link
              to="/"
              className="block text-center text-sm text-primary font-medium mt-3 hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
