import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Star, 
  Heart, 
  ShoppingBag, 
  Zap, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Check, 
  ChevronRight, 
  MapPin, 
  Tag, 
  Plus, 
  Minus,
  Sparkles,
  MessageSquarePlus,
  X
} from 'lucide-react';
import { getProductByHandle, getRelatedProducts, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';
import { useShop } from '../context/ShopContext';

export const ProductDetailPage = () => {
  const { handle } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, showToast } = useShop();

  const product = getProductByHandle(handle) || PRODUCTS[0];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [userRating, setUserRating] = useState(5);
  const [userReview, setUserReview] = useState({ name: '', text: '' });
  const [reviewsList, setReviewsList] = useState([
    { id: 1, name: "Rahul S.", rating: 5, date: "2 days ago", title: "Phenomenal Bass & Battery", comment: "The sound clarity is truly impressive for this price point. ASAP charging works as advertised: 10 minutes plug gave me enough battery for 2 full workout sessions.", verified: true },
    { id: 2, name: "Pooja Sharma", rating: 5, date: "1 week ago", title: "Comfortable ergonomic fit", comment: "Doesn't fall off during jogging or gym sessions. Mic quality on office calls is crisp without room echo.", verified: true },
    { id: 3, name: "Vikram Mehta", rating: 4, date: "2 weeks ago", title: "Great value for money", comment: "Solid build quality, very tactile case hinge, and instant Bluetooth pairing with my MacBook and phone.", verified: true }
  ]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setSelectedImageIndex(0);
    setSelectedVariantIndex(0);
  }, [handle]);

  const inWish = isInWishlist(product.id);
  const currentVariant = product.variants && product.variants[selectedVariantIndex]
    ? product.variants[selectedVariantIndex]
    : { name: 'Standard', price: product.price, comparePrice: product.comparePrice, image: product.featuredImage };

  const images = (product.images && product.images.length > 0) 
    ? product.images 
    : [product.featuredImage];

  const related = getRelatedProducts(product.handle, product.category, 4);

  const handleVariantSelect = (idx) => {
    setSelectedVariantIndex(idx);
    const v = product.variants[idx];
    if (v && v.image) {
      const imgIdx = images.findIndex(img => img === v.image);
      if (imgIdx > -1) {
        setSelectedImageIndex(imgIdx);
      }
    }
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6) {
      setPincodeStatus({ success: false, message: "Please enter a valid 6-digit Indian PIN code." });
      return;
    }
    const days = 2 + (parseInt(pincode.slice(-1), 10) % 2);
    const deliveryDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
    setPincodeStatus({
      success: true,
      message: `Delivery by ${deliveryDate} • Free Express Shipping & Cash on Delivery Available`
    });
  };

  const handleAddToCart = () => {
    addToCart(product, currentVariant, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, currentVariant, quantity);
    navigate('/checkout');
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!userReview.text.trim()) return;
    const newRev = {
      id: Date.now(),
      name: userReview.name.trim() || 'Target Customer',
      rating: userRating,
      date: 'Just now',
      title: 'Verified Customer Review',
      comment: userReview.text.trim(),
      verified: true
    };
    setReviewsList([newRev, ...reviewsList]);
    setIsReviewModalOpen(false);
    setUserReview({ name: '', text: '' });
    showToast("Review submitted successfully! Thank you! ❤️");
  };

  const handleAddBundle = () => {
    addToCart(product, currentVariant, 1);
    showToast("3-piece gear bundle added to cart!");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 border-b border-gray-100 text-xs text-gray-500 flex items-center gap-1.5">
        <Link to="/" className="hover:text-black">Home</Link>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <Link to={`/collections/${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-black capitalize">
          {product.category}
        </Link>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="text-gray-900 font-bold truncate max-w-xs">{product.title}</span>
      </div>

      {/* Main PDP Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Gallery (6 cols) */}
          <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3.5">
            
            {/* Thumbnails Strip */}
            <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-y-auto max-h-[500px] hide-scrollbar shrink-0">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-16 sm:w-18 sm:h-18 rounded-xl bg-[#f7f7f8] border-2 p-1 shrink-0 transition-all ${
                    selectedImageIndex === idx ? 'border-[#ed1c24]' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img src={img} alt={`${product.title} view ${idx + 1}`} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>

            {/* Main Image Stage */}
            <div className="flex-1 relative aspect-square bg-[#f7f7f8] rounded-2xl border border-gray-200/80 p-6 flex items-center justify-center overflow-hidden group">
              {/* Badges */}
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
                {product.isBestseller && (
                  <span className="bg-amber-400 text-black text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-2xs">
                    Bestseller
                  </span>
                )}
                {product.discount > 50 && (
                  <span className="bg-[#ed1c24] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-2xs">
                    {product.discount}% OFF
                  </span>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-gray-100 flex items-center justify-center text-gray-500 hover:text-[#ed1c24] hover:scale-105 transition-all"
              >
                <Heart className={`w-4 h-4 ${inWish ? 'fill-[#ed1c24] text-[#ed1c24]' : ''}`} />
              </button>

              <img
                src={images[selectedImageIndex] || currentVariant.image}
                alt={product.title}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>

          </div>

          {/* Right Column: Product Info & Actions (6 cols) */}
          <div className="lg:col-span-6 flex flex-col">
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-1.5">
              <div className="flex items-center gap-0.5 text-amber-500 font-bold text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span className="text-gray-900 font-extrabold">{product.rating}</span>
              </div>
              <span className="text-xs text-gray-400">
                ({product.reviewsCount.toLocaleString()} Verified Reviews)
              </span>
              <span className="text-gray-300">|</span>
              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-0.5">
                <Check className="w-3 h-3" /> 100% Genuine Target Mobiles
              </span>
            </div>

            {/* Title & Tagline */}
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-snug">
              {product.title}
            </h1>
            <p className="text-xs sm:text-sm font-normal text-gray-500 mt-1">
              {product.subtitle}
            </p>

            {/* Price Card */}
            <div className="mt-4 p-4 rounded-2xl bg-[#f8f9fa] border border-gray-200/70 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-black text-black">
                    ₹{currentVariant.price.toLocaleString('en-IN')}
                  </span>
                  {currentVariant.comparePrice > currentVariant.price && (
                    <span className="text-sm text-gray-400 line-through">
                      ₹{currentVariant.comparePrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  {product.discount > 0 && (
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                      {product.discount}% OFF
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5">Inclusive of all taxes • Free Shipping</p>
              </div>

              <div className="text-right border-l border-gray-200 pl-4 hidden sm:block">
                <span className="text-xs font-bold text-gray-800 block">₹{Math.round(currentVariant.price / 3)}/mo</span>
                <span className="text-[10px] text-gray-400">No Cost EMI available</span>
              </div>
            </div>

            {/* Color Swatch Picker */}
            {product.variants && product.variants.length > 0 && (
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                    Color: <strong className="text-black normal-case font-extrabold">{currentVariant.name}</strong>
                  </span>
                  <span className="text-[11px] text-gray-400">
                    {product.variants.length} options
                  </span>
                </div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id || idx}
                      onClick={() => handleVariantSelect(idx)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                        selectedVariantIndex === idx 
                          ? 'border-black bg-black text-white shadow-sm' 
                          : 'border-gray-200 bg-white text-gray-800 hover:border-gray-400'
                      }`}
                    >
                      <span 
                        className="w-3 h-3 rounded-full border border-gray-300"
                        style={{
                          backgroundColor: v.name.toLowerCase().includes('black') ? '#141414' :
                                           v.name.toLowerCase().includes('white') ? '#ffffff' :
                                           v.name.toLowerCase().includes('blue') ? '#1d4ed8' :
                                           v.name.toLowerCase().includes('red') ? '#dc2626' :
                                           v.name.toLowerCase().includes('gold') ? '#d97706' :
                                           v.name.toLowerCase().includes('green') ? '#16a34a' : '#6b7280'
                        }}
                      />
                      <span>{v.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Key Feature Badges */}
            <div className="grid grid-cols-2 gap-2 my-5">
              {product.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100 text-xs font-semibold text-gray-700">
                  <Zap className="w-3.5 h-3.5 text-[#ed1c24] shrink-0" />
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg bg-white hover:bg-gray-100 text-gray-700 flex items-center justify-center transition-colors shadow-2xs"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-bold text-gray-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-white hover:bg-gray-100 text-gray-700 flex items-center justify-center transition-colors shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 bg-black hover:bg-neutral-800 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>

              {/* Buy Now Direct Button */}
              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-red-500/20 active:scale-95 flex items-center justify-center gap-1.5"
              >
                <span>Buy Now</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pincode Estimator */}
            <div className="mt-5 p-3.5 rounded-xl border border-gray-200 bg-white">
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ed1c24]" />
                <span>Delivery & COD Availability</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit Pincode"
                  className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-black hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shrink-0"
                >
                  Check
                </button>
              </form>
              {pincodeStatus && (
                <div className={`mt-2 text-xs font-medium ${pincodeStatus.success ? 'text-emerald-700' : 'text-red-600'}`}>
                  {pincodeStatus.message}
                </div>
              )}
            </div>

            {/* Bank Offers & Coupon Box */}
            <div className="mt-3.5 p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/70">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-1">
                <Tag className="w-3.5 h-3.5 text-amber-600" />
                <span>Offers & Coupons</span>
              </div>
              <p className="text-xs text-amber-800">
                • Use code <strong className="font-mono bg-white px-1.5 py-0.5 rounded border border-amber-200 text-amber-900">TARGET10</strong> for additional 10% instant discount.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-gray-100 text-center text-gray-600 text-xs">
              <div>
                <ShieldCheck className="w-5 h-5 text-gray-900 mx-auto mb-1 stroke-[1.8]" />
                <span className="font-bold text-gray-900 block text-[11px]">1 Year Warranty</span>
                <span className="text-[10px] text-gray-400">Doorstep repair</span>
              </div>
              <div>
                <RotateCcw className="w-5 h-5 text-gray-900 mx-auto mb-1 stroke-[1.8]" />
                <span className="font-bold text-gray-900 block text-[11px]">7 Days Replacement</span>
                <span className="text-[10px] text-gray-400">Zero hassles</span>
              </div>
              <div>
                <Truck className="w-5 h-5 text-gray-900 mx-auto mb-1 stroke-[1.8]" />
                <span className="font-bold text-gray-900 block text-[11px]">Free Shipping</span>
                <span className="text-[10px] text-gray-400">Express delivery</span>
              </div>
            </div>

          </div>

        </div>

        {/* Detailed Tabs: Overview / Specs / Customer Reviews */}
        <div className="mt-14 pt-8 border-t border-gray-200">
          
          {/* Tab Navigation */}
          <div className="flex items-center gap-6 border-b border-gray-200 pb-px mb-8 overflow-x-auto hide-scrollbar">
            {[
              { id: 'overview', label: 'Product Highlights' },
              { id: 'specs', label: 'Technical Specifications' },
              { id: 'reviews', label: `Customer Reviews (${reviewsList.length + product.reviewsCount})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors uppercase tracking-wider whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#ed1c24] text-[#ed1c24]'
                    : 'border-transparent text-gray-500 hover:text-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Overview Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="max-w-3xl">
                <h3 className="text-xl font-black text-gray-900 mb-2">
                  Elevate Your Experience With {product.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Engineered to Target Mobiles quality standards, this device delivers high durability, consistent performance, and refined ergonomics for daily work, commute, and entertainment.
                </p>
              </div>

              {/* Feature Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-[#f8f9fa] border border-gray-200/70">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-900 mb-1.5">ASAP Fast Charge</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    10 minutes of fast charging gives up to 120 minutes of music playback.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#f8f9fa] border border-gray-200/70">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-900 mb-1.5">ENx Voice Tech</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Artificial Intelligence noise suppression filters background noise during calls.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#f8f9fa] border border-gray-200/70">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-900 mb-1.5">BEAST 40ms Latency</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Low latency sound synchronization keeps audio in sync with mobile gaming.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Specs Tab Content */}
          {activeTab === 'specs' && (
            <div className="max-w-2xl bg-[#f8f9fa] rounded-2xl p-5 border border-gray-200/70">
              <h3 className="font-black text-xs uppercase tracking-wider text-gray-900 mb-3">Specifications</h3>
              <div className="divide-y divide-gray-200 text-xs">
                <div className="py-2 flex justify-between">
                  <span className="text-gray-500">Category / Type</span>
                  <span className="font-bold text-gray-900">{product.category}</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-gray-500">Bluetooth Version</span>
                  <span className="font-bold text-gray-900">v5.3 Low Energy</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-gray-500">Driver Size</span>
                  <span className="font-bold text-gray-900">10mm Dynamic Audio Drivers</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-gray-500">Water & Dust Resistance</span>
                  <span className="font-bold text-gray-900">IPX5 Splash & Sweat Resistant</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-gray-500">Charging Interface</span>
                  <span className="font-bold text-gray-900">Type-C Fast Charging</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-gray-500">Warranty Period</span>
                  <span className="font-bold text-gray-900">1 Year Manufacturer Warranty</span>
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab Content */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#f8f9fa] p-5 rounded-2xl border border-gray-200/70">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-black text-gray-900">{product.rating}</span>
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-amber-500" />
                      ))}
                    </div>
                    <span className="text-[11px] text-gray-400">Based on {product.reviewsCount} customer reviews</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsReviewModalOpen(true)}
                  className="px-4 py-2 bg-black hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-colors active:scale-95"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Write a Review</span>
                </button>
              </div>

              {/* Reviews List */}
              <div className="space-y-3">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-xl border border-gray-100 bg-white space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-gray-900">{rev.name}</span>
                        {rev.verified && (
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            <Check className="w-3 h-3" /> Verified Buyer
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-400">{rev.date}</span>
                    </div>

                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-500" />
                      ))}
                    </div>

                    <h5 className="font-bold text-xs text-gray-900">{rev.title}</h5>
                    <p className="text-xs text-gray-600 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Frequently Bought Together Bundle */}
        <div className="mt-14 p-6 rounded-2xl bg-[#141414] text-white border border-neutral-800">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-base font-black uppercase tracking-wider text-white">Frequently Bought Together</h3>
          </div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="w-16 h-16 rounded-xl bg-white p-1.5 border border-neutral-700">
                <img src={currentVariant.image} alt="main" className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-bold text-neutral-500">+</span>
              <div className="w-16 h-16 rounded-xl bg-neutral-800 p-2 border border-neutral-700 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] font-bold text-neutral-300">Fast Braided Type-C</span>
              </div>
              <span className="text-lg font-bold text-neutral-500">+</span>
              <div className="w-16 h-16 rounded-xl bg-neutral-800 p-2 border border-neutral-700 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] font-bold text-neutral-300">Silicon Case</span>
              </div>
            </div>

            <div className="flex items-center gap-5 self-end lg:self-auto">
              <div>
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Bundle Price (3 items):</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-white">
                    ₹{(currentVariant.price + 399).toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-neutral-500 line-through">
                    ₹{(currentVariant.comparePrice + 999).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                onClick={handleAddBundle}
                className="px-5 py-2.5 bg-[#ed1c24] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95"
              >
                Add Bundle to Cart
              </button>
            </div>
          </div>
        </div>

        {/* You May Also Like Section */}
        {related.length > 0 && (
          <div className="mt-14 pt-8 border-t border-gray-100">
            <h3 className="text-xl font-black text-gray-900 mb-6">
              You May Also Like
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsReviewModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl z-10 border border-gray-100">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h4 className="font-black text-sm text-gray-900">Write a Review</h4>
              <button onClick={() => setIsReviewModalOpen(false)} className="text-gray-400 hover:text-black">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddReview} className="space-y-3.5 pt-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Your Rating</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setUserRating(star)}
                      className="p-0.5"
                    >
                      <Star className={`w-5 h-5 ${star <= userRating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Your Name</label>
                <input
                  type="text"
                  value={userReview.name}
                  onChange={(e) => setUserReview({ ...userReview, name: e.target.value })}
                  placeholder="e.g. Aman G."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Your Review</label>
                <textarea
                  rows={3}
                  required
                  value={userReview.text}
                  onChange={(e) => setUserReview({ ...userReview, text: e.target.value })}
                  placeholder="Feedback on audio, comfort, mic or battery life..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium focus:outline-none focus:border-[#ed1c24]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#ed1c24] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
