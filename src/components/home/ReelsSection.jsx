import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, ShoppingBag, Eye, Heart } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';

export const ReelsSection = () => {
  const [playingId, setPlayingId] = useState(null);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = (id) => {
    setPlayingId(prev => (prev === id ? null : id));
  };

  return (
    <section className="py-14 bg-gray-50/70 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#ed1c24] mb-1">
              <span>#AnythingIsPossible</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              Target Community & Unboxings
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 max-w-sm">
            Watch real unboxings, bass drop tests, and durability reviews from the community.
          </p>
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_DATA.reels.map((reel) => {
            const isPlaying = playingId === reel.id;

            return (
              <div 
                key={reel.id}
                className="group relative rounded-3xl overflow-hidden bg-black shadow-lg border border-gray-200 aspect-[9/16] flex flex-col justify-between"
              >
                {/* Media Element: Video if playing, Thumbnail otherwise */}
                {isPlaying ? (
                  <video
                    src={reel.videoUrl}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80 pointer-events-none" />

                {/* Top Controls: Views & Audio Toggle */}
                <div className="relative z-10 p-4 flex items-center justify-between">
                  <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Eye className="w-3 h-3 text-red-400" />
                    {reel.views}
                  </span>

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/90 transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Center Play Button Overlay */}
                <button
                  onClick={() => togglePlay(reel.id)}
                  className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-white/30 backdrop-blur-md border border-white/40 text-white flex items-center justify-center hover:scale-110 hover:bg-[#ed1c24] transition-all z-10"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-white" />
                  ) : (
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  )}
                </button>

                {/* Bottom Shoppable Card & Creator Info */}
                <div className="relative z-10 p-4 space-y-3">
                  <div>
                    <span className="text-xs font-bold text-red-400">{reel.author}</span>
                    <p className="text-xs text-white font-medium line-clamp-2 mt-0.5">
                      {reel.title}
                    </p>
                  </div>

                  {/* Floating Shoppable Product Tag */}
                  <div className="bg-white/95 backdrop-blur-md p-2.5 rounded-2xl flex items-center justify-between gap-2 shadow-xl">
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold text-gray-900 truncate">
                        {reel.productName}
                      </p>
                      <p className="text-xs font-black text-[#ed1c24]">
                        {reel.productPrice}
                      </p>
                    </div>

                    <Link
                      to={reel.productLink}
                      className="px-3 py-1.5 bg-[#ed1c24] hover:bg-red-700 text-white font-bold text-[11px] rounded-xl flex items-center gap-1 shrink-0 transition-colors shadow-sm"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Shop</span>
                    </Link>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
