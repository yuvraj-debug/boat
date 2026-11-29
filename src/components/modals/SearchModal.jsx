import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Star, ArrowRight, ShoppingBag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';

export const SearchModal = () => {
  const navigate = useNavigate();
  const { isSearchOpen, setIsSearchOpen, addToCart } = useShop();
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const inputRef = useRef(null);

  const popularSearches = [
    "Smart Watch",
    "TS-301 Earbuds",
    "M-202 Neckband",
    "Fast Charger",
    "SB-70 Speaker",
    "Car Stand",
    "Type-C Cable",
    "Smart Battery"
  ];

  // Auto-focus input when opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  // Keyboard shortcut listener (Esc to close, Cmd/Ctrl+K to open)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  // Filter products based on query and category
  const results = PRODUCTS.filter((p) => {
    const matchQuery = !query.trim() || 
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.productType.toLowerCase().includes(query.toLowerCase());
    
    const matchCat = selectedCat === 'All' || p.category.toLowerCase().includes(selectedCat.toLowerCase());

    return matchQuery && matchCat;
  }).slice(0, 16);

  const handleSelectProduct = (handle) => {
    setIsSearchOpen(false);
    navigate(`/products/${handle}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative min-h-screen px-4 py-8 md:py-16 flex items-start justify-center">
        <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-scaleIn">
          
          {/* Search Header */}
          <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center gap-3">
            <Search className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product, feature or category..."
              className="w-full text-base sm:text-lg font-medium text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="p-1 rounded-full text-gray-400 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="text-xs font-bold text-gray-500 hover:text-black px-2.5 py-1.5 rounded-lg bg-gray-100"
            >
              ESC
            </button>
          </div>

          {/* Popular Searches & Category Filter Tabs */}
          <div className="px-4 sm:px-6 py-3 bg-gray-50 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            {/* Quick Popular Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-semibold text-gray-400">Popular:</span>
              {popularSearches.slice(0, 5).map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="bg-white border border-gray-200 px-2.5 py-1 rounded-full text-gray-700 hover:border-red-400 hover:text-[#ed1c24] font-medium transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Category Select Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar w-full sm:w-auto">
              {['All', 'Earbuds', 'Smartwatches', 'Neckbands', 'Speakers'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors shrink-0 ${
                    selectedCat === cat ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search Results Grid */}
          <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
            {results.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm font-bold text-gray-700">No results found for "{query}"</p>
                <p className="text-xs text-gray-400 mt-1">Try searching for "Earbuds", "Smartwatch", or "Rockerz"</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelectProduct(product.handle)}
                    className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 hover:border-gray-300 hover:bg-gray-50/70 transition-all cursor-pointer group"
                  >
                    <div className="w-16 h-16 rounded-xl bg-white border border-gray-100 p-1 shrink-0 flex items-center justify-center">
                      <img src={product.featuredImage} alt={product.title} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          {product.category}
                        </span>
                        <div className="flex items-center gap-0.5 text-[10px] text-amber-600 font-bold">
                          <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                          <span>{product.rating}</span>
                        </div>
                      </div>
                      <h4 className="text-xs font-bold text-gray-900 group-hover:text-[#ed1c24] transition-colors truncate">
                        {product.title}
                      </h4>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-xs font-black text-black">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        {product.comparePrice > product.price && (
                          <span className="text-[10px] text-gray-400 line-through">
                            ₹{product.comparePrice.toLocaleString('en-IN')}
                          </span>
                        )}
                        <span className="text-[10px] font-bold text-emerald-600">
                          {product.discount}% off
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="p-2 rounded-xl bg-gray-100 hover:bg-[#ed1c24] hover:text-white text-gray-700 transition-colors shrink-0"
                      title="Add to Cart"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-3 bg-gray-50 border-t border-gray-100 text-center text-xs text-gray-500">
            Showing top {results.length} results • Press <kbd className="bg-white border px-1 rounded text-[10px]">ESC</kbd> to exit
          </div>

        </div>
      </div>
    </div>
  );
};
