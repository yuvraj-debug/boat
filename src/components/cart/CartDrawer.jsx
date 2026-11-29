import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Truck, 
  CheckCircle2, 
  Gift 
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { SITE_DATA } from '../../data/siteData';

export const CartDrawer = () => {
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
    removeFromCart, 
    isCartOpen, 
    setIsCartOpen 
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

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

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4.5 h-4.5 text-[#ed1c24]" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-gray-900">Your Cart</h2>
              <span className="text-[11px] bg-gray-100 font-bold px-2 py-0.5 rounded-full text-gray-600">
                {cartItemCount}
              </span>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded-full text-gray-400 hover:text-black hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tiered Milestone Progress Bar */}
          <div className="bg-[#fbfbfd] p-3.5 border-b border-gray-100">
            <div className="flex items-center justify-between text-xs font-bold text-gray-800 mb-2">
              {cartSubtotal < freeShippingThreshold ? (
                <span className="flex items-center gap-1.5 text-gray-700">
                  <Truck className="w-3.5 h-3.5 text-[#ed1c24]" />
                  Add ₹{freeShippingThreshold - cartSubtotal} more for <strong className="text-[#ed1c24]">Free Delivery</strong>
                </span>
              ) : cartSubtotal < freeGiftThreshold ? (
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Free Delivery unlocked! Add ₹{freeGiftThreshold - cartSubtotal} for a Free Gift
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-emerald-700 font-extrabold">
                  <Gift className="w-3.5 h-3.5 text-emerald-600" />
                  Free Delivery & Free Gift Unlocked
                </span>
              )}
              <span className="text-[11px] text-[#ed1c24] font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-[#ed1c24] h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-[#ed1c24] mb-3">
                  <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-1">Your cart is empty</h3>
                <p className="text-xs text-gray-400 max-w-xs mb-6">
                  Explore our top-selling earbuds, smartwatches, and speakers to load up your gear.
                </p>
                <Link
                  to="/collections/best-sellers"
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-[#ed1c24] hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 uppercase tracking-wider"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.cartItemId}
                  className="flex gap-3 p-3 bg-gray-50/70 rounded-2xl border border-gray-100 relative group"
                >
                  {/* Thumbnail */}
                  <Link 
                    to={`/products/${item.handle}`} 
                    onClick={() => setIsCartOpen(false)}
                    className="w-16 h-16 bg-white rounded-xl p-1 border border-gray-200 shrink-0 flex items-center justify-center overflow-hidden"
                  >
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-contain"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link 
                          to={`/products/${item.handle}`} 
                          onClick={() => setIsCartOpen(false)}
                          className="font-bold text-xs text-gray-900 hover:text-[#ed1c24] transition-colors line-clamp-1"
                        >
                          {item.title}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        Color: <span className="font-semibold text-gray-700">{item.variantName}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-1">
                      {/* Price */}
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-black text-xs sm:text-sm text-black">
                          ₹{item.price.toLocaleString('en-IN')}
                        </span>
                        {item.comparePrice > item.price && (
                          <span className="text-[10px] text-gray-400 line-through">
                            ₹{item.comparePrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center border border-gray-200 bg-white rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-1 hover:bg-gray-100 text-gray-600 rounded-l-md transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-1 hover:bg-gray-100 text-gray-600 rounded-r-md transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cart.length > 0 && (
            <div className="p-4 border-t border-gray-100 bg-white space-y-3.5">
              
              {/* Coupon Section */}
              <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg text-xs text-emerald-800">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Tag className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{appliedCoupon.code} Applied</span>
                    </div>
                    <button 
                      onClick={removeCoupon}
                      className="text-red-500 font-bold hover:underline text-[11px]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2 mb-1.5">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value);
                          setCouponError('');
                        }}
                        placeholder="Coupon Code"
                        className="flex-1 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#ed1c24] uppercase"
                      />
                      <button
                        onClick={() => handleApplyCoupon()}
                        className="px-3 py-1.5 bg-black hover:bg-neutral-800 text-white text-xs font-bold rounded-lg transition-colors shrink-0 uppercase tracking-wider"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-[10px] text-red-500 font-medium mb-1">{couponError}</p>
                    )}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-gray-400 font-medium">Try:</span>
                      {SITE_DATA.coupons.slice(0, 2).map((c) => (
                        <button
                          key={c.code}
                          onClick={() => handleApplyCoupon(c.code)}
                          className="text-[10px] font-bold bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded hover:border-[#ed1c24] hover:text-[#ed1c24]"
                        >
                          {c.code}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Coupon Discount</span>
                    <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span>
                    {shippingCost === 0 ? (
                      <strong className="text-emerald-600 font-bold">FREE</strong>
                    ) : (
                      `₹${shippingCost}`
                    )}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-100 flex justify-between items-baseline">
                  <span className="font-extrabold text-xs uppercase tracking-wider text-gray-900">Total</span>
                  <div className="text-right">
                    <span className="text-lg font-black text-black">
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                    <p className="text-[10px] text-gray-400">Inclusive of all taxes</p>
                  </div>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition-all active:scale-95 uppercase tracking-wider"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
