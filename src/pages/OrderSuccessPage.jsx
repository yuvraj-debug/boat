import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, ArrowRight, ShieldCheck, Home } from 'lucide-react';

export const OrderSuccessPage = () => {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('target_last_order');
      if (saved) {
        setOrder(JSON.parse(saved));
      } else {
        setOrder({
          orderId: `TGT-${Math.floor(100000 + Math.random() * 900000)}`,
          date: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
          items: [],
          shippingAddress: { fullName: 'Valued Customer', city: 'Mumbai', state: 'Maharashtra', phone: '9876543210' },
          paymentMethod: 'UPI',
          totalAmount: 1499
        });
      }
    } catch (e) {}
  }, []);

  return (
    <div className="min-h-screen bg-gray-50/70 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl text-center">
        
        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-inner">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <span className="text-xs font-black uppercase tracking-widest text-emerald-600 mb-1 block">
          Order Placed Successfully!
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
          Thank you for choosing Target Mobiles!
        </h1>
        <p className="text-xs text-gray-500 mt-2 max-w-sm mx-auto">
          We have received your order and dispatched confirmation to your mobile and email.
        </p>

        {/* Order Details Card */}
        {order && (
          <div className="mt-8 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-left space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200 text-xs">
              <span className="text-gray-500 font-medium">Order Number:</span>
              <strong className="font-mono text-sm text-[#ed1c24]">{order.orderId}</strong>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Order Date:</span>
              <span className="font-bold text-gray-800">{order.date}</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Payment Mode:</span>
              <span className="font-bold text-gray-800">{order.paymentMethod}</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Total Paid:</span>
              <strong className="text-sm font-black text-black">₹{order.totalAmount?.toLocaleString('en-IN')}</strong>
            </div>

            <div className="pt-3 border-t border-gray-200 flex items-center gap-2 text-xs text-emerald-700 font-bold">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Estimated Delivery: Within 2 to 3 Business Days</span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            to="/pages/track-order"
            className="flex-1 py-3.5 bg-black hover:bg-neutral-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Truck className="w-4 h-4" />
            <span>Track Order Status</span>
          </Link>
          <Link
            to="/"
            className="flex-1 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-extrabold text-xs rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
