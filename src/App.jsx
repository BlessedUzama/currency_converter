import { useState, useEffect } from "react";
import { Sun, Moon, Save, ArrowDownUp } from "lucide-react";
import CurrencyInput from "./components/CurrencyInput";
import useCurrencyData from "./hooks/useCurrencyData";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("NGN");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme_pref");
    if (saved) return saved === "dark";

    // This is the direct check for your Windows/Mac/Linux theme
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [saved, setSaved] = useState(() => {
    const local = localStorage.getItem("currency_saves");
    return local ? JSON.parse(local) : [];
  });

  const { rates } = useCurrencyData(from);
  const convertedAmount = rates[to] ? (amount * rates[to]).toFixed(2) : 0;

  
  useEffect(() => {
    const root = window.document.documentElement;

    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme_pref", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme_pref", "light");
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem("currency_saves", JSON.stringify(saved));
  }, [saved]);

  const handleSave = () => {
    const entry = `${amount} ${from} = ${convertedAmount} ${to}`;
    if (!saved.includes(entry)) setSaved([entry, ...saved]);
  };

  const swapCurrencies = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    // The main wrapper uses 'bg-white' for light and 'dark:bg-slate-950' for dark
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex justify-center p-6 sm:p-12 transition-colors duration-300">
      <div className="w-full max-w-md">
        {/* Header Section */}
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-xl font-black tracking-tighter">CURRENCY.IO</h1>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm cursor-pointer"
          >
            {isDarkMode ? (
              <Sun size={20}  />
            ) : (
              <Moon size={20}  />
            )}
          </button>
        </header>

        {/* Converter Inputs */}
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
              onClick={swapCurrencies}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-full shadow-md hover:scale-110 active:scale-95 transition-all"
            >
              <ArrowDownUp size={16} className="text-blue-600" />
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

        {/* Action Button */}
        <button
          onClick={handleSave}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
        >
          <Save size={18} /> Save Conversion
        </button>

        {/* History List */}
        {saved.length > 0 && (
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-4">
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
                  className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 text-xs font-mono shadow-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
