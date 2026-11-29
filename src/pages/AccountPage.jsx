import React from 'react';
import { Link } from 'react-router-dom';
import { User, Package, MapPin, Truck, ShieldCheck, LogOut, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AccountPage = () => {
  const { user, logoutUser, setIsAuthModalOpen } = useShop();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl text-center max-w-md w-full shadow-lg border border-gray-100">
          <div className="w-16 h-16 rounded-full bg-red-50 text-[#ed1c24] flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-gray-900 mb-2">Login to your Target Mobiles Account</h2>
          <p className="text-xs text-gray-500 mb-6">
            View your order history, track live shipments, and manage saved delivery addresses.
          </p>
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="w-full py-3.5 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-red-500/20 active:scale-95"
          >
            Login / Sign Up
          </button>
        </div>
      </div>
    );
  }

  const sampleOrders = [
    {
      id: "TGT-894721",
      date: "02 Nov 2026",
      status: "Out for Delivery",
      total: 899,
      item: "Target TS-301 Wireless Earbuds - Midnight Black"
    },
    {
      id: "TGT-716492",
      date: "14 Oct 2026",
      status: "Delivered",
      total: 1499,
      item: "Target SW-28 Smart Watch - Metallic Grey"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50/70 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Profile Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm mb-8 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-black text-white flex items-center justify-center font-black text-2xl shadow-md">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <h1 className="text-xl font-black text-gray-900">{user.name}</h1>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  ★ Target VIP Member
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{user.contact}</p>
              <p className="text-[11px] text-gray-400 mt-1">Target Member Since {user.joinedAt || '2026'}</p>
            </div>
          </div>

          <button
            onClick={logoutUser}
            className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 hover:border-red-400 hover:text-red-600 rounded-xl text-xs font-bold text-gray-600 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Order History */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm mb-8">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
            <h2 className="text-base font-black text-gray-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-[#ed1c24]" />
              <span>Your Orders ({sampleOrders.length})</span>
            </h2>
            <Link to="/pages/track-order" className="text-xs font-bold text-[#ed1c24] hover:underline">
              Track Any Order →
            </Link>
          </div>

          <div className="space-y-4">
            {sampleOrders.map((ord) => (
              <div key={ord.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-gray-900">{ord.id}</span>
                    <span className="text-[10px] text-gray-400">• {ord.date}</span>
                  </div>
                  <p className="font-bold text-xs text-gray-800 mt-1">{ord.item}</p>
                  <p className="text-xs font-black text-black mt-0.5">₹{ord.total.toLocaleString('en-IN')}</p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                    ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    ● {ord.status}
                  </span>
                  <Link
                    to="/pages/track-order"
                    className="px-3.5 py-1.5 bg-black hover:bg-neutral-800 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Track
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Shortcuts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/pages/support"
            className="p-5 rounded-3xl bg-white border border-gray-100 shadow-sm hover:border-gray-300 flex items-center justify-between group transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-[#ed1c24] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-gray-900">Warranty & Repairs</h3>
                <p className="text-[11px] text-gray-400">Claim 1-year product warranty</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/pages/support"
            className="p-5 rounded-3xl bg-white border border-gray-100 shadow-sm hover:border-gray-300 flex items-center justify-between group transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-gray-900">Service Centers</h3>
                <p className="text-[11px] text-gray-400">Locate official care hubs</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </div>
  );
};
