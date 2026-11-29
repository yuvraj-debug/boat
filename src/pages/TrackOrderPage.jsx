import React, { useState } from 'react';
import { Truck, Search, CheckCircle2, Package, MapPin, Clock, ArrowRight } from 'lucide-react';

export const TrackOrderPage = () => {
  const [orderInput, setOrderInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!orderInput.trim()) return;

    setTrackedOrder({
      orderId: orderInput.toUpperCase().startsWith('TGT-') ? orderInput.toUpperCase() : `TGT-${orderInput}`,
      courier: "BlueDart Express",
      awb: `BLU${Math.floor(100000000 + Math.random() * 900000000)}`,
      destination: "Grant Road, Mumbai - 400007",
      expectedDelivery: "Friday, 7 Nov 2026",
      currentStatus: "In Transit - Out for Delivery",
      timeline: [
        { title: "Order Confirmed", desc: "Your order was received and confirmed.", time: "04 Nov, 10:30 AM", done: true },
        { title: "Packed at Target Mobiles Hub", desc: "Item inspected and securely packed at Mumbai Distribution Center.", time: "04 Nov, 03:15 PM", done: true },
        { title: "Handed over to BlueDart", desc: "Shipment dispatched via Express Air.", time: "04 Nov, 07:45 PM", done: true },
        { title: "Out for Delivery", desc: "Delivery executive is en route to your address.", time: "Today, 08:30 AM", current: true },
        { title: "Delivered", desc: "Delivered to customer with OTP verification.", time: "Expected by 05:00 PM", done: false }
      ]
    });
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-red-50 text-[#ed1c24] flex items-center justify-center mx-auto mb-3">
            <Truck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Track Your Target Mobiles Order
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Enter your Order ID or registered Mobile Number to get real-time tracking updates.
          </p>
        </div>

        {/* Tracking Search Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm mb-8">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={orderInput}
                onChange={(e) => setOrderInput(e.target.value)}
                placeholder="Enter Order ID (e.g. TGT-849201) or Mobile"
                required
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-bold uppercase focus:outline-none focus:border-[#ed1c24] focus:bg-white"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3.5 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-xs rounded-2xl transition-all shadow-lg shadow-red-500/20 active:scale-95 shrink-0"
            >
              Track Order
            </button>
          </form>

          {/* Quick Demo Fill Buttons */}
          <div className="mt-4 flex items-center gap-2 text-[11px] text-gray-400">
            <span>Try sample order:</span>
            <button
              type="button"
              onClick={() => {
                setOrderInput('TGT-894721');
              }}
              className="text-[#ed1c24] font-bold hover:underline"
            >
              TGT-894721
            </button>
          </div>
        </div>

        {/* Tracking Timeline Output */}
        {trackedOrder && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm animate-scaleIn space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-2">
              <div>
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Shipment Details</span>
                <h3 className="text-lg font-black text-gray-900">{trackedOrder.orderId}</h3>
                <p className="text-xs text-gray-500">AWB: {trackedOrder.awb} • {trackedOrder.courier}</p>
              </div>
              <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-xl text-xs font-bold self-start sm:self-auto">
                ● {trackedOrder.currentStatus}
              </div>
            </div>

            {/* Destination Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-2xl text-xs">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ed1c24] shrink-0" />
                <span className="text-gray-700"><strong>Deliver to:</strong> {trackedOrder.destination}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-gray-700"><strong>Expected by:</strong> {trackedOrder.expectedDelivery}</span>
              </div>
            </div>

            {/* Timeline Stepper */}
            <div className="pt-4 space-y-6">
              {trackedOrder.timeline.map((step, idx) => (
                <div key={idx} className="flex gap-4 relative">
                  {idx !== trackedOrder.timeline.length - 1 && (
                    <div className={`absolute left-3.5 top-7 w-0.5 h-full ${step.done ? 'bg-[#ed1c24]' : 'bg-gray-200'}`} />
                  )}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 ${
                    step.done ? 'bg-[#ed1c24] text-white shadow-sm' : step.current ? 'bg-amber-400 text-black ring-4 ring-amber-100' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {step.done ? <CheckCircle2 className="w-4 h-4" /> : <Package className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <h4 className={`text-xs font-bold ${step.current ? 'text-[#ed1c24]' : 'text-gray-900'}`}>
                        {step.title}
                      </h4>
                      <span className="text-[10px] text-gray-400">{step.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
