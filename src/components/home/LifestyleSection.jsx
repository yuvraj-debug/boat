import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';

export const LifestyleSection = () => {
  return (
    <section className="py-14 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              Shop by Lifestyle
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Engineered for workouts, executive calls, party drops, and studio listening
            </p>
          </div>
        </div>

        {/* 4 Lifestyle Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_DATA.lifestyleCategories.map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className="group relative rounded-2xl overflow-hidden bg-gray-900 border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end aspect-[4/5]"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              {/* Tag Badge */}
              <div className="absolute top-3.5 left-3.5 z-10">
                <span className="bg-black/40 backdrop-blur-md text-white border border-white/20 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  {item.tag || item.title}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10 p-5 text-white">
                <h3 className="text-lg font-black tracking-tight group-hover:text-red-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-300 mt-0.5 line-clamp-2 leading-relaxed">
                  {item.subtitle}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-[#ed1c24] transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
