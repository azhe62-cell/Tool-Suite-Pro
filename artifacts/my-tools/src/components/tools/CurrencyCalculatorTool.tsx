import { useState } from "react";
import { ArrowLeftRight, RefreshCw, AlertCircle } from "lucide-react";

const CURRENCIES = [
  { code: "USD", name: "US Dollar",          flag: "🇺🇸" },
  { code: "EUR", name: "Euro",               flag: "🇪🇺" },
  { code: "GBP", name: "British Pound",      flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen",       flag: "🇯🇵" },
  { code: "CAD", name: "Canadian Dollar",    flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar",  flag: "🇦🇺" },
  { code: "CHF", name: "Swiss Franc",        flag: "🇨🇭" },
  { code: "CNY", name: "Chinese Yuan",       flag: "🇨🇳" },
  { code: "INR", name: "Indian Rupee",       flag: "🇮🇳" },
  { code: "MXN", name: "Mexican Peso",       flag: "🇲🇽" },
  { code: "BRL", name: "Brazilian Real",     flag: "🇧🇷" },
  { code: "KRW", name: "South Korean Won",   flag: "🇰🇷" },
  { code: "SGD", name: "Singapore Dollar",   flag: "🇸🇬" },
  { code: "HKD", name: "Hong Kong Dollar",   flag: "🇭🇰" },
  { code: "SEK", name: "Swedish Krona",      flag: "🇸🇪" },
  { code: "NOK", name: "Norwegian Krone",    flag: "🇳🇴" },
  { code: "TRY", name: "Turkish Lira",       flag: "🇹🇷" },
  { code: "ZAR", name: "South African Rand", flag: "🇿🇦" },
  { code: "AED", name: "UAE Dirham",         flag: "🇦🇪" },
  { code: "SAR", name: "Saudi Riyal",        flag: "🇸🇦" },
];

export function CurrencyCalculatorTool() {
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState<number | null>(null);
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  async function convert() {
    const num = parseFloat(amount);
    if (!amount || isNaN(num) || num < 0) { setError("Please enter a valid positive number."); return; }
    if (from === to) { setResult(num); setRate(1); setLastUpdated(new Date().toISOString().split("T")[0]); return; }
    setLoading(true); setError("");
    try {
      const res = await fetch(`https://api.frankfurter.app/latest?from=${from}&to=${to}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      const r = data.rates[to];
      setRate(r); setResult(num * r); setLastUpdated(data.date);
    } catch { setError("Could not fetch live rates. Please check your connection."); }
    finally { setLoading(false); }
  }

  function swap() { setFrom(to); setTo(from); setResult(null); setRate(null); }

  const toInfo = CURRENCIES.find(c => c.code === to);
  const fromInfo = CURRENCIES.find(c => c.code === from);

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-1">Currency Calculator</h2>
        <p className="text-sm text-muted-foreground">Live exchange rates from the Frankfurter API. Supports 20 major currencies.</p>
      </div>

      <div className="pro-card p-5 space-y-4">
        {/* Amount */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Amount</label>
          <input
            type="number" min="0" value={amount}
            onChange={(e) => { setAmount(e.target.value); if (error) setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && convert()}
            placeholder="Enter amount…"
            className={`pro-input [appearance:textfield] ${error ? "error" : ""}`}
          />
        </div>

        {/* Currency pair */}
        <div className="flex items-end gap-2">
          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">From</label>
            <select value={from} onChange={e => setFrom(e.target.value)} className="pro-input cursor-pointer">
              {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code} — {c.name}</option>)}
            </select>
          </div>
          <button onClick={swap} className="w-9 h-[38px] rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors cursor-pointer flex-shrink-0 mb-[1px]">
            <ArrowLeftRight size={14} />
          </button>
          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">To</label>
            <select value={to} onChange={e => setTo(e.target.value)} className="pro-input cursor-pointer">
              {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code} — {c.name}</option>)}
            </select>
          </div>
        </div>

        {error && (
          <p className="flex items-center gap-1.5 text-xs text-destructive animate-in fade-in duration-150">
            <AlertCircle size={12} /> {error}
          </p>
        )}

        <button onClick={convert} disabled={loading} className="pro-btn" style={{ background: "hsl(152 70% 38%)", color: "#fff", boxShadow: "0 4px 16px hsl(152 70% 38% / .3)" }}>
          {loading ? <><RefreshCw size={14} className="animate-spin" /> Fetching rates…</> : "Convert"}
        </button>
      </div>

      {result !== null && !loading && (
        <div className="pro-card p-5 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-250">
          <p className="section-label">Result</p>
          <div className="bg-background rounded-xl border border-border p-5 text-center">
            <p className="text-xs text-muted-foreground mb-2">{parseFloat(amount).toLocaleString()} {fromInfo?.name}</p>
            <p className="text-4xl font-bold text-emerald-400">
              {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
            </p>
            <p className="text-sm text-foreground/70 mt-1">{toInfo?.name} ({to})</p>
          </div>
          {rate !== null && (
            <div className="result-chip">
              <span className="text-xs text-muted-foreground">Exchange rate</span>
              <span className="text-xs font-mono text-foreground">1 {from} = {rate.toFixed(6)} {to}</span>
            </div>
          )}
          {lastUpdated && <p className="text-[11px] text-center text-muted-foreground/50">Rates as of {lastUpdated}</p>}
        </div>
      )}
    </div>
  );
}
