import { useState, useEffect, useRef, useCallback } from "react";
import { RotateCcw, CheckCircle } from "lucide-react";

const SAMPLE_TEXTS = [
  "The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. How vexingly quick daft zebras jump!",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. The future belongs to those who believe in the beauty of their dreams.",
  "Technology is best when it brings people together. The advance of technology is based on making it fit in so that you don't really even notice it.",
  "Programming is the art of telling another human what one wants the computer to do. Any sufficiently advanced technology is indistinguishable from magic.",
  "In the middle of every difficulty lies opportunity. Life is what happens when you're busy making other plans. The only way to do great work is to love what you do.",
];

function Stat({ label, value, unit, color }: { label: string; value: string | number; unit: string; color: string }) {
  return (
    <div className="stat-box">
      <p className={`text-2xl font-bold leading-none ${color}`}>{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{unit}</p>
      <p className="text-[11px] text-muted-foreground/60 mt-0.5">{label}</p>
    </div>
  );
}

export function TypingSpeedTool() {
  const [text] = useState(() => SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)]);
  const [currentText, setCurrentText] = useState(text);
  const [typed, setTyped] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (finished) return;
    if (!startTime && value.length === 1) {
      const now = Date.now();
      setStartTime(now);
      timerRef.current = setInterval(() => setElapsed(Date.now() - now), 100);
    }
    setTyped(value);
    if (value === currentText) {
      setFinished(true);
      if (timerRef.current) clearInterval(timerRef.current);
      setElapsed(Date.now() - (startTime ?? Date.now()));
    }
  }, [finished, startTime, currentText]);

  function handleReset() {
    if (timerRef.current) clearInterval(timerRef.current);
    const next = SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)];
    setCurrentText(next);
    setTyped(""); setStartTime(null); setElapsed(0); setFinished(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const mins = elapsed / 60000 || 0.001;
  const words = typed.trim().split(/\s+/).filter(Boolean).length;
  const wpm = startTime ? Math.round(words / mins) : 0;
  let correct = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === currentText[i]) correct++;
  const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
  const progress = Math.round((typed.length / currentText.length) * 100);
  const accColor = accuracy >= 90 ? "text-emerald-400" : accuracy >= 70 ? "text-amber-400" : "text-destructive";

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-1">Typing Speed Test</h2>
        <p className="text-sm text-muted-foreground">Start typing to begin the test. Your WPM and accuracy are tracked in real time.</p>
      </div>

      {/* Live stats */}
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Speed"    value={wpm}            unit="WPM"      color="text-violet-400" />
        <Stat label="Accuracy" value={`${accuracy}%`} unit="correct"  color={accColor} />
        <Stat label="Progress" value={`${progress}%`} unit="complete" color="text-primary" />
      </div>

      {/* Typing panel */}
      <div className="pro-card p-5 space-y-4">
        {/* Passage */}
        <div className="font-mono text-sm leading-relaxed bg-background rounded-lg p-4 border border-border select-none min-h-[80px]">
          {currentText.split("").map((char, i) => {
            let cls = "text-muted-foreground/35";
            if (i < typed.length) cls = typed[i] === char ? "text-foreground" : "text-destructive bg-destructive/15 rounded-sm";
            else if (i === typed.length) cls = "text-foreground underline decoration-primary underline-offset-2";
            return <span key={i} className={cls}>{char}</span>;
          })}
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-secondary rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-150" style={{ width: `${progress}%`, background: "hsl(243 75% 63%)" }} />
        </div>

        <input
          ref={inputRef}
          value={typed}
          onChange={handleInput}
          disabled={finished}
          autoFocus
          className="pro-input font-mono"
          placeholder={finished ? "Test complete — click New Test to retry" : "Click here and start typing…"}
        />

        <button onClick={handleReset} className="pro-btn pro-btn-ghost">
          <RotateCcw size={14} />
          New Test
        </button>
      </div>

      {/* Finished card */}
      {finished && (
        <div className="pro-card p-5 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-250" style={{ borderColor: "hsl(152 70% 50% / .3)" }}>
          <div className="flex items-center gap-2 text-emerald-400 font-medium text-sm">
            <CheckCircle size={16} />
            Test complete!
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Final Speed"    value={wpm}                        unit="WPM"      color="text-violet-400" />
            <Stat label="Final Accuracy" value={`${accuracy}%`}             unit="correct"  color="text-emerald-400" />
            <Stat label="Time Taken"     value={(elapsed / 1000).toFixed(1)} unit="seconds"  color="text-primary" />
          </div>
        </div>
      )}
    </div>
  );
}
