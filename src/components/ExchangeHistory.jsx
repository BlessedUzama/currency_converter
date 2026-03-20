import { useEffect, useState } from "react";

const ExchangeHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Define the function inside useEffect
    const getMyExchangeHistory = async () => {
      try {
        const response = await fetch(
          "https://exchanger-api-server.onrender.com/api/history/all",
        );
        const data = await response.json();

        // 2. Save the data to your React state
        setHistory(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching history:", error);
        setLoading(false);
      }
    };

    getMyExchangeHistory();
  }, []); // Empty array means this runs ONCE when the page loads

  if (loading) return <p>Loading market history...</p>;

  return (
    <div className="history-container">
      <h3>Historical Cross-Check</h3>
      <ul>
        {history.slice(-10).map((item, index) => (
          <li key={index}>
            {item.date} at {item.time}: <strong>{item.rate} EUR</strong>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExchangeHistory;
