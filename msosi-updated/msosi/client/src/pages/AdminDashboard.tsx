import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  ChefHat,
  Bike,
  Package,
  DollarSign,
  TrendingUp,
  Shield,
  AlertTriangle,
  BarChart3,
  Activity,
  Search,
  Eye,
  Ban,
  Plus,
  Edit3,
  Trash2,
  X,
  Upload,
  Save,
  Image,
  UtensilsCrossed,
} from 'lucide-react';
import { formatPrice } from '../lib/utils';
import toast from 'react-hot-toast';

const tabs = ['Overview', 'Food Items', 'Restaurants', 'Users', 'Riders', 'Security'];

interface FoodFormData {
  id?: string;
  name: string;
  description: string;
  price: string;
  originalPrice: string;
  image: string;
  category: string;
  restaurantId: string;
  restaurantName: string;
  prepTime: string;
  discount: string;
  isAvailable: boolean;
}

interface RestaurantFormData {
  id?: string;
  name: string;
  description: string;
  image: string;
  logo: string;
  phone: string;
  address: string;
  deliveryTime: string;
  deliveryFee: string;
  minOrder: string;
  isOpen: boolean;
}

const emptyFood: FoodFormData = {
  name: '', description: '', price: '', originalPrice: '', image: '',
  category: 'Main Course', restaurantId: 'rest-1', restaurantName: 'Mama Ntilie',
  prepTime: '20-30 min', discount: '', isAvailable: true,
};

const emptyRestaurant: RestaurantFormData = {
  name: '', description: '', image: '', logo: '', phone: '',
  address: '', deliveryTime: '25-40 min', deliveryFee: '2000',
  minOrder: '5000', isOpen: true,
};

