import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';

export const QuickCategories = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-6 sm:py-8 bg-white border-b border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">
            Shop by Categories
          </h2>
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              onClick={() => scroll('left')}
              className="p-1.5 rounded-full border border-gray-200 hover:border-black text-gray-600 hover:text-black transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-1.5 rounded-full border border-gray-200 hover:border-black text-gray-600 hover:text-black transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Categories Row with edge fades */}
        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex items-center gap-4 sm:gap-6 overflow-x-auto hide-scrollbar py-2"
          >
            {SITE_DATA.quickCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections/${cat.slug}`}
                className="flex flex-col items-center group shrink-0 w-20 sm:w-22 text-center transition-transform hover:-translate-y-1"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#f6f6f8] p-2.5 border border-transparent group-hover:border-[#ed1c24] group-hover:bg-red-50/40 transition-all duration-200 flex items-center justify-center shadow-2xs">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <span className="text-[11px] font-bold text-gray-800 group-hover:text-[#ed1c24] transition-colors mt-2 line-clamp-1">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
