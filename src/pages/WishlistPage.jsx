import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';

export const WishlistPage = () => {
  const { wishlist } = useShop();

  return (
    <div className="min-h-screen bg-gray-50/70 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-gray-200">
          <div>
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-[#ed1c24] fill-[#ed1c24]" />
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                My Wishlist ({wishlist.length})
              </h1>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Your favorite audio gadgets saved for later purchase.
            </p>
          </div>

          <Link
            to="/collections/best-sellers"
            className="text-xs font-bold text-[#ed1c24] hover:underline"
          >
            Continue Shopping →
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm max-w-md mx-auto my-12">
            <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-[#ed1c24] mx-auto mb-4">
              <Heart className="w-10 h-10 stroke-[1.5]" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">Your wishlist is empty</h2>
            <p className="text-xs text-gray-500 mb-6">
              Tap the heart icon on any product to save it here for later.
            </p>
            <Link
              to="/collections/best-sellers"
              className="px-6 py-3 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-red-500/20 transition-all inline-block active:scale-95"
            >
              Discover Bestsellers
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
