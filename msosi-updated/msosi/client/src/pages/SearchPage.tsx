import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import FoodCard from '../components/home/FoodCard';
import { foods, categories } from '../lib/mockData';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get('category') || 'All'
  );
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  const allCategories = ['All', ...categories.map((c) => c.name)];

  const filteredFoods = foods.filter((food) => {
    const matchesQuery =
      !query ||
      food.name.toLowerCase().includes(query.toLowerCase()) ||
      food.restaurantName.toLowerCase().includes(query.toLowerCase()) ||
      food.category.toLowerCase().includes(query.toLowerCase()) ||
      food.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));

    const matchesCategory =
      activeCategory === 'All' || food.category === activeCategory;

    return matchesQuery && matchesCategory;
  });

  const sortedFoods = [...filteredFoods].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return b.reviewCount - a.reviewCount;
    }
  });

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setActiveCategory(cat);
    const q = searchParams.get('q');
    if (q) setQuery(q);
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
      {/* Search Bar */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 flex items-center bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden">
          <Search size={20} className="ml-4 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchParams(e.target.value ? { q: e.target.value } : {});
            }}
            placeholder="Search food, restaurants, ingredients..."
            className="flex-1 px-3 py-3.5 text-sm bg-transparent outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                setSearchParams({});
              }}
              className="p-2 mr-2 text-muted"
            >
              <X size={18} />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`p-3 rounded-2xl border transition-all ${
            showFilters
              ? 'bg-primary text-white border-primary'
              : 'bg-white border-gray-100 text-muted shadow-card'
          }`}
        >
          <SlidersHorizontal size={20} />
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white rounded-2xl shadow-card p-4 mb-6"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm">Sort By</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'popular', label: 'Most Popular' },
              { value: 'rating', label: 'Highest Rated' },
              { value: 'price-low', label: 'Price: Low to High' },
              { value: 'price-high', label: 'Price: High to Low' },
            ].map((sort) => (
              <button
                key={sort.value}
                onClick={() => setSortBy(sort.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  sortBy === sort.value
                    ? 'gradient-primary text-white'
                    : 'bg-gray-100 text-muted hover:bg-gray-200'
                }`}
              >
                {sort.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-4">
        {allCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'gradient-primary text-white'
                : 'bg-white text-muted hover:bg-gray-50 border border-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      <p className="text-sm text-muted mb-4">
        {sortedFoods.length} result{sortedFoods.length !== 1 ? 's' : ''} found
        {query && ` for "${query}"`}
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sortedFoods.map((food, index) => (
          <FoodCard key={food.id} food={food} index={index} />
        ))}
      </div>

      {sortedFoods.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-muted" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No Results Found</h3>
          <p className="text-muted text-sm">
            Try a different search term or category
          </p>
        </div>
      )}
    </div>
  );
}
