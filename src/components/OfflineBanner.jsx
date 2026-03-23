import React from "react";
import { WifiOff } from "lucide-react";

const OfflineBanner = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-[110] bg-red-500 text-white py-2 flex items-center justify-center gap-3 shadow-lg animate-in slide-in-from-top duration-500">
      <WifiOff size={14} className="animate-pulse" />
      <span className="text-[10px] font-black uppercase tracking-[0.2em]">
        Connection Lost — Rates are currently frozen
      </span>
    </div>
  );
};

export default OfflineBanner;
