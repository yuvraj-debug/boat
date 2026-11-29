import React, { useState } from 'react';
import { X, Smartphone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { SITE_DATA } from '../../data/siteData';

export const AuthModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, loginUser } = useShop();
  const [step, setStep] = useState(1); // 1: phone, 2: otp
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [error, setError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    if (enteredOtp.length < 4) {
      setError('Please enter the 4-digit verification code');
      return;
    }
    loginUser(`+91 ${phone}`, name.trim() || 'Target Member');
    setStep(1);
    setPhone('');
    setName('');
    setOtp(['', '', '', '']);
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) value = value[0];
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setIsAuthModalOpen(false)}
      />

      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 z-10 animate-scaleIn">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-neutral-900 to-black p-6 text-white text-center relative">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 p-1 rounded-full text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img 
            src={SITE_DATA.logos.white} 
            alt="Target Mobiles" 
            className="h-8 mx-auto mb-3 object-contain"
          />
          <h3 className="text-lg font-black tracking-tight">
            {step === 1 ? 'Login to Target Mobiles' : 'Verify Your Number'}
          </h3>
          <p className="text-xs text-neutral-400 mt-1">
            {step === 1 ? 'Please enter your mobile number to login or register' : `We sent an SMS with a 4-digit OTP to +91 ${phone}`}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-medium">
              {error}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aman Gupta"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Mobile Number
                </label>
                <div className="flex rounded-xl overflow-hidden border border-gray-200 bg-gray-50 focus-within:border-[#ed1c24] focus-within:bg-white">
                  <span className="px-3 py-3 text-sm font-bold text-gray-500 bg-gray-100 border-r border-gray-200 flex items-center">
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="98765 43210"
                    required
                    className="w-full px-4 py-3 text-sm font-bold text-gray-900 bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#ed1c24] hover:bg-red-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-red-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Continue</span>
              </button>

              <div className="pt-2 text-center">
                <p className="text-[11px] text-gray-500">
                  By continuing, you agree to Target Mobiles' <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider text-center mb-3">
                  Enter 4-Digit OTP
                </label>
                <div className="flex justify-center gap-3">
                  {[0, 1, 2, 3].map((idx) => (
                    <input
                      key={idx}
                      id={`otp-${idx}`}
                      type="text"
                      maxLength={1}
                      value={otp[idx]}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      className="w-12 h-14 text-center text-xl font-black bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#ed1c24] focus:bg-white"
                    />
                  ))}
                </div>
                <p className="text-[11px] text-gray-400 text-center mt-2">
                  (Tip: Enter any 4 numbers, e.g. 1 2 3 4)
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-black hover:bg-neutral-800 text-white font-extrabold text-sm rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Verify & Login</span>
              </button>

              <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="font-semibold text-gray-700 hover:underline"
                >
                  ← Edit Number
                </button>
                <button
                  type="button"
                  onClick={() => setOtp(['1', '2', '3', '4'])}
                  className="font-bold text-[#ed1c24] hover:underline"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}

          {/* Secure Trust Badge */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-[11px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>100% Safe & Secure Login</span>
          </div>

        </div>
      </div>
    </div>
  );
};
