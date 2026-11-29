import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  Flame, 
  Gift, 
  Briefcase, 
  Truck, 
  ShieldCheck,
  Smartphone,
  Zap,
  Headphones,
  Watch,
  Gamepad2
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { SITE_DATA } from '../../data/siteData';

export const Header = () => {
  const navigate = useNavigate();
  const { 
    cartItemCount, 
    setIsCartOpen, 
    wishlist, 
    setIsSearchOpen, 
    setIsAuthModalOpen, 
    user, 
    logoutUser 
  } = useShop();

  const [activeAnnouncement, setActiveAnnouncement] = useState(0);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const announcements = SITE_DATA.announcements;

  // Cycle announcements
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAnnouncement((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcements.length]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full transition-shadow duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#141414] text-white text-[11px] py-2 px-4 flex items-center justify-between border-b border-neutral-800">
        <div className="hidden lg:flex items-center gap-4 text-neutral-400">
          <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
            <Smartphone className="w-3.5 h-3.5 text-neutral-400" /> Download App
          </span>
          <span className="text-neutral-700">|</span>
          <Link to="/pages/corporate" className="hover:text-white transition-colors">
            Become a Distributor
          </Link>
        </div>

        {/* Ticker Announcement */}
        <div className="flex-1 text-center font-medium tracking-wide">
          <span className="inline-flex items-center gap-1.5 transition-all duration-300">
            <Zap className="w-3.5 h-3.5 text-[#ed1c24] fill-[#ed1c24]" />
            <span>{announcements[activeAnnouncement]}</span>
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-4 text-neutral-400">
          <Link to="/pages/track-order" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Truck className="w-3.5 h-3.5 text-neutral-400" /> Track Order
          </Link>
          <span className="text-neutral-700">|</span>
          <Link to="/pages/support" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" /> Warranty & Help
          </Link>
        </div>
      </div>

      {/* Main Navbar */}
      <div className={`w-full bg-white/95 backdrop-blur-md transition-all duration-200 ${isScrolled ? 'shadow-sm border-b border-gray-200/80' : 'border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between gap-4">
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-gray-700 hover:text-black focus:outline-none"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Target Mobiles Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img 
              src={SITE_DATA.logos.black} 
              alt="Target Mobiles" 
              className="h-8 md:h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 ml-6">
            
            {/* Categories Dropdown Trigger */}
            <div 
              className="relative py-3 group"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button className="flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-gray-800 hover:text-[#ed1c24] transition-colors">
                <span>Categories</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180 text-[#ed1c24]' : 'text-gray-400'}`} />
              </button>

              {/* Mega Menu Dropdown */}
              {isMegaMenuOpen && (
                <div className="absolute top-full left-0 -ml-12 w-[720px] bg-white rounded-2xl shadow-xl border border-gray-100 p-6 grid grid-cols-3 gap-3.5 z-50 animate-fadeIn">
                  {SITE_DATA.quickCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/collections/${cat.slug}`}
                      onClick={() => setIsMegaMenuOpen(false)}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 group/item transition-colors"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center p-1 border border-gray-100 group-hover/item:border-gray-300">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-gray-900 group-hover/item:text-[#ed1c24] transition-colors block">
                          {cat.name}
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium">
                          Explore →
                        </span>
                      </div>
                    </Link>
                  ))}
                  <div className="col-span-3 pt-3 mt-1 border-t border-gray-100 flex items-center justify-between text-xs">
                    <span className="font-semibold text-gray-400 text-[11px] uppercase tracking-wider">Special Hubs:</span>
                    <div className="flex items-center gap-4">
                      <Link to="/collections/best-sellers" onClick={() => setIsMegaMenuOpen(false)} className="font-bold text-gray-900 hover:text-[#ed1c24] flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Bestsellers
                      </Link>
                      <Link to="/collections/daily-deals" onClick={() => setIsMegaMenuOpen(false)} className="font-bold text-[#ed1c24] hover:underline flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5" /> Daily Deals
                      </Link>
                      <Link to="/collections/immortal-gaming" onClick={() => setIsMegaMenuOpen(false)} className="font-bold text-gray-700 hover:text-black flex items-center gap-1">
                        <Gamepad2 className="w-3.5 h-3.5 text-indigo-600" /> Gaming
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link 
              to="/collections/daily-deals" 
              className="flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-gray-800 hover:text-[#ed1c24] transition-colors"
            >
              <Flame className="w-3.5 h-3.5 text-[#ed1c24]" />
              <span>Daily Deals</span>
            </Link>

            <Link 
              to="/collections/best-sellers" 
              className="flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-gray-800 hover:text-[#ed1c24] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Bestsellers</span>
            </Link>

            <Link 
              to="/pages/corporate" 
              className="flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-gray-800 hover:text-[#ed1c24] transition-colors"
            >
              <span>Distributor & B2B</span>
            </Link>

            {/* More dropdown */}
            <div className="relative group py-3">
              <button className="flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-gray-800 hover:text-[#ed1c24] transition-colors">
                <span>More</span>
                <ChevronDown className="w-3 h-3 text-gray-400 group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute top-full left-0 w-48 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 hidden group-hover:block z-50">
                <Link to="/pages/support" className="block px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#ed1c24] rounded-lg">
                  Warranty & Support
                </Link>
                <Link to="/pages/track-order" className="block px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#ed1c24] rounded-lg">
                  Track Your Order
                </Link>
                <Link to="/pages/corporate" className="block px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#ed1c24] rounded-lg">
                  Become a Distributor
                </Link>
              </div>
            </div>

          </nav>

          {/* Search Bar (Desktop) */}
          <div className="flex-1 max-w-xs md:max-w-sm lg:max-w-md mx-2">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 bg-gray-100/80 hover:bg-gray-100 rounded-full text-xs text-gray-500 transition-colors border border-transparent hover:border-gray-200"
            >
              <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <span className="truncate">Search "Earbuds", "Smartwatch", "PartyPal"...</span>
              <kbd className="hidden sm:inline-block ml-auto bg-white border border-gray-200 px-1.5 py-0.5 rounded text-[10px] text-gray-400 font-mono shadow-2xs">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Action Icons: User, Wishlist, Cart */}
          <div className="flex items-center gap-1 sm:gap-2">
            
            {/* User Account Button */}
            <div className="relative">
              <button
                onClick={() => {
                  if (user) {
                    setIsUserMenuOpen(!isUserMenuOpen);
                  } else {
                    setIsAuthModalOpen(true);
                  }
                }}
                className="p-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-full transition-colors flex items-center gap-1"
                aria-label="User Account"
              >
                <User className="w-4.5 h-4.5 stroke-[1.8]" />
                {user && (
                  <span className="hidden md:inline-block text-xs font-bold text-gray-800 max-w-[80px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                )}
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && user && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 p-1.5 z-50">
                  <div className="px-3 py-2 border-b border-gray-100 mb-1">
                    <p className="text-xs font-bold text-gray-900">{user.name}</p>
                    <p className="text-[11px] text-gray-500 truncate">{user.contact}</p>
                  </div>
                  <Link 
                    to="/account" 
                    onClick={() => setIsUserMenuOpen(false)}
                    className="block px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    My Orders
                  </Link>
                  <Link 
                    to="/pages/track-order" 
                    onClick={() => setIsUserMenuOpen(false)}
                    className="block px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    Track Shipments
                  </Link>
                  <button
                    onClick={() => {
                      logoutUser();
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg mt-1"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <Link
              to="/wishlist"
              className="relative p-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-4.5 h-4.5 stroke-[1.8]" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#ed1c24] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 p-2 bg-black text-white hover:bg-[#ed1c24] rounded-full sm:rounded-xl px-3 transition-colors shadow-sm ml-1"
              aria-label="Cart"
            >
              <ShoppingBag className="w-4 h-4 stroke-[2]" />
              <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider">Cart</span>
              {cartItemCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-white text-black text-[10px] font-extrabold flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl p-6 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <img src={SITE_DATA.logos.black} alt="Target Mobiles" className="h-7 w-auto" />
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 border-b border-gray-100">
              {user ? (
                <div className="bg-gray-50 p-3 rounded-xl">
                  <p className="text-xs font-bold text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.contact}</p>
                  <button 
                    onClick={() => {
                      logoutUser();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-xs text-red-600 font-bold mt-2"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="w-full py-2.5 bg-black text-white text-xs font-bold rounded-xl hover:bg-[#ed1c24]"
                >
                  Login / Sign Up
                </button>
              )}
            </div>

            <div className="py-4 space-y-3 flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Categories</p>
              <div className="grid grid-cols-2 gap-2">
                {SITE_DATA.quickCategories.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/collections/${c.slug}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex flex-col items-center text-center p-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-800"
                  >
                    <img src={c.image} alt={c.name} className="w-9 h-9 object-contain mb-1" />
                    <span className="text-[11px] font-semibold">{c.name}</span>
                  </Link>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-2 text-xs font-bold">
                <Link
                  to="/collections/daily-deals"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-[#ed1c24] py-1"
                >
                  <Flame className="w-4 h-4" /> Daily Deals
                </Link>
                <Link
                  to="/collections/best-sellers"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-gray-900 py-1"
                >
                  <Sparkles className="w-4 h-4 text-amber-500" /> Bestsellers
                </Link>
                <Link
                  to="/pages/track-order"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-gray-700 py-1"
                >
                  <Truck className="w-4 h-4" /> Track Order
                </Link>
                <Link
                  to="/pages/support"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-gray-700 py-1"
                >
                  <ShieldCheck className="w-4 h-4" /> Warranty Claims
                </Link>
                <Link
                  to="/pages/corporate"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-gray-700 py-1"
                >
                  <Briefcase className="w-4 h-4" /> Become a Distributor
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
