import React, { useState } from 'react';
import { Briefcase, Gift, CheckCircle2, ShieldCheck, FileCheck, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CorporatePage = () => {
  const { showToast } = useShop();
  const [form, setForm] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    quantity: '50-100',
    productCategory: 'Earbuds',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Inquiry received! Our Corporate Accounts team will contact you within 2 hours.");
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-neutral-900 to-black text-white p-8 sm:p-12 rounded-3xl mb-12 border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-black uppercase tracking-widest text-[#ed1c24] mb-2 block">
              Target Mobiles B2B & Distribution Network
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              We Are Looking For Distributors — Ask Me How?
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2 leading-relaxed">
              Partner with India's leading mobile accessories brand across 20+ states. Enjoy high retail margins, direct factory pricing, ready inventory from our Mumbai headquarters, and complete warranty backup.
            </p>
          </div>
          <div className="w-24 h-24 rounded-full bg-red-600/20 text-[#ed1c24] flex items-center justify-center shrink-0 border border-red-500/30">
            <Briefcase className="w-12 h-12" />
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#ed1c24] flex items-center justify-center mb-3">
              <Gift className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-gray-900 mb-1">High Margins & Direct Pricing</h3>
            <p className="text-xs text-gray-500">
              Direct factory supply for distributors, super stockists, and retailers with top-tier profit margins and quantity rebates.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-gray-900 mb-1">GST Billing & Input Tax Credit</h3>
            <p className="text-xs text-gray-500">
              Receive 100% compliant B2B tax invoices with full 18% GST credit for your business accounting and input tax benefits.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-gray-900 mb-1">Nationwide Hub Dispatch & Support</h3>
            <p className="text-xs text-gray-500">
              Express dispatch from Mumbai HQ with dedicated dealer support, retail counter display racks, and easy warranty replacement.
            </p>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-gray-900">Inquiry Submitted!</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Thank you! Our Corporate Key Account Manager will contact you with custom wholesale pricing within 2 business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 bg-black text-white text-xs font-bold rounded-xl mt-2"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-black text-gray-900 mb-1">
                Request Corporate Bulk Quote
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                Fill out the form below to receive discounted corporate quotation.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Company / Organization</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Google India Pvt Ltd"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Contact Person Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={form.contactPerson}
                      onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Official Work Email</label>
                    <input
                      type="email"
                      required
                      placeholder="corporate@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mobile / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10-digit number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Estimated Units</label>
                    <select
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                    >
                      <option value="25-50">25 to 50 Units</option>
                      <option value="50-100">50 to 100 Units</option>
                      <option value="100-500">100 to 500 Units</option>
                      <option value="500+">500+ Large Enterprise Order</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Product Category</label>
                    <select
                      value={form.productCategory}
                      onChange={(e) => setForm({ ...form, productCategory: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                    >
                      <option value="Smartwatches">Smart Watches (Target Pulse Series)</option>
                      <option value="Earbuds">True Wireless Earbuds (Target Nitro TS Series)</option>
                      <option value="Neckbands">Wireless Neckbands (Target Rocker M Series)</option>
                      <option value="Speakers">Bluetooth Speakers (Target Thunder SB Series)</option>
                      <option value="Chargers">Fast Chargers & GaN Adapters (CM Series)</option>
                      <option value="Batteries">Smart Replacement Batteries & Power Banks</option>
                      <option value="Stands">Car Stands & Mobile Mounts</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Special Requirements (e.g. Logo Printing)</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your event, occasion, custom logo requirement, or delivery deadline..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#ed1c24]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-red-500/20 active:scale-95"
                >
                  Submit Corporate Inquiry
                </button>
              </form>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
