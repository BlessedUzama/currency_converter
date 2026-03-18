import { useState, useEffect } from "react";

const useCurrencyData = (baseCurrency) => {
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const API_KEY = import.meta.env.VITE_CURRENCY_API_KEY;

    // LOG 1: if the key is being read
    console.log(
      "API Key loaded:",
      API_KEY ? "Yes" : "No (Check your .env file)",
    );

    const fetchRates = async () => {
      try {
        const response = await fetch(
          `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${baseCurrency}`,
        );
        const data = await response.json();

        // LOG 2: the actual API response
        console.log("API Data received:", data);

        if (data.result === "success") {
          setRates(data.conversion_rates);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (API_KEY) fetchRates();
  }, [baseCurrency]);

  return { rates, loading };
};

export default useCurrencyData;
