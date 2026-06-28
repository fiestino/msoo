export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
  avatar?: string;
  role: 'customer' | 'restaurant' | 'rider' | 'admin';
  createdAt: string;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image: string;
  logo: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  address: string;
  phone: string;
  isOpen: boolean;
  categories: string[];
  ownerId: string;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  prepTime: string;
  category: string;
  restaurantId: string;
  restaurantName: string;
  isAvailable: boolean;
  discount?: number;
  tags: string[];
}

export interface CartItem {
  food: FoodItem;
  quantity: number;
  specialInstructions?: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  region: string;
  isDefault: boolean;
  lat?: number;
  lng?: number;
}

export interface Order {
  id: string;
  customerId: string;
  restaurantId: string;
  restaurantName: string;
  riderId?: string;
  riderName?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  deliveryAddress: Address;
  specialInstructions?: string;
  createdAt: string;
  estimatedDelivery?: string;
}

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'picked_up'
  | 'on_the_way'
  | 'delivered'
  | 'cancelled';

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  orderId: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'order' | 'promo' | 'system';
  read: boolean;
  createdAt: string;
}

export interface PaymentMethod {
  id: string;
  type: 'mpesa' | 'airtel' | 'tigo' | 'halopesa' | 'visa' | 'mastercard';
  label: string;
  icon: string;
  details?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image?: string;
}

export interface RiderStats {
  totalDeliveries: number;
  todayDeliveries: number;
  totalEarnings: number;
  todayEarnings: number;
  rating: number;
  isOnline: boolean;
}

export interface AdminStats {
  totalUsers: number;
  totalRestaurants: number;
  totalRiders: number;
  totalOrders: number;
  totalRevenue: number;
  todayOrders: number;
  todayRevenue: number;
}
