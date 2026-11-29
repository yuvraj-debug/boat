import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Radio, Headphones, Zap, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useShop } from '../../context/ShopContext';

export const NirvanaShowcase = () => {
  const { addToCart } = useShop();

  const nirvanaProducts = PRODUCTS.filter(p => 
    p.category === 'True Wireless Earbuds' || 
    p.category === 'Smart Watches'
  ).slice(0, 4);

  return (
    <section className="py-16 bg-[#0c0d10] text-white border-b border-neutral-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-[#ed1c24] mb-2.5">
              <Radio className="w-3 h-3 text-[#ed1c24]" />
              <span>Target Signature Flagship Line</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              Target Nitro Signature Series
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-xl mt-1.5 leading-relaxed">
              Engineered with precision acoustic drivers, crystal-clear quad mic ENC noise cancellation, and rugged build quality backed by Target's nationwide warranty.
            </p>
          </div>

          <Link
            to="/collections/true-wireless-earbuds"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ed1c24] hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-all shadow-md active:scale-95 shrink-0 uppercase tracking-wider"
          >
            <span>Explore Nitro Series</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Feature Highlights Pills (Monochrome & single accent, no rainbow) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          <div className="p-3.5 bg-neutral-900/90 rounded-2xl border border-neutral-800 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Spatial Audio</p>
              <p className="text-[10px] text-neutral-400">3D Head Tracking</p>
            </div>
          </div>

          <div className="p-3.5 bg-neutral-900/90 rounded-2xl border border-neutral-800 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Active Noise Cancel</p>
              <p className="text-[10px] text-neutral-400">Up to 50dB Hybrid ANC</p>
            </div>
          </div>

          <div className="p-3.5 bg-neutral-900/90 rounded-2xl border border-neutral-800 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">120H Playtime</p>
              <p className="text-[10px] text-neutral-400">ASAP Fast Charging</p>
            </div>
          </div>

          <div className="p-3.5 bg-neutral-900/90 rounded-2xl border border-neutral-800 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Hi-Res Audio</p>
              <p className="text-[10px] text-neutral-400">LDAC 24-bit/96kHz</p>
            </div>
          </div>
        </div>

        {/* Flagship Product Cards with Dark Theme Harmonization */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {nirvanaProducts.map((p) => (
            <div 
              key={p.id}
              className="group relative flex flex-col bg-[#14161b] rounded-2xl border border-neutral-800 hover:border-neutral-700 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-2.5 left-2.5 z-10">
                <span className="bg-[#ed1c24] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wide">
                  Flagship
                </span>
              </div>

              <Link to={`/products/${p.handle}`} className="block relative pt-[100%] bg-[#1a1d24] overflow-hidden">
                <img
                  src={p.featuredImage}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-col flex-1 p-3.5">
                <div className="flex items-center gap-1.5 mb-1 text-xs">
                  <span className="text-amber-400 font-bold text-[11px]">★ {p.rating}</span>
                  <span className="text-[10px] text-neutral-500">({p.reviewsCount.toLocaleString()})</span>
                </div>

                <Link to={`/products/${p.handle}`} className="block mb-2 group/title">
                  <h3 className="font-bold text-xs sm:text-sm text-white line-clamp-1 group-hover/title:text-[#ed1c24] transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-[11px] text-neutral-400 line-clamp-1 mt-0.5">
                    {p.subtitle}
                  </p>
                </Link>

                <div className="mt-auto pt-2.5 border-t border-neutral-800 flex items-center justify-between">
                  <div>
                    <span className="text-sm sm:text-base font-black text-white block">
                      ₹{p.price.toLocaleString('en-IN')}
                    </span>
                    {p.comparePrice > p.price && (
                      <span className="text-[10px] text-neutral-500 line-through">
                        ₹{p.comparePrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(p)}
                    className="px-3 py-1.5 bg-white hover:bg-[#ed1c24] text-black hover:text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors active:scale-95"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
