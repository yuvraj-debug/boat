import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = () => {
  const { toastMessage } = useShop();

  if (!toastMessage) return null;

  const { message, type } = toastMessage;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#141414] text-white px-5 py-3.5 rounded-xl shadow-2xl border border-neutral-700 animate-bounce duration-300">
      {type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
      {type === 'error' && <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />}
      {type === 'info' && <Info className="w-5 h-5 text-sky-400 shrink-0" />}
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};
