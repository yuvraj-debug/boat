import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Lock,
  Headphones
} from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#141414] text-white pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Brand Banner */}
        <div className="bg-[#1c1f24] rounded-3xl p-8 md:p-12 mb-16 border border-neutral-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#ed1c24] mb-2">
              <Headphones className="w-4 h-4" /> Target Accessories
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Join Our Network & Get ₹300 OFF on your first purchase!
            </h3>
            <p className="text-neutral-400 text-sm mt-2">
              Subscribe for new product drops, wholesale distributor announcements, and exclusive festival discounts.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            {subscribed ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-6 py-4 rounded-2xl flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <div>
                  <p className="font-bold text-sm">Welcome to Target Mobiles!</p>
                  <p className="text-xs text-emerald-300">Use code <span className="font-mono font-bold bg-emerald-950 px-1.5 py-0.5 rounded text-white">TARGET300</span> at checkout for ₹300 off.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="px-5 py-3.5 bg-neutral-900 border border-neutral-700 rounded-2xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#ed1c24] flex-1"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-[#ed1c24] hover:bg-red-700 text-white font-bold text-sm rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-red-900/40 active:scale-95 shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4 Column Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-neutral-800">
          
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <img src={SITE_DATA.logos.white} alt="Target Mobiles" className="h-9 w-auto" />
            </Link>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm mb-3">
              Target Mobiles is India's premier manufacturer and distributor of smartwatches, wireless earbuds, turbo fast chargers, heavy bass speakers, and mobile accessories.
            </p>
            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm mb-6">
              <strong className="text-neutral-300">Head Office:</strong> 5th Floor, Apsara Cinema Building, Star CJ Plaza, Lamington Road, Grant Road East, Mumbai - 400007.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-[#ed1c24] flex items-center justify-center text-neutral-300 hover:text-white transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-[#ed1c24] flex items-center justify-center text-neutral-300 hover:text-white transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-[#ed1c24] flex items-center justify-center text-neutral-300 hover:text-white transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-[#ed1c24] flex items-center justify-center text-neutral-300 hover:text-white transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-[#ed1c24] flex items-center justify-center text-neutral-300 hover:text-white transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Shop Products</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><Link to="/collections/smart-watches" className="hover:text-white transition-colors">Smart Watches</Link></li>
              <li><Link to="/collections/true-wireless-earbuds" className="hover:text-white transition-colors">Wireless Earbuds</Link></li>
              <li><Link to="/collections/wireless-earphones" className="hover:text-white transition-colors">Neckbands</Link></li>
              <li><Link to="/collections/wireless-speakers" className="hover:text-white transition-colors">Bluetooth Speakers</Link></li>
              <li><Link to="/collections/chargers-and-cables" className="hover:text-white transition-colors">Fast Chargers & Adapters</Link></li>
              <li><Link to="/collections/smart-batteries" className="hover:text-white transition-colors">Smart Batteries</Link></li>
              <li><Link to="/collections/car-stands" className="hover:text-white transition-colors">Car & Mobile Stands</Link></li>
              <li><Link to="/collections/power-banks" className="hover:text-white transition-colors">Power Banks</Link></li>
            </ul>
          </div>

          {/* Help & Support Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Help & Support</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><Link to="/pages/track-order" className="hover:text-white transition-colors">Track Your Order</Link></li>
              <li><Link to="/pages/support" className="hover:text-white transition-colors">Warranty & Claims</Link></li>
              <li><Link to="/pages/support" className="hover:text-white transition-colors">Care Centers Across India</Link></li>
              <li><Link to="/pages/support" className="hover:text-white transition-colors">Return Policy</Link></li>
              <li><Link to="/pages/support" className="hover:text-white transition-colors">FAQs & Guides</Link></li>
              <li><Link to="/pages/corporate" className="hover:text-white transition-colors">Become a Distributor</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><span className="cursor-pointer hover:text-white transition-colors">About Target Mobiles</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Dealer Network</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Quality Assurance</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Careers & Partnerships</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Terms & Conditions</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Payments & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Target Mobiles (Target Accessories). All Rights Reserved. Mumbai, India.</p>
          
          <div className="flex items-center gap-3 text-neutral-400">
            <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5 text-emerald-400" /> 256-bit SSL Secured</span>
            <span>•</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> 100% Genuine Products</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-1 rounded">UPI</span>
            <span className="text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-1 rounded">RuPay</span>
            <span className="text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-1 rounded">VISA</span>
            <span className="text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-1 rounded">Mastercard</span>
            <span className="text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-1 rounded">COD</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
