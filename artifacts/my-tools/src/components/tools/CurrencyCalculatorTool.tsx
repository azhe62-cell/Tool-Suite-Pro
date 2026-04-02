import { useState, useEffect } from "react";
import { ArrowLeftRight, RefreshCw, AlertCircle, TrendingUp } from "lucide-react";

// Major currency list with flags
const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
  { code: "CAD", name: "Canadian Dollar", symbol: "CA$", flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr", flag: "🇨🇭" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "MXN", name: "Mexican Peso", symbol: "MX$", flag: "🇲🇽" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", flag: "🇧🇷" },
  { code: "KRW", name: "South Korean Won", symbol: "₩", flag: "🇰🇷" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$", flag: "🇭🇰" },
  { code: "SEK", name: "Swedish Krona", symbol: "kr", flag: "🇸🇪" },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr", flag: "🇳🇴" },
  { code: "TRY", name: "Turkish Lira", symbol: "₺", flag: "🇹🇷" },
  { code: "ZAR", name: "South African Rand", symbol: "R", flag: "🇿🇦" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", flag: "🇦🇪" },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼", flag: "🇸🇦" },
];

export function CurrencyCalculatorTool() {
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [result, setResult] = useState<number | null>(null);
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  async function fetchRate(from: string, to: string) {
    setLoading(true);
    setError("");
    try {
      // Uses the free open-source Frankfurter API (no API key required)
      const res = await fetch(`https://api.frankfurter.app/latest?from=${from}&to=${to}`);
      if (!res.ok) throw new Error("Failed to fetch rates");
      const data = await res.json();
      const fetchedRate = data.rates[to];
      setRate(fetchedRate);
      setLastUpdated(data.date);
      return fetchedRate;
    } catch {
      setError("Could not fetch live rates. Please check your connection.");
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function handleConvert() {
    const num = parseFloat(amount);
    if (!amount || isNaN(num) || num < 0) {
      setError("Please enter a valid positive number.");
      return;
    }
    if (fromCurrency === toCurrency) {
      setResult(num);
      setRate(1);
      setLastUpdated(new Date().toISOString().split("T")[0]);
      return;
    }
    const fetchedRate = await fetchRate(fromCurrency, toCurrency);
    if (fetchedRate) setResult(num * fetchedRate);
  }

  // Swap the two currencies
  function handleSwap() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult(null);
    setRate(null);
  }

  const fromInfo = CURRENCIES.find((c) => c.code === fromCurrency);
  const toInfo = CURRENCIES.find((c) => c.code === toCurrency);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-green-500/15 border border-green-500/25 flex items-center justify-center">
          <TrendingUp size={20} className="text-green-400" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Currency Calculator</h2>
          <p className="text-sm text-muted-foreground">Live exchange rates via Frankfurter API</p>
        </div>
      </div>

      {/* Input card */}
      <div className="tool-card rounded-2xl bg-card p-6 space-y-4">
        {/* Amount input */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Amount</label>
          <input
            type="number"
            value={amount}
            min="0"
            onChange={(e) => {
              setAmount(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleConvert()}
            placeholder="Enter amount..."
            className={`w-full px-4 py-3 rounded-xl bg-background border text-foreground text-sm
              focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/60
              transition-all duration-200 [appearance:textfield]
              ${error ? "border-destructive/70" : "border-input"}`}
          />
        </div>

        {/* Currency pair selector */}
        <div className="flex items-center gap-2">
          {/* From */}
          <div className="flex-1">
            <label className="block text-xs text-muted-foreground mb-1.5">From</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-background border border-input text-foreground text-sm
                focus:outline-none focus:ring-2 focus:ring-green-500/50 cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Swap button */}
          <button
            onClick={handleSwap}
            className="mt-5 w-9 h-9 rounded-xl bg-secondary hover:bg-secondary/80 border border-border
              flex items-center justify-center text-muted-foreground hover:text-foreground
              active:scale-90 transition-all duration-200 cursor-pointer flex-shrink-0"
          >
            <ArrowLeftRight size={15} />
          </button>

          {/* To */}
          <div className="flex-1">
            <label className="block text-xs text-muted-foreground mb-1.5">To</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-background border border-input text-foreground text-sm
                focus:outline-none focus:ring-2 focus:ring-green-500/50 cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-destructive text-sm animate-in fade-in duration-200">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        <button
          onClick={handleConvert}
          disabled={loading}
          className="w-full py-3 rounded-xl font-medium text-sm text-white
            bg-green-600 hover:bg-green-500 disabled:opacity-60 disabled:cursor-not-allowed
            active:scale-[0.98] transition-all duration-200 cursor-pointer
            shadow-lg shadow-green-600/20 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <RefreshCw size={15} className="animate-spin" />
              Fetching rates...
            </>
          ) : (
            "Convert"
          )}
        </button>
      </div>

      {/* Result */}
      {result !== null && !loading && (
        <div className="tool-card rounded-2xl bg-card p-6 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Result</h3>

          {/* Main conversion result */}
          <div className="bg-background rounded-xl p-5 border border-border text-center">
            <p className="text-sm text-muted-foreground mb-1">
              {parseFloat(amount).toLocaleString()} {fromInfo?.name}
            </p>
            <p className="text-3xl font-bold text-green-400">
              {toInfo?.symbol}{result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
            </p>
            <p className="text-sm text-foreground mt-1">{toInfo?.name}</p>
          </div>

          {/* Exchange rate info */}
          {rate !== null && (
            <div className="flex items-center justify-between text-sm bg-background rounded-xl px-4 py-3 border border-border">
              <span className="text-muted-foreground">Exchange rate</span>
              <span className="text-foreground font-medium">
                1 {fromCurrency} = {rate.toFixed(6)} {toCurrency}
              </span>
            </div>
          )}

          {lastUpdated && (
            <p className="text-xs text-center text-muted-foreground/60">
              Rates as of {lastUpdated}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
