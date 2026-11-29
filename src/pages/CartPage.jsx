import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Truck, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { SITE_DATA } from '../data/siteData';

export const CartPage = () => {
  const navigate = useNavigate();
  const { 
    cart, 
    cartItemCount, 
    cartSubtotal, 
    couponDiscount, 
    shippingCost, 
    grandTotal, 
    appliedCoupon, 
    applyCouponCode, 
    removeCoupon, 
    updateQuantity, 
    removeFromCart 
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const freeShippingThreshold = 499;
  const freeGiftThreshold = 1499;
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeGiftThreshold) * 100));

  const handleApplyCoupon = (codeToApply) => {
    const res = applyCouponCode(codeToApply || couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponInput('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/60 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-2 mb-6">
          <ShoppingBag className="w-6 h-6 text-[#ed1c24]" />
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Shopping Cart ({cartItemCount})
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm max-w-lg mx-auto my-12">
            <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-[#ed1c24] mx-auto mb-4">
              <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Your cart is feeling light!</h2>
            <p className="text-xs text-gray-500 mb-6">
              Explore our bestsellers in wireless audio, smartwatches, and speakers to load up your gear.
            </p>
            <Link
              to="/collections/best-sellers"
              className="px-8 py-3.5 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-red-500/20 transition-all inline-block active:scale-95"
            >
              Explore Bestsellers
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Cart Items Table (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* Free Delivery / Gift Progress Bar */}
              <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between text-xs font-bold text-gray-800 mb-2">
                  {cartSubtotal < freeShippingThreshold ? (
                    <span className="flex items-center gap-1.5 text-gray-700">
                      <Truck className="w-4 h-4 text-[#ed1c24]" />
                      Add ₹{freeShippingThreshold - cartSubtotal} more for <strong>FREE Express Delivery</strong>
                    </span>
                  ) : cartSubtotal < freeGiftThreshold ? (
                    <span className="flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Unlocked: <strong>Free Delivery!</strong> Add ₹{freeGiftThreshold - cartSubtotal} for a <strong>Free Gift</strong> 🎁
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-emerald-700 font-extrabold">
                      <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
                      🔥 You Unlocked FREE Delivery & FREE Target Accessories Gift!
                    </span>
                  )}
                  <span className="text-[11px] text-[#ed1c24] font-bold">{progressPercent}%</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-[#ed1c24] h-full transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <Link to={`/products/${item.handle}`} className="w-20 h-20 rounded-2xl bg-gray-50 border border-gray-200 p-2 shrink-0 flex items-center justify-center">
                        <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                      </Link>
                      <div className="min-w-0">
                        <Link to={`/products/${item.handle}`} className="font-bold text-sm text-gray-900 hover:text-[#ed1c24] transition-colors block truncate">
                          {item.title}
                        </Link>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Color: <strong className="text-gray-700">{item.variantName}</strong>
                        </p>
                        <div className="flex items-baseline gap-2 mt-1 sm:hidden">
                          <span className="font-extrabold text-sm text-black">₹{item.price.toLocaleString('en-IN')}</span>
                          {item.comparePrice > item.price && (
                            <span className="text-xs text-gray-400 line-through">₹{item.comparePrice.toLocaleString('en-IN')}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                      {/* Price (Desktop) */}
                      <div className="hidden sm:block text-right">
                        <span className="font-extrabold text-base text-black block">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        {item.comparePrice > item.price && (
                          <span className="text-xs text-gray-400 line-through">₹{(item.comparePrice * item.quantity).toLocaleString('en-IN')}</span>
                        )}
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center border border-gray-300 rounded-xl bg-gray-50 p-1">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="w-7 h-7 rounded-lg bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors shadow-2xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center text-xs font-bold text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="w-7 h-7 rounded-lg bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors shadow-2xs"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Order Summary Sidebar (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-5">
                <h3 className="font-black text-base text-gray-900 pb-3 border-b border-gray-100">
                  Order Summary
                </h3>

                {/* Coupon Code Input */}
                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl text-xs text-emerald-800">
                      <div className="flex items-center gap-1.5 font-bold">
                        <Tag className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{appliedCoupon.code} Applied</span>
                      </div>
                      <button onClick={removeCoupon} className="text-red-500 font-bold hover:underline">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => {
                            setCouponInput(e.target.value);
                            setCouponError('');
                          }}
                          placeholder="Coupon Code"
                          className="flex-1 bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold uppercase focus:outline-none focus:border-[#ed1c24]"
                        />
                        <button
                          onClick={() => handleApplyCoupon()}
                          className="px-4 py-2 bg-black hover:bg-neutral-800 text-white text-xs font-bold rounded-xl transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                      {couponError && <p className="text-[11px] text-red-500 font-medium mb-1.5">{couponError}</p>}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] text-gray-400">Offers:</span>
                        {SITE_DATA.coupons.slice(0, 2).map((c) => (
                          <button
                            key={c.code}
                            onClick={() => handleApplyCoupon(c.code)}
                            className="text-[10px] font-bold bg-white border border-dashed border-red-300 text-[#ed1c24] px-2 py-0.5 rounded hover:bg-red-50"
                          >
                            {c.code}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Pricing Breakdown */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-900">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Coupon Discount</span>
                      <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>
                      {shippingCost === 0 ? <strong className="text-emerald-600">FREE</strong> : `₹${shippingCost}`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline">
                    <span className="font-extrabold text-sm text-gray-900">Total Amount</span>
                    <div className="text-right">
                      <span className="text-xl font-black text-black">
                        ₹{grandTotal.toLocaleString('en-IN')}
                      </span>
                      <p className="text-[10px] text-gray-400">Includes all taxes</p>
                    </div>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full py-4 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-red-500/25 transition-all active:scale-95"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Safe & Secure */}
                <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-gray-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>100% Verified & Safe Payments</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
