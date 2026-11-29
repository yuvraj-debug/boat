import React from 'react';
import { ShieldCheck, RotateCcw, Truck, FileCheck, CheckCircle2 } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';

export const PressAndUSPs = () => {
  const iconMap = {
    ShieldCheck: ShieldCheck,
    RotateCcw: RotateCcw,
    Truck: Truck,
    FileCheck: FileCheck
  };

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* USPs Grid - Clean, understated luxury */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {SITE_DATA.usps.map((usp, idx) => {
            const Icon = iconMap[usp.icon] || ShieldCheck;
            return (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#f8f9fa] border border-gray-200/80 hover:border-gray-300 transition-all duration-200 flex flex-col items-start"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 text-[#ed1c24] flex items-center justify-center mb-3 shadow-2xs">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <h3 className="text-sm font-extrabold text-gray-900 mb-1">
                  {usp.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {usp.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Press Quotes Grid - Clean Editorial Dark Strip */}
        <div className="bg-[#121316] text-white rounded-3xl p-8 sm:p-10 border border-neutral-800">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#ed1c24] block mb-1">
              Press Recognition
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              What The Media Says About Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_DATA.pressQuotes.map((item, idx) => (
              <div 
                key={idx}
                className="bg-neutral-900/60 p-5 rounded-2xl border border-neutral-800 flex flex-col justify-between"
              >
                <p className="text-xs text-neutral-300 leading-relaxed font-normal">
                  "{item.quote}"
                </p>
                <div className="mt-5 pt-3 border-t border-neutral-800/80">
                  <span className="text-[11px] font-black tracking-wider text-white">
                    {item.logo}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Founders & Mission Statement */}
          <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="text-xs font-semibold text-neutral-200">
                "Anything is Possible. Delivering durable mobile technology and trusted retail partnerships across every corner of India."
              </p>
              <p className="text-[10px] text-neutral-500 mt-0.5">
                — Target Mobiles Management, Lamington Road HQ, Mumbai
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-neutral-400 shrink-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px] font-bold">5,000+ Verified Dealers Across 20+ States</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
