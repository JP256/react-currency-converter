import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <h1>Currency Converter</h1>
      <CurrencyConverter />
    </div>
  );
}

function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  //https://api.frankfurter.dev/v1/latest?amount=100&from=EUR&to=usd
  useEffect(
    function () {
      async function fetchCurrencies() {
        try {
          setIsLoading(true);
          const req = await fetch(
            `https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${from}&to=${to}`,
          );
          const data = await req.json();

          if (req.ok === true) {
            setResult(data.rates[to]);
            setIsLoading(false);
          } else throw new Error("Not found...");
        } catch (err) {
          console.log(err.message);
        }
      }
      if (amount <= 0 || from === to) {
        setResult(amount);
        return; // this way we dont even call the api
      }
      fetchCurrencies();
    },
    [amount, from, to],
  );
  return (
    <div>
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={to}
        onChange={(e) => setTo(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
        <option value="MXN">MXN</option>
      </select>
      <div>{isLoading ? "Loading" : `${result} ${to}`}</div>
    </div>
  );
}
