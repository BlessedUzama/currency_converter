import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/80 dark:bg-slate-950/90 backdrop-blur-md transition-all duration-500">
      <div className="relative flex items-center justify-center">
        {/* The Outer Spinning Ring */}
        <div className="w-16 h-16 border-4 border-blue-600/10 border-t-blue-600 rounded-full animate-spin"></div>

        {/* The Inner Pulsing Logo */}
        <div className="absolute text-[10px] font-black tracking-tighter uppercase italic text-blue-600 animate-pulse">
          IO
        </div>
      </div>
      <p className="mt-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500 animate-pulse">
        Synchronizing Markets
      </p>
    </div>
  );
};

export default Loader;
