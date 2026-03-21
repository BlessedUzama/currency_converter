import { useState, useEffect } from "react";
import { Sun, Moon, Save, ArrowDownUp } from "lucide-react";
import CurrencyInput from "./components/CurrencyInput";
import useCurrencyData from "./hooks/useCurrencyData";
import Ticker from "./components/Ticker";
import TrendChart from "./components/TrendChart";

function App() {
  // --- 1. THEME STATE ---
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme_pref");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // --- 2. CONVERTER STATE ---
  // Using a string "1" prevents the "0135" bug and allows empty inputs
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("NGN");

  // --- 3. PERSISTENCE (History) ---
  const [saved, setSaved] = useState(() => {
    const local = localStorage.getItem("currency_saves");
    return local ? JSON.parse(local) : [];
  });

  // --- 4. DATA FETCHING & CALCULATION ---
  const { rates = {} } = useCurrencyData(from);

  // Safety: parseFloat handles the string, || 0 prevents "NaN" if input is empty
  const exchangeRate = rates[to] || 0;
  const convertedAmount = ((parseFloat(amount) || 0) * exchangeRate).toFixed(2);

  // --- 5. ENGINES (Theme & LocalStorage) ---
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
    // Only save if it's a new unique conversion
    if (!saved.includes(entry)) {
      setSaved([entry, ...saved].slice(0, 10)); // Keep only last 10
    }
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-500">
      {/* 1. Market Ticker (Independent) */}
      <Ticker />

      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          {/* 2. Header */}
          <header className="flex justify-between items-center mb-10">
            <h1 className="text-xl font-black tracking-tighter uppercase">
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

          {/* 3. Main Converter Card */}
          <div className="space-y-4 relative">
            <CurrencyInput
              label="From"
              amount={amount}
              onAmountChange={setAmount}
              currency={from}
              onCurrencyChange={setFrom}
              currencies={Object.keys(rates)}
            />

            {/* Swap Button Container */}
            <div className="flex justify-center -my-6 relative z-10">
              <button
                onClick={handleSwap}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-full shadow-lg text-blue-600 hover:rotate-180 hover:scale-110 active:scale-90 transition-all duration-500"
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

          {/* 4. Action Buttons */}
          <button
            onClick={handleSave}
            disabled={!parseFloat(amount)}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
          >
            <Save size={18} /> Save Conversion
          </button>

          {/* 5. Trend Chart (Data-Driven) */}
          <TrendChart from={from} to={to} />

          {/* 6. History Section */}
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
                    className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 text-xs font-mono flex justify-between items-center"
                  >
                    <span>{item}</span>
                    <span className="text-[9px] text-slate-300 dark:text-slate-700">
                      SAVED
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
