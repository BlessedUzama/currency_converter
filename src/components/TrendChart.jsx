import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const TrendChart = ({ from, to, liveRate }) => {
  const [allData, setAllData] = useState([]);
  const [displayData, setDisplayData] = useState([]);
  const [range, setRange] = useState(24);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(
          "https://exchanger-api-server.onrender.com/api/history/all",
        );
        const data = await response.json();

        const formatted = data.map((entry) => {
          const fromRateInUSD = entry.rates[from] || 1;
          const toRateInUSD = entry.rates[to] || 0;
          const crossRate = toRateInUSD / fromRateInUSD;

          return {
            time: entry.time,
            rate: crossRate,
          };
        });

        if (liveRate) {
          formatted.push({
            time: "Now",
            rate: parseFloat(liveRate),
          });
        }

        setAllData(formatted);
        setLoading(false);
      } catch (error) {
        console.error("Chart fetch error:", error);
        setLoading(false);
      }
    };

    fetchHistory();
  }, [from, to, liveRate]);

  useEffect(() => {
    if (allData.length > 0) {
      setDisplayData(allData.slice(-range));
    }
  }, [range, allData]);

  // SKELETON LOADER
  if (loading)
    return (
      <div className="w-full h-64 mt-8 bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-700 border-t-blue-500 animate-spin"></div>
        <span className="text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em]">
          Building Market Visualization
        </span>
      </div>
    );

  if (allData.length < 2)
    return (
      <div className="h-40 flex items-center justify-center text-xs text-slate-500 italic">
        Waiting for market movement...
      </div>
    );

  return (
    <div className="w-full h-64 mt-8 p-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden transition-all animate-in fade-in duration-1000">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          {from} / {to} History
        </h4>

        <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1 rounded-xl">
          {[6, 12, 24].map((hr) => (
            <button
              key={hr}
              onClick={() => setRange(hr)}
              className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all ${
                range === hr
                  ? "bg-white dark:bg-slate-700 text-blue-600 shadow-sm"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              {hr}H
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height="70%">
        <AreaChart
          data={displayData}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e2e8f0"
            className="dark:stroke-slate-800/50"
          />
          <XAxis dataKey="time" hide={true} />
          <YAxis
            domain={[
              (dataMin) => dataMin * 0.995,
              (dataMax) => dataMax * 1.005,
            ]}
            hide={true}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "none",
              borderRadius: "12px",
              fontSize: "11px",
              color: "#fff",
            }}
            itemStyle={{ color: "#60a5fa", fontWeight: "bold" }}
            cursor={{
              stroke: "#3b82f6",
              strokeWidth: 1,
              strokeDasharray: "5 5",
            }}
          />
          <Area
            type="monotone"
            dataKey="rate"
            stroke="#3b82f6"
            strokeWidth={3}
            fill="url(#colorRate)"
            animationDuration={1500}
            baseLine="dataMin"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
