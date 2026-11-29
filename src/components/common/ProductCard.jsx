import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Check, ShoppingBag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const ProductCard = React.memo(({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnim, setAddedAnim] = useState(false);

  if (!product) return null;

  const inWish = isInWishlist(product.id);
  const currentVariant = product.variants && product.variants[selectedVariantIndex] 
    ? product.variants[selectedVariantIndex] 
    : { price: product.price, comparePrice: product.comparePrice, image: product.featuredImage };

  let displayImage = currentVariant.image || product.featuredImage;
  if (isHovered && product.images && product.images.length > 1 && selectedVariantIndex === 0) {
    displayImage = product.images[1];
  }

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, currentVariant, 1);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1200);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div 
      className="group relative flex flex-col bg-white rounded-2xl border border-gray-200/70 hover:border-gray-300 hover:shadow-lg transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
        {product.isBestseller ? (
          <span className="bg-amber-400 text-black text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wide shadow-2xs">
            Bestseller
          </span>
        ) : product.isNewLaunch ? (
          <span className="bg-[#ed1c24] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wide shadow-2xs">
            New Launch
          </span>
        ) : product.discount >= 55 ? (
          <span className="bg-neutral-900 text-white text-[10px] font-bold px-2 py-0.5 rounded">
            {product.discount}% OFF
          </span>
        ) : null}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={handleWishlist}
        aria-label="Wishlist"
        className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#ed1c24] hover:scale-110 transition-all duration-200"
      >
        <Heart className={`w-3.5 h-3.5 transition-colors ${inWish ? 'fill-[#ed1c24] text-[#ed1c24]' : ''}`} />
      </button>

      {/* Product Image Link */}
      <Link to={`/products/${product.handle}`} className="block relative pt-[100%] bg-[#f7f7f8] overflow-hidden">
        <img
          src={displayImage}
          alt={product.title}
          loading="lazy"
          decoding="async"
          width="300"
          height="300"
          className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
        {/* Playback or Tech Pill */}
        {product.playbackTime && (
          <div className="absolute bottom-2 left-2.5 bg-black/75 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded flex items-center gap-1">
            <span>{product.playbackTime}</span>
          </div>
        )}
      </Link>

      {/* Content Section */}
      <div className="flex flex-col flex-1 p-3.5">
        
        {/* Color Swatches */}
        {product.variants && product.variants.length > 1 ? (
          <div className="flex items-center gap-1.5 mb-2 h-4">
            {product.variants.slice(0, 5).map((v, idx) => (
              <button
                key={v.id || idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedVariantIndex(idx);
                }}
                title={v.name}
                className={`w-3 h-3 rounded-full border transition-all duration-150 ${
                  selectedVariantIndex === idx ? 'ring-2 ring-black scale-110' : 'opacity-70 hover:opacity-100 border-gray-300'
                }`}
                style={{
                  backgroundColor: v.name.toLowerCase().includes('black') ? '#141414' :
                                   v.name.toLowerCase().includes('white') ? '#f3f4f6' :
                                   v.name.toLowerCase().includes('blue') ? '#1d4ed8' :
                                   v.name.toLowerCase().includes('red') ? '#dc2626' :
                                   v.name.toLowerCase().includes('green') ? '#16a34a' :
                                   v.name.toLowerCase().includes('gold') ? '#d97706' :
                                   v.name.toLowerCase().includes('pink') ? '#ec4899' :
                                   '#6b7280'
                }}
              />
            ))}
            {product.variants.length > 5 && (
              <span className="text-[10px] text-gray-400 font-medium">+{product.variants.length - 5}</span>
            )}
          </div>
        ) : (
          <div className="h-4 mb-2" />
        )}

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-1 text-xs">
          <div className="flex items-center gap-0.5 text-amber-500 font-bold">
            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
            <span className="text-gray-900 font-extrabold text-[11px]">{product.rating}</span>
          </div>
          <span className="text-[10px] text-gray-400">({product.reviewsCount.toLocaleString()})</span>
        </div>

        {/* Title & Subtitle */}
        <Link to={`/products/${product.handle}`} className="block mb-2 group/title">
          <h3 className="font-bold text-xs sm:text-sm text-gray-900 line-clamp-1 group-hover/title:text-[#ed1c24] transition-colors leading-snug">
            {product.title}
          </h3>
          <p className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
            {product.subtitle}
          </p>
        </Link>

        {/* Price & CTA */}
        <div className="mt-auto pt-2.5 border-t border-gray-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-black text-black">
                ₹{currentVariant.price.toLocaleString('en-IN')}
              </span>
              {currentVariant.comparePrice > currentVariant.price && (
                <span className="text-[10px] text-gray-400 line-through">
                  ₹{currentVariant.comparePrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            {product.discount > 0 && (
              <span className="text-[10px] font-bold text-emerald-600 block -mt-0.5">
                {product.discount}% off
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 uppercase tracking-wider flex items-center gap-1 ${
              addedAnim 
                ? 'bg-emerald-600 text-white' 
                : 'bg-black text-white hover:bg-[#ed1c24] active:scale-95'
            }`}
          >
            {addedAnim ? (
              <>
                <Check className="w-3 h-3" />
                <span>Added</span>
              </>
            ) : (
              <span>Add</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
});
