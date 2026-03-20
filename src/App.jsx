import { useState, useEffect } from "react";
import { Sun, Moon, Save, ArrowDownUp } from "lucide-react";
import CurrencyInput from "./components/CurrencyInput";
import useCurrencyData from "./hooks/useCurrencyData";
import Ticker from "./components/Ticker";

function App() {
  // --- 1. THEME STATE (System Default) ---
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme_pref");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // --- 2. CONVERTER STATE ---
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("NGN");

  // --- 3. PERSISTENCE STATES (History & Trends) ---
  const [saved, setSaved] = useState(() => {
    const local = localStorage.getItem("currency_saves");
    return local ? JSON.parse(local) : [];
  });

  const [prevRates, setPrevRates] = useState(() => {
    const localPrev = localStorage.getItem("currency_trends");
    return localPrev ? JSON.parse(localPrev) : {};
  });

  // --- 4. DATA FETCHING ---
  const { rates = {} } = useCurrencyData(from);
  const convertedAmount = rates[to] ? (amount * rates[to]).toFixed(2) : 0;

  // --- 5. TREND ENGINE (Red/Green Logic) ---
  useEffect(() => {
    if (rates && Object.keys(rates).length > 0) {
      // Check if the data has actually changed before updating the snapshot
      const currentRatesString = JSON.stringify(rates);
      const lastSavedRates = localStorage.getItem("currency_trends");

      if (currentRatesString !== lastSavedRates) {
        // keep the OLD rates in state for the Ticker to compare against
        // then save the NEW rates to LocalStorage for the NEXT session
        localStorage.setItem("currency_trends", currentRatesString);
      }
    }
  }, [rates]);

  // --- 6. THEME & HISTORY ENGINES ---
  useEffect(() => {
    const root = window.document.documentElement;
    isDarkMode ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("theme_pref", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem("currency_saves", JSON.stringify(saved));
  }, [saved]);

  const handleSave = () => {
    const entry = `${amount} ${from} = ${convertedAmount} ${to}`;
    if (!saved.includes(entry)) setSaved([entry, ...saved]);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-300">
      <Ticker rates={rates} previousRates={prevRates} />

      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <header className="flex justify-between items-center mb-10">
            <h1 className="text-xl font-black tracking-tighter uppercase">
              CURRENCY.IO
            </h1>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </header>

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
                onClick={() => {
                  setFrom(to);
                  setTo(from);
                }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-full shadow-md text-blue-600 hover:scale-110 active:scale-90 transition-all"
              >
                <ArrowDownUp size={16} />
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
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
          >
            <Save size={18} /> Save Conversion
          </button>

          {saved.length > 0 && (
            <div className="mt-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="flex justify-between items-center mb-4 px-1">
                <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  History
                </h3>
                <button
                  onClick={() => setSaved([])}
                  className="text-[10px] text-red-500 font-bold uppercase hover:underline"
                >
                  Clear
                </button>
              </div>
              <div className="space-y-2">
                {saved.map((item, i) => (
                  <div
                    key={i}
                    className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 text-xs font-mono"
                  >
                    {item}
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
