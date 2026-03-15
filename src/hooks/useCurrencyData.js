import { useState, useEffect } from "react";

const API_KEY = import.meta.env.VITE_CURRENCY_API_KEY;
const API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/`;

const useCurrencyData = (baseCurrency) => {
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
       
        const response = await fetch(`${API_URL}${baseCurrency}`);
        const data = await response.json();

        if (data.result === "success") {
          setRates(data.conversion_rates);
        } else {
          throw new Error("Failed to fetch rates");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, [baseCurrency]); // Re-runs whenever the "From" currency changes

  return { rates, loading, error };
};

export default useCurrencyData;
