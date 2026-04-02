import { useState } from "react";
import { AlertCircle, Gift } from "lucide-react";

const DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

export function AgeCalculatorTool() {
  const [birthDate, setBirthDate] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    years: number; months: number; days: number;
    totalDays: number; totalMonths: number; totalHours: number;
    nextBirthday: number; dayOfWeek: string;
  } | null>(null);

  const todayStr = new Date().toISOString().split("T")[0];

  function calculate() {
    if (!birthDate) { setError("Please select your date of birth."); setResult(null); return; }
    const birth = new Date(birthDate);
    const today = new Date(); today.setHours(0,0,0,0);
    if (birth > today) { setError("Date of birth cannot be in the future."); setResult(null); return; }
    setError("");

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();
    if (days < 0) { months--; days += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); }
    if (months < 0) { years--; months += 12; }

    const totalDays = Math.floor((today.getTime() - birth.getTime()) / 86400000);
    const nextBday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday <= today) nextBday.setFullYear(today.getFullYear() + 1);

    setResult({
      years, months, days,
      totalDays,
      totalMonths: years * 12 + months,
      totalHours: totalDays * 24,
      nextBirthday: Math.ceil((nextBday.getTime() - today.getTime()) / 86400000),
      dayOfWeek: DAY_NAMES[birth.getDay()],
    });
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-1">Age Calculator</h2>
        <p className="text-sm text-muted-foreground">Find your exact age down to the day, plus total days lived and your next birthday.</p>
      </div>

      <div className="pro-card p-5 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Date of Birth</label>
          <input
            type="date"
            value={birthDate}
            max={todayStr}
            onChange={(e) => { setBirthDate(e.target.value); if (error) setError(""); }}
            className={`pro-input [color-scheme:dark] cursor-pointer ${error ? "error" : ""}`}
          />
          {error && (
            <p className="flex items-center gap-1.5 text-xs text-destructive animate-in fade-in duration-150">
              <AlertCircle size={12} /> {error}
            </p>
          )}
        </div>
        <button onClick={calculate} className="pro-btn pro-btn-primary" style={{ background: "hsl(340 80% 52%)", boxShadow: "0 4px 16px hsl(340 80% 52% / .3)" }}>
          Calculate Age
        </button>
      </div>

      {result && (
        <div className="pro-card p-5 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-250">
          {/* Big age display */}
          <div className="text-center py-6 bg-background rounded-xl border border-border">
            <p className="text-6xl font-bold gradient-text">{result.years}</p>
            <p className="text-muted-foreground text-sm mt-1">years old</p>
            <p className="text-foreground/70 text-sm mt-1">{result.months} months, {result.days} days</p>
          </div>

          {/* Detail rows */}
          <div className="space-y-0 divide-y divide-border rounded-xl border border-border overflow-hidden">
            {[
              ["Total days lived",   result.totalDays.toLocaleString()],
              ["Total months lived", result.totalMonths.toLocaleString()],
              ["Total hours lived",  result.totalHours.toLocaleString()],
              ["Born on a",          result.dayOfWeek],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between px-4 py-3 bg-background">
                <span className="text-xs text-muted-foreground">{label}</span>
                <span className="text-xs font-semibold text-foreground">{value}</span>
              </div>
            ))}
          </div>

          {/* Next birthday */}
          <div className="flex items-center gap-3 bg-primary/8 border border-primary/20 rounded-xl px-4 py-3">
            <Gift size={16} className="text-primary flex-shrink-0" />
            <p className="text-sm text-foreground">
              {result.nextBirthday === 0
                ? "🎉 Happy Birthday!"
                : <><span className="font-semibold">{result.nextBirthday} days</span> until your next birthday</>}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
