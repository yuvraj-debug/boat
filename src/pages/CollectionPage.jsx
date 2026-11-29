import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Filter, 
  SlidersHorizontal, 
  ChevronDown, 
  X, 
  Star, 
  Sparkles, 
  ArrowUpDown,
  Check
} from 'lucide-react';
import { ProductCard } from '../components/common/ProductCard';
import { getProductsByCategory, PRODUCTS } from '../data/products';
import { SITE_DATA } from '../data/siteData';

export const CollectionPage = () => {
  const { slug } = useParams();
  const categorySlug = slug || 'best-sellers';

  // Filter States
  const [maxPrice, setMaxPrice] = useState(25000);
  const [minRating, setMinRating] = useState(0);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Category Info
  const catObj = SITE_DATA.quickCategories.find(c => c.slug === categorySlug);
  const categoryTitle = catObj ? catObj.name : categorySlug.replace(/-/g, ' ').toUpperCase();

  // Base Products for this category
  const rawProducts = useMemo(() => {
    return getProductsByCategory(categorySlug);
  }, [categorySlug]);

  // Available features across these products
  const availableFeatures = ['ANC', 'ASAP', 'BEAST', 'ENx', 'Calling', 'Dolby'];

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let result = rawProducts.filter(p => {
      // Price filter
      if (p.price > maxPrice) return false;
      // Rating filter
      if (minRating > 0 && p.rating < minRating) return false;
      // Feature filter
      if (selectedFeatures.length > 0) {
        const text = (p.title + ' ' + (p.features || []).join(' ')).toLowerCase();
        const hasAll = selectedFeatures.every(f => text.includes(f.toLowerCase()));
        if (!hasAll) return false;
      }
      return true;
    });

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'discount') {
      result.sort((a, b) => b.discount - a.discount);
    }

    return result;
  }, [rawProducts, maxPrice, minRating, selectedFeatures, sortBy]);

  const toggleFeature = (feature) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
    );
  };

  const clearAllFilters = () => {
    setMaxPrice(25000);
    setMinRating(0);
    setSelectedFeatures([]);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Category Hero Banner */}
      <div className="bg-gradient-to-r from-neutral-900 to-black text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 mb-2">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-red-400 font-bold">{categoryTitle}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight capitalize text-white">
              {categoryTitle}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
              Premium quality mobile accessories engineered for reliability and performance. Backed by Target Mobiles official warranty.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-neutral-800 text-white border border-neutral-700 text-xs font-bold px-3 py-1.5 rounded-xl">
              {filteredProducts.length} Products Found
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Controls Bar (Filter toggle & Sort) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsFilterDrawerOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-xl transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#ed1c24]" />
              <span>Filters</span>
              {(selectedFeatures.length > 0 || minRating > 0 || maxPrice < 25000) && (
                <span className="w-2 h-2 rounded-full bg-[#ed1c24]" />
              )}
            </button>

            {/* Active filter count / chips */}
            {(selectedFeatures.length > 0 || minRating > 0 || maxPrice < 25000) && (
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-[#ed1c24] hover:underline"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="text-xs text-gray-500 font-medium">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 pr-8 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#ed1c24] cursor-pointer"
              >
                <option value="featured">Featured / Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Discount</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Content with Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-6 bg-gray-50/70 p-6 rounded-3xl border border-gray-100 h-fit sticky top-28">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#ed1c24]" />
                <span>Filters</span>
              </h3>
              {(selectedFeatures.length > 0 || minRating > 0 || maxPrice < 25000) && (
                <button 
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-[#ed1c24] hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Price Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-gray-700 mb-2">
                <span>Max Price:</span>
                <span className="text-[#ed1c24]">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="499"
                max="25000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#ed1c24] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>₹499</span>
                <span>₹25,000</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="pt-4 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-900 mb-2.5">Customer Rating</h4>
              <div className="space-y-1.5">
                {[
                  { label: '4.5 & Above', value: 4.5 },
                  { label: '4.0 & Above', value: 4.0 },
                  { label: 'All Ratings', value: 0 }
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setMinRating(item.value)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                      minRating === item.value 
                        ? 'bg-black text-white font-bold' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {item.label}
                    </span>
                    {minRating === item.value && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Features Checkboxes */}
            <div className="pt-4 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-900 mb-2.5">Key Features</h4>
              <div className="space-y-2">
                {availableFeatures.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat);
                  return (
                    <label 
                      key={feat}
                      onClick={() => toggleFeature(feat)}
                      className="flex items-center gap-2.5 text-xs text-gray-700 font-medium cursor-pointer hover:text-black select-none"
                    >
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                        isChecked ? 'bg-[#ed1c24] border-[#ed1c24] text-white' : 'border-gray-300 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>{feat} Technology</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Other Categories Links */}
            <div className="pt-4 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-900 mb-2.5">Browse Other Gear</h4>
              <div className="space-y-1.5">
                {SITE_DATA.quickCategories.slice(0, 6).map((c) => (
                  <Link
                    key={c.slug}
                    to={`/collections/${c.slug}`}
                    className="block text-xs text-gray-600 hover:text-[#ed1c24] hover:underline"
                  >
                    • {c.name}
                  </Link>
                ))}
              </div>
            </div>

          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="bg-gray-50 rounded-3xl p-12 text-center border border-gray-100">
                <Sparkles className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-gray-900 mb-1">No products match your filters</h3>
                <p className="text-xs text-gray-500 mb-6 max-w-sm mx-auto">
                  Try broadening your price range or clearing feature filters to see more results.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-black hover:bg-neutral-800 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile Filter Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsFilterDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-white shadow-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <h3 className="font-extrabold text-base text-gray-900">Filters</h3>
                <button 
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Price Slider */}
              <div className="py-6 border-b border-gray-100">
                <div className="flex justify-between items-center text-xs font-bold text-gray-700 mb-2">
                  <span>Max Price:</span>
                  <span className="text-[#ed1c24]">₹{maxPrice.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="499"
                  max="25000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#ed1c24]"
                />
              </div>

              {/* Mobile Rating */}
              <div className="py-6 border-b border-gray-100 space-y-2">
                <h4 className="text-xs font-bold text-gray-900">Customer Rating</h4>
                {[
                  { label: '4.5 & Above', value: 4.5 },
                  { label: '4.0 & Above', value: 4.0 },
                  { label: 'All Ratings', value: 0 }
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setMinRating(item.value)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs ${
                      minRating === item.value ? 'bg-black text-white font-bold' : 'bg-gray-50 text-gray-700'
                    }`}
                  >
                    <span>{item.label}</span>
                    {minRating === item.value && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex gap-3">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl"
              >
                Reset
              </button>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="flex-1 py-3 bg-[#ed1c24] hover:bg-red-700 text-white text-xs font-bold rounded-xl"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
