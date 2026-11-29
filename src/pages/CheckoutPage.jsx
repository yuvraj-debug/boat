import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Banknote, 
  ArrowLeft, 
  Check, 
  CheckCircle2, 
  QrCode,
  Truck
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { SITE_DATA } from '../data/siteData';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { 
    cart, 
    cartSubtotal, 
    couponDiscount, 
    shippingCost, 
    grandTotal, 
    appliedCoupon, 
    clearCart,
    user 
  } = useShop();

  const [step, setStep] = useState(1); // 1: Address, 2: Payment
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: '',
    phone: user?.contact?.replace('+91 ', '') || '',
    address: '',
    apartment: '',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400069'
  });

  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi, card, netbanking, cod
  const [upiApp, setUpiApp] = useState('gpay');
  const [upiId, setUpiId] = useState('');
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState({});

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl text-center max-w-md w-full shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-2">No items to checkout</h2>
          <p className="text-xs text-gray-500 mb-6">Your cart is currently empty. Add products before checking out.</p>
          <Link to="/" className="px-6 py-3 bg-[#ed1c24] text-white font-bold text-xs rounded-xl inline-block">
            Browse Store
          </Link>
        </div>
      </div>
    );
  }

  const indianStates = [
    "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat",
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
    "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateAddress = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required";
    if (!formData.phone || formData.phone.length < 10) errs.phone = "Valid 10-digit phone required";
    if (!formData.address.trim()) errs.address = "Address is required";
    if (!formData.city.trim()) errs.city = "City is required";
    if (!formData.pincode || formData.pincode.length !== 6) errs.pincode = "6-digit pincode required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleContinueToPayment = (e) => {
    e.preventDefault();
    if (validateAddress()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const orderId = `TGT-${Math.floor(100000 + Math.random() * 900000)}`;
      const orderDetails = {
        orderId,
        date: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: [...cart],
        shippingAddress: formData,
        paymentMethod: paymentMethod.toUpperCase(),
        totalAmount: grandTotal
      };
      sessionStorage.setItem('target_last_order', JSON.stringify(orderDetails));
      clearCart();
      navigate('/order-success');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Checkout Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-gray-200">
          <Link to="/" className="flex items-center">
            <img src={SITE_DATA.logos.black} alt="Target Mobiles" className="h-8 w-auto" />
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
            <Lock className="w-3.5 h-3.5" />
            <span>256-bit Bank Grade Encrypted</span>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-4 mb-8 text-xs font-bold">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[#ed1c24]' : 'text-gray-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-[#ed1c24] text-white' : 'bg-gray-200'}`}>1</span>
            <span>Delivery Address</span>
          </div>
          <span className="w-12 h-0.5 bg-gray-200" />
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[#ed1c24]' : 'text-gray-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-[#ed1c24] text-white' : 'bg-gray-200'}`}>2</span>
            <span>Secure Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Forms (7 cols) */}
          <div className="lg:col-span-7">
            
            {step === 1 ? (
              /* Step 1: Address Form */
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <h2 className="text-xl font-black text-gray-900 tracking-tight">
                  Where should we deliver your order?
                </h2>

                <form onSubmit={handleContinueToPayment} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Aman Gupta"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                    />
                    {errors.fullName && <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        maxLength={10}
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit Mobile"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                      />
                      {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email (Optional)</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Street Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Flat, House no., Building, Apartment, Company"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                    />
                    {errors.address && <p className="text-[11px] text-red-500 mt-1">{errors.address}</p>}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                      />
                      {errors.city && <p className="text-[11px] text-red-500 mt-1">{errors.city}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">State</label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-2 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                      >
                        {indianStates.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">PIN Code</label>
                      <input
                        type="text"
                        name="pincode"
                        maxLength={6}
                        value={formData.pincode}
                        onChange={handleInputChange}
                        className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                      />
                      {errors.pincode && <p className="text-[11px] text-red-500 mt-1">{errors.pincode}</p>}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-red-500/25 transition-all active:scale-95 flex items-center justify-center gap-2 mt-4"
                  >
                    <span>Proceed to Payment</span>
                    <Truck className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              /* Step 2: Payment Method Selection */
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">
                    Choose Payment Mode
                  </h2>
                  <button 
                    onClick={() => setStep(1)}
                    className="text-xs font-bold text-[#ed1c24] hover:underline"
                  >
                    ← Edit Address
                  </button>
                </div>

                {/* Delivery summary pill */}
                <div className="p-3 bg-gray-50 rounded-2xl text-xs flex justify-between items-center text-gray-600">
                  <div>
                    <span className="font-bold text-gray-900">{formData.fullName}</span> ({formData.phone})
                    <p className="truncate text-gray-500">{formData.address}, {formData.city}, {formData.state} - {formData.pincode}</p>
                  </div>
                </div>

                {/* Payment Options Accordion */}
                <div className="space-y-3">
                  
                  {/* UPI */}
                  <div className={`p-4 rounded-2xl border transition-all cursor-pointer ${paymentMethod === 'upi' ? 'border-[#ed1c24] bg-red-50/20 ring-1 ring-red-400' : 'border-gray-200 bg-white'}`}>
                    <label className="flex items-center gap-3 cursor-pointer" onClick={() => setPaymentMethod('upi')}>
                      <input type="radio" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="accent-[#ed1c24]" />
                      <Smartphone className="w-5 h-5 text-[#ed1c24]" />
                      <div className="flex-1">
                        <span className="font-extrabold text-xs sm:text-sm text-gray-900 block">UPI (Instant & Fastest)</span>
                        <span className="text-[11px] text-gray-400">Google Pay, PhonePe, Paytm, BHIM & QR Code</span>
                      </div>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">Extra ₹50 OFF</span>
                    </label>

                    {paymentMethod === 'upi' && (
                      <div className="mt-4 pt-3 border-t border-gray-200 space-y-3">
                        <div className="grid grid-cols-3 gap-2">
                          {['gpay', 'phonepe', 'paytm'].map((app) => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setUpiApp(app)}
                              className={`py-2 px-3 rounded-xl border text-xs font-bold capitalize transition-all ${
                                upiApp === app ? 'bg-black text-white border-black' : 'bg-white border-gray-200 text-gray-700'
                              }`}
                            >
                              {app === 'gpay' ? 'Google Pay' : app === 'phonepe' ? 'PhonePe' : 'Paytm'}
                            </button>
                          ))}
                        </div>

                        <div>
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="Enter your UPI ID (e.g. yourname@okhdfcbank)"
                            className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Credit / Debit Card */}
                  <div className={`p-4 rounded-2xl border transition-all cursor-pointer ${paymentMethod === 'card' ? 'border-[#ed1c24] bg-red-50/20 ring-1 ring-red-400' : 'border-gray-200 bg-white'}`}>
                    <label className="flex items-center gap-3 cursor-pointer" onClick={() => setPaymentMethod('card')}>
                      <input type="radio" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="accent-[#ed1c24]" />
                      <CreditCard className="w-5 h-5 text-gray-700" />
                      <div className="flex-1">
                        <span className="font-extrabold text-xs sm:text-sm text-gray-900 block">Credit / Debit Card</span>
                        <span className="text-[11px] text-gray-400">Visa, Mastercard, RuPay, Maestro</span>
                      </div>
                    </label>

                    {paymentMethod === 'card' && (
                      <div className="mt-4 pt-3 border-t border-gray-200 space-y-3">
                        <input
                          type="text"
                          placeholder="Card Number (16 digits)"
                          maxLength={16}
                          value={cardData.number}
                          onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                          className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="MM/YY"
                            maxLength={5}
                            value={cardData.expiry}
                            onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                            className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                          />
                          <input
                            type="password"
                            placeholder="CVV"
                            maxLength={3}
                            value={cardData.cvv}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                            className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Cash on Delivery */}
                  <div className={`p-4 rounded-2xl border transition-all cursor-pointer ${paymentMethod === 'cod' ? 'border-[#ed1c24] bg-red-50/20 ring-1 ring-red-400' : 'border-gray-200 bg-white'}`}>
                    <label className="flex items-center gap-3 cursor-pointer" onClick={() => setPaymentMethod('cod')}>
                      <input type="radio" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-[#ed1c24]" />
                      <Banknote className="w-5 h-5 text-gray-700" />
                      <div className="flex-1">
                        <span className="font-extrabold text-xs sm:text-sm text-gray-900 block">Cash on Delivery (COD)</span>
                        <span className="text-[11px] text-gray-400">Pay via cash or UPI to delivery agent at your doorstep</span>
                      </div>
                    </label>
                  </div>

                </div>

                {/* Place Order CTA */}
                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-full py-4 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-red-500/25 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processing Payment Securely...</span>
                    </div>
                  ) : (
                    <span>Place Order • ₹{grandTotal.toLocaleString('en-IN')}</span>
                  )}
                </button>
              </div>
            )}

          </div>

          {/* Order Summary (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4 sticky top-28">
              <h3 className="font-extrabold text-sm text-gray-900 pb-3 border-b border-gray-100">
                Order Items ({cart.length})
              </h3>

              <div className="max-h-60 overflow-y-auto space-y-3 pr-1 hide-scrollbar">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="flex items-center gap-3">
                    <img src={item.image} alt={item.title} className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-200 object-contain p-1 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-xs text-gray-900 truncate">{item.title}</p>
                      <p className="text-[10px] text-gray-400">Qty: {item.quantity} • {item.variantName}</p>
                    </div>
                    <span className="font-extrabold text-xs text-gray-900 shrink-0">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Coupon ({appliedCoupon?.code})</span>
                    <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-bold">FREE Express Delivery</span>
                </div>
                <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline">
                  <span className="font-black text-sm text-gray-900">Total Payable</span>
                  <span className="text-xl font-black text-black">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
