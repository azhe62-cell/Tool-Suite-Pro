import { useState, useEffect, useRef, useCallback } from "react";
import { Keyboard, RotateCcw, AlertCircle, Timer, Zap, CheckCircle } from "lucide-react";

// Sample paragraphs for the typing test
const SAMPLE_TEXTS = [
  "The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. How vexingly quick daft zebras jump! The five boxing wizards jump quickly.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. The future belongs to those who believe in the beauty of their dreams.",
  "Technology is best when it brings people together. The advance of technology is based on making it fit in so that you don't really even notice it.",
  "In the middle of every difficulty lies opportunity. Life is what happens when you're busy making other plans. The only way to do great work is to love what you do.",
  "Programming is the art of telling another human what one wants the computer to do. Any sufficiently advanced technology is indistinguishable from magic.",
];

function StatPill({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: string | number;
  unit: string;
  color: string;
}) {
  return (
    <div className="bg-background rounded-xl p-4 border border-border text-center">
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{unit}</p>
      <p className="text-xs text-muted-foreground/70 mt-0.5">{label}</p>
    </div>
  );
}

export function TypingSpeedTool() {
  const [sampleText] = useState(
    () => SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)]
  );
  const [typed, setTyped] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [currentText, setCurrentText] = useState(sampleText);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Start the timer on first keystroke
  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (finished) return;

      if (!startTime && value.length === 1) {
        const now = Date.now();
        setStartTime(now);
        timerRef.current = setInterval(() => {
          setElapsed(Date.now() - now);
        }, 200);
      }

      setTyped(value);

      // Check if user has completed the text
      if (value === currentText) {
        setFinished(true);
        if (timerRef.current) clearInterval(timerRef.current);
        setElapsed(Date.now() - (startTime ?? Date.now()));
      }
    },
    [finished, startTime, currentText]
  );

  // Reset the test with a new random text
  function handleReset() {
    if (timerRef.current) clearInterval(timerRef.current);
    const newText = SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)];
    setCurrentText(newText);
    setTyped("");
    setStartTime(null);
    setElapsed(0);
    setFinished(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Derived stats
  const minutes = elapsed / 60000 || 0.001;
  const wordsTyped = typed.trim().split(/\s+/).filter(Boolean).length;
  const wpm = startTime ? Math.round(wordsTyped / minutes) : 0;

  // Calculate accuracy character by character
  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentText[i]) correct++;
  }
  const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
  const progress = Math.round((typed.length / currentText.length) * 100);

  // Render the text with color coding
  function renderText() {
    return currentText.split("").map((char, i) => {
      let className = "text-muted-foreground/40";
      if (i < typed.length) {
        className = typed[i] === char ? "text-foreground" : "text-destructive bg-destructive/15 rounded";
      } else if (i === typed.length) {
        className = "text-foreground border-b-2 border-primary animate-pulse";
      }
      return (
        <span key={i} className={className}>
          {char}
        </span>
      );
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-chart-2/15 border border-chart-2/25 flex items-center justify-center">
          <Keyboard size={20} className="text-chart-2" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Typing Speed Test</h2>
          <p className="text-sm text-muted-foreground">Measure your WPM and accuracy in real time</p>
        </div>
      </div>

      {/* Live stats bar */}
      <div className="grid grid-cols-3 gap-3">
        <StatPill label="Speed" value={wpm} unit="WPM" color="text-chart-2" />
        <StatPill label="Accuracy" value={`${accuracy}%`} unit="correct" color={accuracy >= 90 ? "text-green-400" : accuracy >= 70 ? "text-yellow-400" : "text-destructive"} />
        <StatPill label="Progress" value={`${progress}%`} unit="complete" color="text-primary" />
      </div>

      {/* Text display card */}
      <div className="tool-card rounded-2xl bg-card p-6 space-y-4">
        {/* Passage to type */}
        <div className="font-mono text-base leading-relaxed tracking-wide select-none bg-background rounded-xl p-4 border border-border min-h-[100px]">
          {renderText()}
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Hidden input captures all keypresses */}
        <input
          ref={inputRef}
          value={typed}
          onChange={handleInput}
          disabled={finished}
          autoFocus
          className="w-full px-4 py-3 rounded-xl bg-background border border-input text-foreground text-sm
            focus:outline-none focus:ring-2 focus:ring-chart-2/50 focus:border-chart-2/60
            transition-all duration-200 font-mono"
          placeholder={finished ? "Test complete!" : "Click here and start typing..."}
        />

        {/* Reset button */}
        <button
          onClick={handleReset}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm
            bg-secondary hover:bg-secondary/80 text-foreground border border-border
            active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          <RotateCcw size={15} />
          New Test
        </button>
      </div>

      {/* Finished result banner */}
      {finished && (
        <div className="tool-card rounded-2xl bg-card p-6 space-y-3 border-primary/30 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center gap-2 text-green-400">
            <CheckCircle size={18} />
            <span className="font-semibold">Test Complete!</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <StatPill label="Final Speed" value={wpm} unit="WPM" color="text-chart-2" />
            <StatPill label="Final Accuracy" value={`${accuracy}%`} unit="correct" color="text-green-400" />
            <StatPill label="Time Taken" value={(elapsed / 1000).toFixed(1)} unit="seconds" color="text-primary" />
          </div>
        </div>
      )}
    </div>
  );
}
