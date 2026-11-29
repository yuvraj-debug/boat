import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '../common/ProductCard';
import { PRODUCTS } from '../../data/products';

export const BestsellersTabs = () => {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = [
    { label: 'All Bestsellers', value: 'All', slug: 'best-sellers' },
    { label: 'Smartwatches', value: 'Smart Watches', slug: 'smart-watches' },
    { label: 'Earbuds', value: 'True Wireless Earbuds', slug: 'true-wireless-earbuds' },
    { label: 'Neckbands', value: 'Wireless Neckbands', slug: 'wireless-earphones' },
    { label: 'Speakers', value: 'Wireless Speakers', slug: 'wireless-speakers' },
    { label: 'Chargers', value: 'Chargers & Adapters', slug: 'chargers-and-cables' },
    { label: 'Cables', value: 'USB Cables', slug: 'usb-cables' }
  ];

  const currentTabObj = tabs.find(t => t.value === activeTab) || tabs[0];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeTab === 'All') {
      return p.isBestseller || p.rating >= 4.7;
    }
    return p.category.toLowerCase() === activeTab.toLowerCase();
  }).slice(0, 8);

  return (
    <section className="py-12 bg-gray-50/50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              Explore Bestsellers
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Top-rated mobile accessories trusted by millions of customers across 20+ states
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pb-1">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-150 shrink-0 ${
                  activeTab === tab.value
                    ? 'bg-black text-white shadow-sm'
                    : 'bg-white text-gray-600 hover:text-black hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-8 text-center">
          <Link
            to={`/collections/${currentTabObj.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-black text-gray-900 hover:text-white font-bold text-xs rounded-xl border border-gray-300 hover:border-black transition-all shadow-2xs active:scale-95 uppercase tracking-wider"
          >
            <span>View All {currentTabObj.label}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
};