const foodCategories = [
  'Main Course', 'Appetizer', 'Pizza', 'Burger', 'Chicken', 'Rice',
  'Biryani', 'Seafood', 'Salad', 'Dessert', 'Drink', 'Fast Food',
  'Asian', 'BBQ', 'Sandwich', 'Soup',
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [showRestaurantModal, setShowRestaurantModal] = useState(false);
  const [editingFood, setEditingFood] = useState<FoodFormData>(emptyFood);
  const [editingRestaurant, setEditingRestaurant] = useState<RestaurantFormData>(emptyRestaurant);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for admin management
  const [foodItems, setFoodItems] = useState([
    { id: 'f1', name: 'Chicken Biryani', description: 'Aromatic basmati rice with tender chicken', price: 15000, originalPrice: 18000, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', category: 'Biryani', restaurantId: 'rest-1', restaurantName: 'Mama Ntilie', prepTime: '25-35 min', discount: 15, isAvailable: true },
    { id: 'f2', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella and basil', price: 22000, originalPrice: 0, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300', category: 'Pizza', restaurantId: 'rest-2', restaurantName: 'Pizza Palace', prepTime: '20-30 min', discount: 0, isAvailable: true },
    { id: 'f3', name: 'Grilled Tilapia', description: 'Fresh lake tilapia grilled with spices', price: 18000, originalPrice: 0, image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=300', category: 'Seafood', restaurantId: 'rest-3', restaurantName: 'Lake Fish House', prepTime: '30-40 min', discount: 0, isAvailable: true },
    { id: 'f4', name: 'Chips Mayai', description: 'Tanzanian omelette with crispy fries', price: 8000, originalPrice: 10000, image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=300', category: 'Fast Food', restaurantId: 'rest-1', restaurantName: 'Mama Ntilie', prepTime: '15-20 min', discount: 20, isAvailable: true },
    { id: 'f5', name: 'Nyama Choma', description: 'Grilled meat served with ugali and kachumbari', price: 25000, originalPrice: 0, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300', category: 'BBQ', restaurantId: 'rest-4', restaurantName: 'Nyama Zone', prepTime: '35-45 min', discount: 0, isAvailable: false },
    { id: 'f6', name: 'Chicken Burger', description: 'Juicy grilled chicken patty with fresh vegetables', price: 12000, originalPrice: 14000, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', category: 'Burger', restaurantId: 'rest-5', restaurantName: 'Burger Bae', prepTime: '15-25 min', discount: 14, isAvailable: true },
  ]);

  const [restaurants, setRestaurants] = useState([
    { id: 'rest-1', name: 'Mama Ntilie', description: 'Authentic Tanzanian cuisine', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300', logo: '', phone: '+255712345001', address: 'Kariakoo, Dar es Salaam', deliveryTime: '25-40 min', deliveryFee: 2000, minOrder: 5000, isOpen: true, rating: 4.8, totalOrders: 342 },
    { id: 'rest-2', name: 'Pizza Palace', description: 'Italian pizza made with love', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300', logo: '', phone: '+255712345002', address: 'Masaki, Dar es Salaam', deliveryTime: '20-35 min', deliveryFee: 3000, minOrder: 10000, isOpen: true, rating: 4.6, totalOrders: 218 },
    { id: 'rest-3', name: 'Lake Fish House', description: 'Fresh seafood from Lake Victoria', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300', logo: '', phone: '+255712345003', address: 'Oyster Bay, Dar es Salaam', deliveryTime: '30-45 min', deliveryFee: 2500, minOrder: 8000, isOpen: true, rating: 4.7, totalOrders: 156 },
    { id: 'rest-4', name: 'Nyama Zone', description: 'Best grilled meats in the city', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=300', logo: '', phone: '+255712345004', address: 'Sinza, Dar es Salaam', deliveryTime: '35-50 min', deliveryFee: 2000, minOrder: 10000, isOpen: false, rating: 4.5, totalOrders: 134 },
    { id: 'rest-5', name: 'Burger Bae', description: 'Gourmet burgers and shakes', image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=300', logo: '', phone: '+255712345005', address: 'Mikocheni, Dar es Salaam', deliveryTime: '15-30 min', deliveryFee: 1500, minOrder: 5000, isOpen: true, rating: 4.7, totalOrders: 189 },
  ]);

  const stats = [
    { label: 'Total Users', value: '12,458', change: '+234', icon: Users, color: 'text-blue-500 bg-blue-50' },
    { label: 'Restaurants', value: String(restaurants.length), change: '+8', icon: ChefHat, color: 'text-orange-500 bg-orange-50' },
    { label: 'Active Riders', value: '89', change: '+12', icon: Bike, color: 'text-green-500 bg-green-50' },
    { label: "Today's Orders", value: '342', change: '+28%', icon: Package, color: 'text-purple-500 bg-purple-50' },
    { label: "Today's Revenue", value: 'Tsh 8.2M', change: '+15%', icon: DollarSign, color: 'text-emerald-500 bg-emerald-50' },
    { label: 'Food Items', value: String(foodItems.length), change: '+5', icon: UtensilsCrossed, color: 'text-primary bg-primary/10' },
  ];

  const recentUsers = [
    { id: 1, name: 'Grace Makundi', email: 'grace@email.com', role: 'Customer', status: 'active', orders: 15 },
    { id: 2, name: 'James Kato', email: 'james@email.com', role: 'Customer', status: 'active', orders: 8 },
    { id: 3, name: 'Mama Ntilie', email: 'mama@ntilie.com', role: 'Restaurant', status: 'active', orders: 342 },
    { id: 4, name: 'John Rider', email: 'john@rider.com', role: 'Rider', status: 'active', orders: 1245 },
    { id: 5, name: 'Suspicious User', email: 'sus@email.com', role: 'Customer', status: 'flagged', orders: 2 },
  ];

  const securityAlerts = [
    { id: 1, type: 'warning', message: 'Multiple failed payment attempts from IP 192.168.1.45', time: '5 min ago' },
    { id: 2, type: 'info', message: 'New restaurant registration requires verification: "Tasty Bites"', time: '15 min ago' },
    { id: 3, type: 'danger', message: 'Unusual order pattern detected: 20 orders in 5 minutes from same account', time: '1 hour ago' },
    { id: 4, type: 'warning', message: 'Rider location mismatch detected for delivery #ORD-445', time: '2 hours ago' },
  ];

  const topRestaurants = [
    { name: 'Mama Ntilie', orders: 342, revenue: 4200000, rating: 4.8 },
    { name: 'Pizza Palace', orders: 218, revenue: 3800000, rating: 4.6 },
    { name: 'Burger Bae', orders: 189, revenue: 2900000, rating: 4.7 },
    { name: 'Wok & Roll', orders: 156, revenue: 2400000, rating: 4.5 },
  ];

  // ─── Food CRUD ───
  const handleSaveFood = () => {
    if (!editingFood.name || !editingFood.price) {
      toast.error('Name and price are required');
      return;
    }

    if (editingFood.id) {
      setFoodItems(items =>
        items.map(item =>
          item.id === editingFood.id
            ? {
                ...item,
                name: editingFood.name,
                description: editingFood.description,
                price: Number(editingFood.price),
                originalPrice: Number(editingFood.originalPrice) || 0,
                image: editingFood.image,
                category: editingFood.category,
                restaurantId: editingFood.restaurantId,
                restaurantName: editingFood.restaurantName,
                prepTime: editingFood.prepTime,
                discount: Number(editingFood.discount) || 0,
                isAvailable: editingFood.isAvailable,
              }
            : item
        )
      );
      toast.success('Food item updated!', {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
    } else {
      const newItem = {
        id: `f${Date.now()}`,
        name: editingFood.name,
        description: editingFood.description,
        price: Number(editingFood.price),
        originalPrice: Number(editingFood.originalPrice) || 0,
        image: editingFood.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300',
        category: editingFood.category,
        restaurantId: editingFood.restaurantId,
        restaurantName: editingFood.restaurantName,
        prepTime: editingFood.prepTime,
        discount: Number(editingFood.discount) || 0,
        isAvailable: editingFood.isAvailable,
      };
      setFoodItems(items => [newItem, ...items]);
      toast.success('Food item added!', {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
    }
    setShowFoodModal(false);
    setEditingFood(emptyFood);
  };

  const handleDeleteFood = (id: string) => {
    if (confirm('Are you sure you want to delete this food item?')) {
      setFoodItems(items => items.filter(item => item.id !== id));
      toast.success('Food item deleted', {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
    }
  };

  const handleEditFood = (item: typeof foodItems[0]) => {
    setEditingFood({
      id: item.id,
      name: item.name,
      description: item.description,
      price: String(item.price),
      originalPrice: String(item.originalPrice || ''),
      image: item.image,
      category: item.category,
      restaurantId: item.restaurantId,
      restaurantName: item.restaurantName,
      prepTime: item.prepTime,
      discount: String(item.discount || ''),
      isAvailable: item.isAvailable,
    });
    setShowFoodModal(true);
  };

  // ─── Restaurant CRUD ───
  const handleSaveRestaurant = () => {
    if (!editingRestaurant.name) {
      toast.error('Restaurant name is required');
      return;
    }

    if (editingRestaurant.id) {
      setRestaurants(items =>
        items.map(item =>
          item.id === editingRestaurant.id
            ? {
                ...item,
                name: editingRestaurant.name,
                description: editingRestaurant.description,
                image: editingRestaurant.image,
                logo: editingRestaurant.logo,
                phone: editingRestaurant.phone,
                address: editingRestaurant.address,
                deliveryTime: editingRestaurant.deliveryTime,
                deliveryFee: Number(editingRestaurant.deliveryFee),
                minOrder: Number(editingRestaurant.minOrder),
                isOpen: editingRestaurant.isOpen,
              }
            : item
        )
      );
      toast.success('Restaurant updated!', {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
    } else {
      const newRest = {
        id: `rest-${Date.now()}`,
        name: editingRestaurant.name,
        description: editingRestaurant.description,
        image: editingRestaurant.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300',
        logo: editingRestaurant.logo,
        phone: editingRestaurant.phone,
        address: editingRestaurant.address,
        deliveryTime: editingRestaurant.deliveryTime,
        deliveryFee: Number(editingRestaurant.deliveryFee),
        minOrder: Number(editingRestaurant.minOrder),
        isOpen: editingRestaurant.isOpen,
        rating: 0,
        totalOrders: 0,
      };
      setRestaurants(items => [newRest, ...items]);
      toast.success('Restaurant added!', {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
    }
    setShowRestaurantModal(false);
    setEditingRestaurant(emptyRestaurant);
  };

  const handleDeleteRestaurant = (id: string) => {
    if (confirm('Are you sure? This will also remove all menu items.')) {
      setRestaurants(items => items.filter(item => item.id !== id));
      setFoodItems(items => items.filter(item => item.restaurantId !== id));
      toast.success('Restaurant deleted', {
        style: { borderRadius: '12px', background: '#1E1E1E', color: '#fff' },
      });
    }
  };

  const handleEditRestaurant = (item: typeof restaurants[0]) => {
    setEditingRestaurant({
      id: item.id,
      name: item.name,
      description: item.description,
      image: item.image,
      logo: item.logo,
      phone: item.phone,
      address: item.address,
      deliveryTime: item.deliveryTime,
      deliveryFee: String(item.deliveryFee),
      minOrder: String(item.minOrder),
      isOpen: item.isOpen,
    });
    setShowRestaurantModal(true);
  };

  const filteredFoods = foodItems.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.restaurantName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRestaurants = restaurants.filter(r =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-muted text-sm">Msosi Platform Management</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-success/10 text-success px-3 py-1.5 rounded-xl text-sm font-medium">
            <Activity size={14} />
            System Online
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setSearchQuery(''); }}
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

      {/* ─── OVERVIEW TAB ─── */}
      {activeTab === 'Overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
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

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl shadow-card p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <BarChart3 size={18} />
                Revenue This Week
              </h3>
              <div className="space-y-3">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                  const values = [65, 78, 55, 92, 85, 100, 72];
                  return (
                    <div key={day} className="flex items-center gap-3">
                      <span className="text-xs text-muted w-8">{day}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${values[i]}%` }}
                          transition={{ delay: i * 0.1 }}
                          className="gradient-primary h-full rounded-full"
                        />
                      </div>
                      <span className="text-xs font-medium w-20 text-right">
                        {formatPrice(values[i] * 82000)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-card p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <ChefHat size={18} />
                Top Restaurants
              </h3>
              <div className="space-y-3">
                {topRestaurants.map((rest, i) => (
                  <div key={rest.name} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                    <span className="text-xs font-bold text-primary w-5">#{i + 1}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{rest.name}</p>
                      <p className="text-xs text-muted">{rest.orders} orders</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{formatPrice(rest.revenue)}</p>
                      <p className="text-xs text-muted">Rating: {rest.rating}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── FOOD ITEMS TAB ─── */}
      {activeTab === 'Food Items' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center bg-white rounded-xl px-3 shadow-card flex-1 max-w-sm">
              <Search size={16} className="text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food items..."
                className="px-2 py-3 bg-transparent text-sm outline-none w-full"
              />
            </div>
            <button
              onClick={() => { setEditingFood(emptyFood); setShowFoodModal(true); }}
              className="flex items-center gap-2 gradient-primary text-white px-4 py-2.5 rounded-xl text-sm font-medium ml-3"
            >
              <Plus size={16} />
              Add Food Item
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFoods.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-card overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-40 object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300'; }}
                  />
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button
                      onClick={() => handleEditFood(item)}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors"
                    >
                      <Edit3 size={14} className="text-primary" />
                    </button>
                    <button
                      onClick={() => handleDeleteFood(item.id)}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors"
                    >
                      <Trash2 size={14} className="text-red-500" />
                    </button>
                  </div>
                  {item.discount > 0 && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                      -{item.discount}%
                    </div>
                  )}
                  {!item.isAvailable && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-medium">
                        Unavailable
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-sm">{item.name}</h3>
                    <span className="text-xs bg-gray-100 text-muted px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-muted mb-2 line-clamp-1">{item.description}</p>
                  <p className="text-xs text-muted mb-2">{item.restaurantName}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-primary text-sm">{formatPrice(item.price)}</span>
                      {item.originalPrice > 0 && (
                        <span className="text-xs text-muted line-through ml-1">
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-muted">{item.prepTime}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredFoods.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl shadow-card">
              <UtensilsCrossed size={48} className="mx-auto text-muted mb-3" />
              <p className="text-muted">No food items found</p>
              <button
                onClick={() => { setEditingFood(emptyFood); setShowFoodModal(true); }}
                className="mt-3 text-primary font-medium text-sm hover:underline"
              >
                Add your first food item
              </button>
            </div>
          )}
        </div>
      )}

      {/* ─── RESTAURANTS TAB ─── */}
      {activeTab === 'Restaurants' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center bg-white rounded-xl px-3 shadow-card flex-1 max-w-sm">
              <Search size={16} className="text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search restaurants..."
                className="px-2 py-3 bg-transparent text-sm outline-none w-full"
              />
            </div>
            <button
              onClick={() => { setEditingRestaurant(emptyRestaurant); setShowRestaurantModal(true); }}
              className="flex items-center gap-2 gradient-primary text-white px-4 py-2.5 rounded-xl text-sm font-medium ml-3"
            >
              <Plus size={16} />
              Add Restaurant
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRestaurants.map((rest, index) => (
              <motion.div
                key={rest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-card overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={rest.image}
                    alt={rest.name}
                    className="w-full h-36 object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300'; }}
                  />
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button
                      onClick={() => handleEditRestaurant(rest)}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors"
                    >
                      <Edit3 size={14} className="text-primary" />
                    </button>
                    <button
                      onClick={() => handleDeleteRestaurant(rest.id)}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors"
                    >
                      <Trash2 size={14} className="text-red-500" />
                    </button>
                  </div>
                  <div className={`absolute top-2 left-2 px-2 py-1 rounded-lg text-xs font-medium ${
                    rest.isOpen ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                  }`}>
                    {rest.isOpen ? 'Open' : 'Closed'}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">{rest.name}</h3>
                  <p className="text-xs text-muted mb-2 line-clamp-1">{rest.description}</p>
                  <p className="text-xs text-muted mb-3">{rest.address}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted">{rest.deliveryTime}</span>
                    <span className="font-medium">{rest.totalOrders} orders</span>
                    <span className="text-amber-500 font-medium">
                      {rest.rating > 0 ? `${rest.rating} rating` : 'New'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ─── USERS / RIDERS TAB ─── */}
      {(activeTab === 'Users' || activeTab === 'Riders') && (
        <div className="bg-white rounded-2xl shadow-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">
              {activeTab === 'Users' ? 'All Users' : 'All Riders'}
            </h3>
            <div className="flex items-center bg-gray-100 rounded-xl px-3">
              <Search size={16} className="text-muted" />
              <input
                type="text"
                placeholder={`Search ${activeTab.toLowerCase()}...`}
                className="px-2 py-2 bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-muted font-medium">Name</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Email</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Role</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Status</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Activity</th>
                  <th className="text-left py-3 px-2 text-muted font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers
                  .filter((u) =>
                    activeTab === 'Users' ? true : u.role === 'Rider'
                  )
                  .map((user) => (
                    <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-2 font-medium">{user.name}</td>
                      <td className="py-3 px-2 text-muted">{user.email}</td>
                      <td className="py-3 px-2">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                          user.role === 'Customer' ? 'bg-blue-100 text-blue-700'
                            : user.role === 'Restaurant' ? 'bg-orange-100 text-orange-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                          user.status === 'active' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-muted">{user.orders} orders</td>
                      <td className="py-3 px-2">
                        <div className="flex gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-muted">
                            <Eye size={14} />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-red-50 text-danger">
                            <Ban size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── SECURITY TAB ─── */}
      {activeTab === 'Security' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-card p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Shield size={18} />
              Security Alerts
            </h3>
            <div className="space-y-3">
              {securityAlerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-start gap-3 p-4 rounded-xl border ${
                    alert.type === 'danger'
                      ? 'border-red-200 bg-red-50'
                      : alert.type === 'warning'
                      ? 'border-amber-200 bg-amber-50'
                      : 'border-blue-200 bg-blue-50'
                  }`}
                >
                  <AlertTriangle
                    size={18}
                    className={`mt-0.5 shrink-0 ${
                      alert.type === 'danger'
                        ? 'text-danger'
                        : alert.type === 'warning'
                        ? 'text-amber-600'
                        : 'text-blue-600'
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-muted mt-1">{alert.time}</p>
                  </div>
                  <button className="text-xs font-medium text-primary hover:underline shrink-0">
                    Investigate
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Shield size={18} />
              Fraud Prevention
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-xl text-center">
                <p className="text-2xl font-bold text-success">98.5%</p>
                <p className="text-xs text-muted mt-1">Legitimate Transactions</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl text-center">
                <p className="text-2xl font-bold text-warning">12</p>
                <p className="text-xs text-muted mt-1">Flagged This Week</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl text-center">
                <p className="text-2xl font-bold text-danger">3</p>
                <p className="text-xs text-muted mt-1">Blocked Accounts</p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {[
                { label: 'Auto-block after 5 failed payments', enabled: true },
                { label: 'Require OTP for orders above Tsh 100,000', enabled: true },
                { label: 'Flag rapid successive orders', enabled: true },
                { label: 'Monitor unusual delivery patterns', enabled: true },
              ].map((setting) => (
                <div
                  key={setting.label}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50"
                >
                  <span className="text-sm">{setting.label}</span>
                  <div
                    className={`w-10 h-6 rounded-full p-0.5 cursor-pointer transition-colors ${
                      setting.enabled ? 'bg-success' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        setting.enabled ? 'translate-x-4' : ''
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── FOOD ITEM MODAL ─── */}
      <AnimatePresence>
        {showFoodModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowFoodModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b">
                <h2 className="font-bold text-lg">
                  {editingFood.id ? 'Edit Food Item' : 'Add New Food Item'}
                </h2>
                <button onClick={() => setShowFoodModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 space-y-4">
                {/* Image Preview */}
                <div className="relative">
                  <label className="text-sm font-medium text-secondary block mb-1.5">
                    Food Photo
                  </label>
                  {editingFood.image ? (
                    <div className="relative rounded-xl overflow-hidden h-40">
                      <img
                        src={editingFood.image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300'; }}
                      />
                      <button
                        onClick={() => setEditingFood(f => ({ ...f, image: '' }))}
                        className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-lg"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-200 rounded-xl h-40 flex flex-col items-center justify-center gap-2 text-muted">
                      <Image size={32} />
                      <span className="text-sm">Paste image URL below</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <Upload size={14} className="text-muted shrink-0" />
                    <input
                      type="text"
                      value={editingFood.image}
                      onChange={(e) => setEditingFood(f => ({ ...f, image: e.target.value }))}
                      placeholder="Image URL (e.g. https://images.unsplash.com/...)"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Name *</label>
                    <input
                      type="text"
                      value={editingFood.name}
                      onChange={(e) => setEditingFood(f => ({ ...f, name: e.target.value }))}
                      placeholder="e.g. Chicken Biryani"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Category</label>
                    <select
                      value={editingFood.category}
                      onChange={(e) => setEditingFood(f => ({ ...f, category: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white"
                    >
                      {foodCategories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-secondary block mb-1.5">Description</label>
                  <textarea
                    value={editingFood.description}
                    onChange={(e) => setEditingFood(f => ({ ...f, description: e.target.value }))}
                    placeholder="Describe this food item..."
                    rows={2}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Price (Tsh) *</label>
                    <input
                      type="number"
                      value={editingFood.price}
                      onChange={(e) => setEditingFood(f => ({ ...f, price: e.target.value }))}
                      placeholder="15000"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Original Price</label>
                    <input
                      type="number"
                      value={editingFood.originalPrice}
                      onChange={(e) => setEditingFood(f => ({ ...f, originalPrice: e.target.value }))}
                      placeholder="18000"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Discount %</label>
                    <input
                      type="number"
                      value={editingFood.discount}
                      onChange={(e) => setEditingFood(f => ({ ...f, discount: e.target.value }))}
                      placeholder="15"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Restaurant</label>
                    <select
                      value={editingFood.restaurantId}
                      onChange={(e) => {
                        const r = restaurants.find(r => r.id === e.target.value);
                        setEditingFood(f => ({
                          ...f,
                          restaurantId: e.target.value,
                          restaurantName: r?.name || '',
                        }));
                      }}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white"
                    >
                      {restaurants.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Prep Time</label>
                    <input
                      type="text"
                      value={editingFood.prepTime}
                      onChange={(e) => setEditingFood(f => ({ ...f, prepTime: e.target.value }))}
                      placeholder="20-30 min"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <label className="text-sm font-medium text-secondary">Available</label>
                  <button
                    type="button"
                    onClick={() => setEditingFood(f => ({ ...f, isAvailable: !f.isAvailable }))}
                    className={`w-10 h-6 rounded-full p-0.5 transition-colors ${
                      editingFood.isAvailable ? 'bg-success' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                      editingFood.isAvailable ? 'translate-x-4' : ''
                    }`} />
                  </button>
                </div>
              </div>

              <div className="flex gap-3 p-5 border-t">
                <button
                  onClick={() => setShowFoodModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveFood}
                  className="flex-1 flex items-center justify-center gap-2 gradient-primary text-white py-2.5 rounded-xl text-sm font-semibold"
                >
                  <Save size={16} />
                  {editingFood.id ? 'Update' : 'Add Item'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── RESTAURANT MODAL ─── */}
      <AnimatePresence>
        {showRestaurantModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowRestaurantModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b">
                <h2 className="font-bold text-lg">
                  {editingRestaurant.id ? 'Edit Restaurant' : 'Add New Restaurant'}
                </h2>
                <button onClick={() => setShowRestaurantModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="relative">
                  <label className="text-sm font-medium text-secondary block mb-1.5">
                    Cover Photo
                  </label>
                  {editingRestaurant.image ? (
                    <div className="relative rounded-xl overflow-hidden h-36">
                      <img
                        src={editingRestaurant.image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300'; }}
                      />
                      <button
                        onClick={() => setEditingRestaurant(r => ({ ...r, image: '' }))}
                        className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-lg"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-200 rounded-xl h-36 flex flex-col items-center justify-center gap-2 text-muted">
                      <Image size={32} />
                      <span className="text-sm">Paste image URL below</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <Upload size={14} className="text-muted shrink-0" />
                    <input
                      type="text"
                      value={editingRestaurant.image}
                      onChange={(e) => setEditingRestaurant(r => ({ ...r, image: e.target.value }))}
                      placeholder="Cover image URL"
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-secondary block mb-1.5">Restaurant Name *</label>
                  <input
                    type="text"
                    value={editingRestaurant.name}
                    onChange={(e) => setEditingRestaurant(r => ({ ...r, name: e.target.value }))}
                    placeholder="e.g. Mama Ntilie"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-secondary block mb-1.5">Description</label>
                  <textarea
                    value={editingRestaurant.description}
                    onChange={(e) => setEditingRestaurant(r => ({ ...r, description: e.target.value }))}
                    placeholder="Describe the restaurant..."
                    rows={2}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Phone</label>
                    <input
                      type="tel"
                      value={editingRestaurant.phone}
                      onChange={(e) => setEditingRestaurant(r => ({ ...r, phone: e.target.value }))}
                      placeholder="+255 7XX XXX XXX"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Delivery Time</label>
                    <input
                      type="text"
                      value={editingRestaurant.deliveryTime}
                      onChange={(e) => setEditingRestaurant(r => ({ ...r, deliveryTime: e.target.value }))}
                      placeholder="25-40 min"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-secondary block mb-1.5">Address</label>
                  <input
                    type="text"
                    value={editingRestaurant.address}
                    onChange={(e) => setEditingRestaurant(r => ({ ...r, address: e.target.value }))}
                    placeholder="Kariakoo, Dar es Salaam"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Delivery Fee (Tsh)</label>
                    <input
                      type="number"
                      value={editingRestaurant.deliveryFee}
                      onChange={(e) => setEditingRestaurant(r => ({ ...r, deliveryFee: e.target.value }))}
                      placeholder="2000"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-secondary block mb-1.5">Min Order (Tsh)</label>
                    <input
                      type="number"
                      value={editingRestaurant.minOrder}
                      onChange={(e) => setEditingRestaurant(r => ({ ...r, minOrder: e.target.value }))}
                      placeholder="5000"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-secondary block mb-1.5">Logo URL (optional)</label>
                  <input
                    type="text"
                    value={editingRestaurant.logo}
                    onChange={(e) => setEditingRestaurant(r => ({ ...r, logo: e.target.value }))}
                    placeholder="Logo image URL"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <label className="text-sm font-medium text-secondary">Open for Orders</label>
                  <button
                    type="button"
                    onClick={() => setEditingRestaurant(r => ({ ...r, isOpen: !r.isOpen }))}
                    className={`w-10 h-6 rounded-full p-0.5 transition-colors ${
                      editingRestaurant.isOpen ? 'bg-success' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                      editingRestaurant.isOpen ? 'translate-x-4' : ''
                    }`} />
                  </button>
                </div>
              </div>

              <div className="flex gap-3 p-5 border-t">
                <button
                  onClick={() => setShowRestaurantModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveRestaurant}
                  className="flex-1 flex items-center justify-center gap-2 gradient-primary text-white py-2.5 rounded-xl text-sm font-semibold"
                >
                  <Save size={16} />
                  {editingRestaurant.id ? 'Update' : 'Add Restaurant'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
