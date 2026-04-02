import { useState } from "react";
import { Calendar, AlertCircle, Gift, Clock } from "lucide-react";

interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalMonths: number;
  totalHours: number;
  nextBirthday: number; // days until next birthday
  dayOfWeek: string;
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border/60 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-foreground">{value}</span>
    </div>
  );
}

export function AgeCalculatorTool() {
  const [birthDate, setBirthDate] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<AgeResult | null>(null);

  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  function calculate() {
    if (!birthDate) {
      setError("Please select your date of birth.");
      setResult(null);
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (birth > today) {
      setError("Date of birth cannot be in the future.");
      setResult(null);
      return;
    }

    setError("");

    // Calculate years, months, days
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    // Total counts
    const totalDays = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;

    // Next birthday
    const nextBday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday <= today) nextBday.setFullYear(today.getFullYear() + 1);
    const nextBirthdayDays = Math.ceil((nextBday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    setResult({
      years,
      months,
      days,
      totalDays,
      totalMonths,
      totalHours,
      nextBirthday: nextBirthdayDays,
      dayOfWeek: DAY_NAMES[birth.getDay()],
    });
  }

  // Max date is today
  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-chart-4/15 border border-chart-4/25 flex items-center justify-center">
          <Calendar size={20} className="text-chart-4" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Age Calculator</h2>
          <p className="text-sm text-muted-foreground">Calculate your exact age and life stats</p>
        </div>
      </div>

      {/* Input card */}
      <div className="tool-card rounded-2xl bg-card p-6 space-y-4">
        <label className="block text-sm font-medium text-foreground">Date of birth</label>

        <input
          type="date"
          value={birthDate}
          max={todayStr}
          onChange={(e) => {
            setBirthDate(e.target.value);
            if (error) setError("");
          }}
          className={`
            w-full px-4 py-3 rounded-xl bg-background border text-foreground text-sm
            focus:outline-none focus:ring-2 focus:ring-chart-4/50 focus:border-chart-4/60
            transition-all duration-200 cursor-pointer
            [color-scheme:dark]
            ${error ? "border-destructive/70" : "border-input"}
          `}
        />

        {error && (
          <div className="flex items-center gap-2 text-destructive text-sm animate-in fade-in duration-200">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        <button
          onClick={calculate}
          className="w-full py-3 rounded-xl font-medium text-sm text-primary-foreground
            bg-chart-4 hover:bg-chart-4/85 active:scale-[0.98]
            transition-all duration-200 cursor-pointer shadow-lg shadow-chart-4/20"
        >
          Calculate Age
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="tool-card rounded-2xl bg-card p-6 space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {/* Main age display */}
          <div className="text-center py-4 bg-background rounded-xl border border-border">
            <p className="text-5xl font-bold gradient-text">{result.years}</p>
            <p className="text-muted-foreground mt-1 text-sm">years old</p>
            <p className="text-foreground/80 text-sm mt-1">
              {result.months} months and {result.days} days
            </p>
          </div>

          {/* Detailed stats */}
          <div className="bg-background rounded-xl border border-border px-4">
            <ResultRow label="Total days lived" value={result.totalDays.toLocaleString()} />
            <ResultRow label="Total months lived" value={result.totalMonths.toLocaleString()} />
            <ResultRow label="Total hours lived" value={result.totalHours.toLocaleString()} />
            <ResultRow label="Born on a" value={result.dayOfWeek} />
          </div>

          {/* Next birthday */}
          <div className="flex items-center gap-3 bg-primary/10 border border-primary/25 rounded-xl px-4 py-3">
            <Gift size={18} className="text-primary flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                {result.nextBirthday === 0
                  ? "Happy Birthday!"
                  : `${result.nextBirthday} days until your next birthday`}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
