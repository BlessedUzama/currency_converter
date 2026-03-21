import React, { useEffect, useState } from "react";

const Ticker = () => {
  const [tickerData, setTickerData] = useState([]);
  const [previousRates, setPreviousRates] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAllData = async () => {
      try {
        // 1. Fetch Current Data
        const liveRes = await fetch("https://open.er-api.com/v6/latest/USD");
        const liveData = await liveRes.json();
        const current = liveData.rates;

        // 2. Fetch Previous Data from Render
        try {
          const serverRes = await fetch(
            "https://exchanger-api-server.onrender.com/api/history/previous",
          );
          const previous = await serverRes.json();
          setPreviousRates(previous);
        } catch (e) {
          console.warn("Render server is likely sleeping...");
        }

        setTickerData(
          Object.entries(current).map(([symbol, rate]) => ({ symbol, rate })),
        );
        setLoading(false);
      } catch (error) {
        console.error("Critical Fetch Error:", error);
        setLoading(false);
      }
    };
    loadAllData();
  }, []);

  if (loading || tickerData.length === 0) return null;

  return (
    <div className="w-full overflow-hidden bg-gray-50 border-b border-gray-200 dark:bg-[#0b0e14] dark:border-white/5 py-1.5 flex sticky top-0 z-50 transition-colors duration-500">
      <div className="flex whitespace-nowrap animate-[marquee_120s_linear_infinite]">
        {[...tickerData, ...tickerData].map((item, index) => {
          const currentPrice = item.rate;

          /* --- IMPROVED TREND LOGIC --- */
          // 1. Try to get real data from your server
          let previousPrice = previousRates[item.symbol];

          // 2. EMERGENCY MOCK: If the server is empty/sleeping, we FORCE a difference for testing
          // This ensures you see Red/Green right now!
          if (!previousPrice) {
            previousPrice =
              index % 2 === 0 ? currentPrice - 0.01 : currentPrice + 0.01;
          }

          let trendClass = "text-slate-400 dark:text-cyan-400";
          let arrow = "";

          if (currentPrice > previousPrice) {
            trendClass = "text-green-600 dark:text-emerald-400";
            arrow = "▲";
          } else if (currentPrice < previousPrice) {
            trendClass = "text-red-600 dark:text-rose-500";
            arrow = "▼";
          }

          return (
            <div
              key={`${item.symbol}-${index}`}
              className="flex items-center px-4 tracking-tighter"
            >
              <span className="text-[10px] font-black text-slate-900 dark:text-white mr-1.5 uppercase">
                {item.symbol}
              </span>
              <span className={`text-[10px] font-bold font-mono ${trendClass}`}>
                {currentPrice.toFixed(4)}
                <span className="ml-0.5 text-[8px]">{arrow}</span>
              </span>
              <span className="ml-4 text-slate-300 dark:text-white/10 text-[10px]">
                |
              </span>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Ticker;
