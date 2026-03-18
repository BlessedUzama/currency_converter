import React from "react";

function CurrencyInput({
  label,
  amount,
  onAmountChange,
  currency,
  onCurrencyChange,
  currencies = [],
  readOnly = false,
}) {
  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
      <label className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-black tracking-widest mb-3 block">
        {label}
      </label>
      <div className="flex items-center gap-4">
        <input
          type="number"
          readOnly={readOnly}
          className={`w-full bg-transparent text-3xl font-bold outline-none text-slate-900 dark:text-white ${readOnly ? "cursor-default" : ""}`}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
        <select
          className="bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-xl font-bold text-sm dark:text-slate-200 cursor-pointer outline-none border border-transparent focus:border-blue-500 transition-all"
          value={currency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currencies.map((curr) => (
            <option key={curr} value={curr}>
              {curr}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default CurrencyInput;
