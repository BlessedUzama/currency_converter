import React, { useEffect, useState } from "react";

const Ticker = () => {
  const [tickerData, setTickerData] = useState([]);
  const [previousRates, setPreviousRates] = useState({});
  const [loading, setLoading] = useState(true);

  // SET THIS TO FALSE ONCE YOU HAVE REAL MARKET DATA MOVEMENT
  const FORCE_COLORS = true;

  useEffect(() => {
    const loadAllData = async () => {
      try {
        const liveRes = await fetch("https://open.er-api.com/v6/latest/USD");
        const liveData = await liveRes.json();

        try {
          const serverRes = await fetch(
            "https://exchanger-api-server.onrender.com/api/history/previous",
          );
          const previous = await serverRes.json();
          setPreviousRates(previous);
        } catch (e) {
          console.warn("Server waking up...");
        }

        setTickerData(
          Object.entries(liveData.rates).map(([symbol, rate]) => ({
            symbol,
            rate,
          })),
        );
        setLoading(false);
      } catch (error) {
        console.error("Fetch error:", error);
        setLoading(false);
      }
    };
    loadAllData();
  }, []);

  if (loading || tickerData.length === 0) return null;

  return (
    <div className="w-full overflow-hidden bg-gray-100/80 border-b border-gray-200 dark:bg-black/20 dark:backdrop-blur-sm dark:border-white/5 py-1.5 flex sticky top-0 z-50 transition-colors duration-500">
      <div className="flex whitespace-nowrap animate-[marquee_120s_linear_infinite]">
        {[...tickerData, ...tickerData].map((item, index) => {
          const currentPrice = item.rate;

          // MOCK LOGIC: If FORCE_COLORS is true, we fake a tiny change so you see Red/Green
          let previousPrice = previousRates[item.symbol];
          if (FORCE_COLORS && previousPrice) {
            previousPrice =
              index % 2 === 0 ? currentPrice - 0.001 : currentPrice + 0.001;
          }

          let trendClass = "text-slate-500 dark:text-cyan-400";
          let arrow = "";

          if (previousPrice) {
            if (currentPrice > previousPrice) {
              trendClass = "text-green-600 dark:text-emerald-400";
              arrow = "▲";
            } else if (currentPrice < previousPrice) {
              trendClass = "text-red-600 dark:text-rose-500";
              arrow = "▼";
            }
          }

          return (
            <div
              key={`${item.symbol}-${index}`}
              className="flex items-center px-4 tracking-tighter"
            >
              <span className="text-[10px] font-black text-slate-900 dark:text-white mr-1.5">
                {item.symbol}
              </span>
              <span className={`text-[10px] font-bold ${trendClass}`}>
                {currentPrice.toFixed(4)}
                <span className="ml-0.5 text-[8px]">{arrow}</span>
              </span>
              <span className="ml-4 text-slate-300 dark:text-white/5 text-[10px]">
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
