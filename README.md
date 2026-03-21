# CURRENCY.IO — Full-Stack Currency Intelligence Tool

A high-performance, responsive currency converter and market tracker. This isn't just a calculator; it’s a data-driven dashboard that tracks historical trends, provides live market tickers, and offers a premium user experience.

## 🚀 Live Demo
[https://currency-converter-iota-ivory-30.vercel.app/]

---

## 🛠️ The Tech Stack
* **Frontend:** React (Vite), Tailwind CSS, Headless UI logic.
* **Backend:** Python (Flask) deployed on Render.
* **Database:** PostgreSQL (Aiven) for time-series currency data.
* **Charts:** Recharts for interactive data visualization.
* **Icons/UI:** Lucide-React & FlagCDN.
* **API:** ExchangeRate-API (V6).

---

## 🌟 Key Features

### 1. Live Market Ticker
* Continuous horizontal marquee showing real-time rates for **50+ global currencies**.
* **Smart Trend Indicators:** Automatically compares current prices against database history to show "Up/Down" (Red/Green) status.

### 2. Advanced Conversion Engine
* **Instant Swap:** One-click inversion of "From" and "To" currencies with smooth 180° rotation animations.
* **Zero-Bug Inputs:** Custom logic to prevent leading-zero errors and browser-default "spinner" arrows.
* **Smart Fallbacks:** Implemented `parseFloat` error handling to ensure the UI never crashes on empty inputs.

### 3. Premium Custom Dropdown
* **Search-by-Country:** Users can search by currency code (USD) or country name (e.g., "United States").
* **Smart Grouping:** "Popular" currencies are pinned to the top for faster UX.
* **Visual Context:** Integrated 160+ dynamic flag icons via FlagCDN.

### 4. 24H Trend Analysis (The "Pro" Logic)
* **Cross-Currency Calculation:** Since the database stores history relative to USD, I implemented a cross-currency algorithm: `(USD/Target) / (USD/Base)` to accurately graph any pair (e.g., GBP/NGN) without needing extra API calls.
* **Real-Time Stitching:** The chart dynamically "stitches" the 100% live API rate onto the end of the historical database line for perfect accuracy.

### 5. Persistence & Theme Engine
* **Dual Mode:** Full Tailwind Dark/Light mode support with system-preference detection.
* **Conversion History:** Saves recent conversions to `localStorage` for quick reference.

---

## 🧠 Technical Challenges Solved

> **Challenge:** Most free APIs do not provide historical data or time-series charts for free.
> 
> **Solution:** I engineered a custom Python backend with a Cron job that "scrapes" and saves rates to a PostgreSQL database every hour. I then built a Flask API to serve this data to the React frontend, effectively building a custom historical data provider for the application.

---

## ⚙️ Setup & Installation

1.  **Clone the repo:** `git clone git@github.com:BlessedUzama/CURRENCY.IO.git`
2.  **Install dependencies:** `npm install`
3.  **Environment Variables:** Create a `.env` file in the root and add your API key:  
    `VITE_CURRENCY_API_KEY=your_key_here`
4.  **Run Development:** `npm run dev`

---

### Contact & Portfolio
**Uzama Enoma Blessed ** *Frontend Developer* [https://my-portfolio-xi-eight-nv8lv5a7vm.vercel.app/]