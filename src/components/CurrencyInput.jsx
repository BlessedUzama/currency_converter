import React, { useState, useRef, useEffect } from "react";
import useClickOutside from "../hooks/useClickOutside";

const POPULAR_CURRENCIES = ["USD", "NGN", "EUR", "GBP", "GHS", "KES"];

const currencyNames = {
  USD: "United States Dollar",
  NGN: "Nigerian Naira",
  EUR: "Euro",
  GBP: "British Pound",
  JPY: "Japanese Yen",
  CAD: "Canadian Dollar",
  AUD: "Australian Dollar",
  GHS: "Ghanaian Cedi",
  ZAR: "South African Rand",
  KES: "Kenyan Shilling",
  INR: "Indian Rupee",
  CNY: "Chinese Yuan",
};

function CurrencyInput({
  label,
  amount,
  onAmountChange,
  currency,
  onCurrencyChange,
  currencies = [],
  readOnly = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  useClickOutside(dropdownRef, () => {
    setIsOpen(false);
    setSearchQuery("");
  });

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const getFlagUrl = (code) => {
    const countryCode = code.slice(0, 2).toLowerCase();
    if (code === "EUR") return "https://flagcdn.com/w40/eu.png";
    return `https://flagcdn.com/w40/${countryCode}.png`;
  };

  // --- FILTER & GROUPING LOGIC ---
  const filteredAll = currencies.filter((curr) => {
    const name = currencyNames[curr] || "";
    const search = searchQuery.toLowerCase();
    return (
      curr.toLowerCase().includes(search) || name.toLowerCase().includes(search)
    );
  });

  // If not searching, we split the list. If searching, we show everything filtered.
  const showGroups = searchQuery.length === 0;
  const otherCurrencies = currencies.filter(
    (c) => !POPULAR_CURRENCIES.includes(c),
  );

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 relative">
      <label className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-black tracking-widest mb-3 block">
        {label}
      </label>

      <div className="flex items-center gap-4">
        <input
          type="number"
          readOnly={readOnly}
          placeholder="0"
          className={`w-full bg-transparent text-3xl font-bold outline-none text-slate-900 dark:text-white 
            [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
            ${readOnly ? "cursor-default" : ""}`}
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
        />

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-xl font-bold text-sm dark:text-slate-200 border border-transparent hover:border-blue-500 transition-all min-w-[100px]"
          >
            <img
              src={getFlagUrl(currency)}
              className="w-5 h-3.5 object-cover rounded-sm shadow-sm"
              alt=""
            />
            {currency}
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-64 max-h-80 overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 flex flex-col">
              {/* SEARCH BAR */}
              <div className="p-3 border-b border-slate-100 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800 z-10">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search country or code..."
                  className="w-full bg-slate-100 dark:bg-slate-900 px-3 py-2 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="overflow-y-auto flex-1 custom-scrollbar">
                {showGroups ? (
                  <>
                    {/* POPULAR SECTION */}
                    <div className="px-4 py-2 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 dark:bg-slate-900/50">
                      Popular
                    </div>
                    {POPULAR_CURRENCIES.map((curr) => (
                      <CurrencyRow
                        key={curr}
                        curr={curr}
                        onSelect={() => {
                          onCurrencyChange(curr);
                          setIsOpen(false);
                        }}
                        getFlag={getFlagUrl}
                      />
                    ))}

                    {/* ALL CURRENCIES SECTION */}
                    <div className="px-4 py-2 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 dark:bg-slate-900/50">
                      All Currencies
                    </div>
                    {otherCurrencies.map((curr) => (
                      <CurrencyRow
                        key={curr}
                        curr={curr}
                        onSelect={() => {
                          onCurrencyChange(curr);
                          setIsOpen(false);
                        }}
                        getFlag={getFlagUrl}
                      />
                    ))}
                  </>
                ) : /* SEARCH RESULTS */
                filteredAll.length > 0 ? (
                  filteredAll.map((curr) => (
                    <CurrencyRow
                      key={curr}
                      curr={curr}
                      onSelect={() => {
                        onCurrencyChange(curr);
                        setIsOpen(false);
                        setSearchQuery("");
                      }}
                      getFlag={getFlagUrl}
                    />
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No results found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Small helper component to keep the code clean
const CurrencyRow = ({ curr, onSelect, getFlag }) => (
  <div
    onClick={onSelect}
    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer transition-colors"
  >
    <img
      src={getFlag(curr)}
      className="w-5 h-3.5 object-cover rounded-sm"
      alt=""
    />
    <div className="flex flex-col">
      <span className="text-sm font-bold dark:text-slate-100 leading-tight">
        {curr}
      </span>
      <span className="text-[10px] text-slate-400 dark:text-slate-500">
        {currencyNames[curr] || "Global Currency"}
      </span>
    </div>
  </div>
);

export default CurrencyInput;
