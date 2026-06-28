import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Smartphone,
  AlertTriangle,
  Shield,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { useCartStore } from '../stores/cartStore';
import { formatPrice } from '../lib/utils';
import { paymentMethods } from '../lib/mockData';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { items, getSubtotal, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = getSubtotal();
  const deliveryFee = 2500;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    if (!selectedPayment || !address) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle size={48} className="text-success" />
          </motion.div>
          <h2 className="text-2xl font-bold mb-2">Order Placed!</h2>
          <p className="text-muted mb-2">
            Your order has been confirmed and is being prepared.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-primary font-medium mb-6">
            <Clock size={16} />
            Estimated delivery: 25-35 minutes
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate('/orders')}
              className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
            >
              Track Order
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-gray-100 text-secondary px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-32 md:pb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold">Checkout</h1>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 mb-8">
        {[
          { num: 1, label: 'Delivery' },
          { num: 2, label: 'Payment' },
          { num: 3, label: 'Confirm' },
        ].map((s, i) => (
          <div key={s.num} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= s.num
                  ? 'gradient-primary text-white'
                  : 'bg-gray-100 text-muted'
              }`}
            >
              {step > s.num ? <CheckCircle size={18} /> : s.num}
            </div>
            <span
              className={`text-sm font-medium hidden sm:block ${
                step >= s.num ? 'text-secondary' : 'text-muted'
              }`}
            >
              {s.label}
            </span>
            {i < 2 && (
              <div
                className={`flex-1 h-0.5 rounded ${
                  step > s.num ? 'bg-primary' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Step 1: Delivery Address */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Delivery Address</h3>
                  <p className="text-xs text-muted">Where should we deliver?</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium block mb-1.5">
                    Full Address
                  </label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g., Plot 45, Mikocheni B, Dar es Salaam"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                  />
                </div>

                {/* Saved Addresses */}
                <div>
                  <p className="text-sm font-medium mb-2">Saved Addresses</p>
                  {[
                    { label: 'Home', address: 'Plot 45, Mikocheni B, Dar es Salaam' },
                    { label: 'Office', address: 'Ohio Street, CBD, Dar es Salaam' },
                  ].map((addr) => (
                    <button
                      key={addr.label}
                      onClick={() => setAddress(addr.address)}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left mb-2 transition-all ${
                        address === addr.address
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <MapPin size={16} className="text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{addr.label}</p>
                        <p className="text-xs text-muted">{addr.address}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  if (!address) {
                    toast.error('Please enter a delivery address');
                    return;
                  }
                  setStep(2);
                }}
                className="w-full gradient-primary text-white py-3.5 rounded-xl text-sm font-semibold mt-4 hover:opacity-90 transition-opacity"
              >
                Continue to Payment
              </button>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <CreditCard size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Payment Method</h3>
                  <p className="text-xs text-muted">
                    Choose how you want to pay
                  </p>
                </div>
              </div>

              {/* Warning Notice */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={18} className="text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-amber-800">
                      Payment Policy
                    </p>
                    <p className="text-xs text-amber-700 mt-1">
                      All payments are final. Once payment is processed, orders cannot be
                      cancelled or refunded. Please review your order carefully before
                      confirming payment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile Money */}
              <div className="mb-4">
                <p className="text-sm font-medium mb-2 flex items-center gap-2">
                  <Smartphone size={16} />
                  Mobile Money
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {paymentMethods
                    .filter((pm) =>
                      ['mpesa', 'airtel', 'tigo', 'halopesa'].includes(pm.type)
                    )
                    .map((pm) => (
                      <button
                        key={pm.id}
                        onClick={() => setSelectedPayment(pm.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                          selectedPayment === pm.id
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Smartphone size={18} className="text-primary" />
                        <div className="text-left">
                          <p className="text-sm font-medium">{pm.label}</p>
                          <p className="text-[10px] text-muted">{pm.details}</p>
                        </div>
                      </button>
                    ))}
                </div>
              </div>

              {/* Cards */}
              <div className="mb-4">
                <p className="text-sm font-medium mb-2 flex items-center gap-2">
                  <CreditCard size={16} />
                  Card Payment
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {paymentMethods
                    .filter((pm) =>
                      ['visa', 'mastercard'].includes(pm.type)
                    )
                    .map((pm) => (
                      <button
                        key={pm.id}
                        onClick={() => setSelectedPayment(pm.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                          selectedPayment === pm.id
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <CreditCard size={18} className="text-primary" />
                        <div className="text-left">
                          <p className="text-sm font-medium">{pm.label}</p>
                          <p className="text-[10px] text-muted">{pm.details}</p>
                        </div>
                      </button>
                    ))}
                </div>
              </div>

              {/* Phone Number for Mobile Money */}
              {selectedPayment &&
                ['pm1', 'pm2', 'pm3', 'pm4'].includes(selectedPayment) && (
                  <div className="mt-4">
                    <label className="text-sm font-medium block mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+255 7XX XXX XXX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>
                )}

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-100 text-secondary py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => {
                    if (!selectedPayment) {
                      toast.error('Please select a payment method');
                      return;
                    }
                    setStep(3);
                  }}
                  className="flex-1 gradient-primary text-white py-3.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Review Order
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h3 className="font-semibold mb-4">Order Review</h3>
                {items.map((item) => (
                  <div
                    key={item.food.id}
                    className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0"
                  >
                    <img
                      src={item.food.image}
                      alt={item.food.name}
                      className="w-14 h-14 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.food.name}</p>
                      <p className="text-xs text-muted">x{item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold">
                      {formatPrice(item.food.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl shadow-card p-6">
                <div className="flex items-start gap-3 mb-3">
                  <MapPin size={18} className="text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Delivery Address</p>
                    <p className="text-xs text-muted">{address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CreditCard size={18} className="text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Payment Method</p>
                    <p className="text-xs text-muted">
                      {paymentMethods.find((p) => p.id === selectedPayment)?.label}
                    </p>
                  </div>
                </div>
              </div>

              {/* Final Warning */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Shield size={18} className="text-red-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-red-800">
                      No Cancellation After Payment
                    </p>
                    <p className="text-xs text-red-700 mt-1">
                      By placing this order, you agree that payment is non-refundable. 
                      Orders cannot be cancelled once payment has been confirmed. 
                      Please ensure all details are correct before proceeding.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-gray-100 text-secondary py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="flex-1 gradient-primary text-white py-3.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    `Pay ${formatPrice(total)}`
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-card p-5 sticky top-20">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              {items.map((item) => (
                <div key={item.food.id} className="flex justify-between">
                  <span className="text-muted">
                    {item.food.name} x{item.quantity}
                  </span>
                  <span>{formatPrice(item.food.price * item.quantity)}</span>
                </div>
              ))}
              <div className="border-t border-gray-100 pt-3">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-muted">Delivery Fee</span>
                  <span>{formatPrice(deliveryFee)}</span>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-primary text-lg">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-success/5 rounded-xl flex items-center gap-2">
              <Shield size={16} className="text-success" />
              <span className="text-xs text-success font-medium">
                Secure & encrypted payment
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
