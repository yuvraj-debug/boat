import React, { useState } from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  HelpCircle, 
  Phone, 
  Clock, 
  ChevronDown, 
  Search, 
  CheckCircle2,
  FileText
} from 'lucide-react';
import { SITE_DATA } from '../data/siteData';
import { useShop } from '../context/ShopContext';

export const SupportPage = () => {
  const { showToast } = useShop();
  const [activeTab, setActiveTab] = useState('warranty'); // 'warranty', 'centers', 'faqs'
  const [selectedCity, setSelectedCity] = useState('All');
  const [searchCenter, setSearchCenter] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  // Warranty form
  const [warrantyForm, setWarrantyForm] = useState({
    serialNumber: '',
    productName: '',
    purchaseDate: '',
    issue: '',
    name: '',
    phone: '',
    address: ''
  });
  const [claimSubmitted, setClaimSubmitted] = useState(false);

  const handleWarrantySubmit = (e) => {
    e.preventDefault();
    setClaimSubmitted(true);
    showToast("Warranty claim registered! Ticket #WC-89102 created.");
  };

  const cities = ['All', 'New Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'];

  const filteredCenters = SITE_DATA.serviceCenters.filter(c => {
    const matchCity = selectedCity === 'All' || c.city.toLowerCase() === selectedCity.toLowerCase();
    const matchSearch = !searchCenter.trim() || 
      c.name.toLowerCase().includes(searchCenter.toLowerCase()) || 
      c.address.toLowerCase().includes(searchCenter.toLowerCase());
    return matchCity && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50/70 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-red-50 text-[#ed1c24] flex items-center justify-center mx-auto mb-3">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Target Mobiles Care & Support Center
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-md mx-auto">
            Doorstep warranty service, official walk-in care centers, and rapid troubleshooting.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-1">
            {[
              { id: 'warranty', label: 'Register Warranty Claim', icon: ShieldCheck },
              { id: 'centers', label: 'Service Centers Locator', icon: MapPin },
              { id: 'faqs', label: 'Help & FAQs', icon: HelpCircle }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-black text-white shadow-md'
                      : 'text-gray-600 hover:text-black hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Warranty Form */}
        {activeTab === 'warranty' && (
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto">
            {claimSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-black text-gray-900">Warranty Ticket Registered!</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Ticket ID: <strong className="text-black font-mono">#WC-89102</strong>. Our courier partner will pick up the device from your address within 48 hours for free repair or replacement.
                </p>
                <button
                  onClick={() => setClaimSubmitted(false)}
                  className="px-6 py-2.5 bg-black text-white text-xs font-bold rounded-xl"
                >
                  Register Another Product
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-1">
                  1-Year Replacement Warranty Registration
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Please provide details of your product to schedule a free doorstep pickup.
                </p>

                <form onSubmit={handleWarrantySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Product Model</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Airdopes 131 or Rockerz 255"
                        value={warrantyForm.productName}
                        onChange={(e) => setWarrantyForm({ ...warrantyForm, productName: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Serial Number / SKU</label>
                      <input
                        type="text"
                        placeholder="Find on box or bill"
                        value={warrantyForm.serialNumber}
                        onChange={(e) => setWarrantyForm({ ...warrantyForm, serialNumber: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Issue Faced</label>
                    <select
                      required
                      value={warrantyForm.issue}
                      onChange={(e) => setWarrantyForm({ ...warrantyForm, issue: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                    >
                      <option value="">Select an issue...</option>
                      <option value="one_bud_not_working">One Earbud Not Playing Audio</option>
                      <option value="battery_charging">Battery / Charging Case Not Charging</option>
                      <option value="bluetooth_disconnect">Frequent Bluetooth Disconnection</option>
                      <option value="mic_sound">Microphone Not Working on Calls</option>
                      <option value="physical_driver">Driver Distorting at High Volume</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={warrantyForm.name}
                        onChange={(e) => setWarrantyForm({ ...warrantyForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        placeholder="10-digit mobile"
                        value={warrantyForm.phone}
                        onChange={(e) => setWarrantyForm({ ...warrantyForm, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Pickup Address</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Complete address with PIN code for doorstep courier pickup"
                      value={warrantyForm.address}
                      onChange={(e) => setWarrantyForm({ ...warrantyForm, address: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#ed1c24]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-red-500/20 active:scale-95"
                  >
                    Submit Warranty Claim
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Service Centers Locator */}
        {activeTab === 'centers' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar w-full md:w-auto">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                      selectedCity === city
                        ? 'bg-[#ed1c24] text-white shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchCenter}
                  onChange={(e) => setSearchCenter(e.target.value)}
                  placeholder="Search by area or street..."
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#ed1c24]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCenters.map((center, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#ed1c24] bg-red-50 px-2 py-0.5 rounded">
                        {center.city}
                      </span>
                      <h4 className="font-extrabold text-sm text-gray-900 mt-1">{center.name}</h4>
                    </div>
                    <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{center.address}</p>
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-black" /> {center.phone}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-gray-400" /> {center.timings}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: FAQs */}
        {activeTab === 'faqs' && (
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm max-w-3xl mx-auto space-y-4">
            <h3 className="text-lg font-black text-gray-900 mb-6">Frequently Asked Questions</h3>
            {SITE_DATA.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden transition-all">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-gray-900 hover:bg-gray-50"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#ed1c24]' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 text-xs text-gray-600 leading-relaxed border-t border-gray-100 bg-gray-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
