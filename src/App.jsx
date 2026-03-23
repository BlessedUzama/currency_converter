import { useState, useEffect } from "react";
import { Sun, Moon, Save, ArrowDownUp, CheckCircle2 } from "lucide-react";

// Components
import CurrencyInput from "./components/CurrencyInput";
import Ticker from "./components/Ticker";
import TrendChart from "./components/TrendChart";
import Loader from "./components/Loader";
import OfflineBanner from "./components/OfflineBanner";

// Hooks
import useCurrencyData from "./hooks/useCurrencyData";
import useOnlineStatus from "./hooks/useOnlineStatus";

function App() {
  // --- 1. NETWORK & THEME STATES ---
  const isOnline = useOnlineStatus();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme_pref");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // --- 2. CONVERTER & UI STATES ---
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("NGN");
  const [showToast, setShowToast] = useState(false);

  // --- 3. PERSISTENCE (History) ---
  const [saved, setSaved] = useState(() => {
    const local = localStorage.getItem("currency_saves");
    return local ? JSON.parse(local) : [];
  });

  // --- 4. DATA FETCHING ---
  const { rates = {}, loading } = useCurrencyData(from);

  const exchangeRate = rates[to] || 0;
  const convertedAmount = ((parseFloat(amount) || 0) * exchangeRate).toFixed(2);

  // --- 5. SIDE EFFECTS ---
  useEffect(() => {
    const root = window.document.documentElement;
    isDarkMode ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("theme_pref", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem("currency_saves", JSON.stringify(saved));
  }, [saved]);

  // --- 6. HANDLERS ---
  const handleSave = () => {
    const entry = `${amount} ${from} = ${convertedAmount} ${to}`;
    if (!saved.includes(entry)) {
      setSaved([entry, ...saved].slice(0, 10));

      // Trigger Success Toast
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-500 overflow-x-hidden relative">
      {/* --- A. SYSTEM OVERLAYS --- */}
      {!isOnline && <OfflineBanner />}
      {loading && <Loader />}

      {/* --- B. SUCCESS TOAST --- */}
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[120] bg-emerald-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle2 size={18} />
          <span className="text-xs font-black uppercase tracking-widest">
            Conversion Saved
          </span>
        </div>
      )}

      {/* --- C. MARKET TICKER --- */}
      <Ticker />

      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          {/* --- D. HEADER --- */}
          <header className="flex justify-between items-center mb-10">
            <h1 className="text-xl font-black tracking-tighter uppercase text-blue-600 dark:text-white">
              CURRENCY.IO
            </h1>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:scale-105 active:scale-95 transition-all"
            >
              {isDarkMode ? (
                <Sun size={20} className="text-amber-400" />
              ) : (
                <Moon size={20} className="text-slate-600" />
              )}
            </button>
          </header>

          {/* --- E. MAIN CONVERTER --- */}
          <div className="space-y-4 relative">
            <CurrencyInput
              label="From"
              amount={amount}
              onAmountChange={setAmount}
              currency={from}
              onCurrencyChange={setFrom}
              currencies={Object.keys(rates)}
            />

            <div className="flex justify-center -my-6 relative z-10">
              <button
                onClick={handleSwap}
                disabled={!isOnline}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-full shadow-lg text-blue-600 hover:rotate-180 hover:scale-110 active:scale-90 transition-all duration-500 disabled:opacity-50"
              >
                <ArrowDownUp size={18} />
              </button>
            </div>

            <CurrencyInput
              label="To"
              amount={convertedAmount}
              currency={to}
              onCurrencyChange={setTo}
              currencies={Object.keys(rates)}
              readOnly={true}
            />
          </div>

          <button
            onClick={handleSave}
            disabled={!parseFloat(amount) || loading || !isOnline}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 dark:disabled:bg-slate-800 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
          >
            <Save size={18} /> Save Conversion
          </button>

          {/* --- F. TREND CHART --- */}
          <TrendChart from={from} to={to} liveRate={rates[to]} />

          {/* --- G. HISTORY LIST --- */}
          {saved.length > 0 && (
            <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex justify-between items-center mb-4 px-1">
                <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  Recent History
                </h3>
                <button
                  onClick={() => setSaved([])}
                  className="text-[10px] text-red-500 font-bold uppercase hover:underline"
                >
                  Clear All
                </button>
              </div>
              <div className="space-y-2">
                {saved.map((item, i) => (
                  <div
                    key={i}
                    className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 text-xs font-mono flex justify-between items-center animate-in fade-in slide-in-from-left-2 duration-300"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <span>{item}</span>
                    <span className="text-[8px] text-slate-200 dark:text-slate-800 font-black uppercase">
                      Stored
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
