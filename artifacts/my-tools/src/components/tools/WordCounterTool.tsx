import { useState } from "react";
import { FileText, AlertCircle, Hash, AlignLeft, BookOpen } from "lucide-react";

// A single stat box displayed in the results grid
function StatBox({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="bg-background rounded-xl p-4 border border-border flex items-start gap-3">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon size={16} />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground leading-none mb-1">
          {value.toLocaleString()}
        </p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

export function WordCounterTool() {
  // The text entered by the user
  const [text, setText] = useState("");
  // Whether the user has clicked "Count" (shows results)
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  // Error if textarea is empty on submit
  const [error, setError] = useState("");

  // Count words by splitting on whitespace and filtering empty strings
  function countWords(t: string): number {
    return t.trim() === "" ? 0 : t.trim().split(/\s+/).length;
  }

  // Count characters including spaces
  function countChars(t: string): number {
    return t.length;
  }

  // Count sentences by splitting on . ! ? (handles multiple consecutive punctuation)
  function countSentences(t: string): number {
    if (t.trim() === "") return 0;
    const matches = t.match(/[^.!?]*[.!?]+/g);
    return matches ? matches.length : 1;
  }

  // Trigger analysis — validates input first
  function handleAnalyze() {
    if (text.trim() === "") {
      setError("Please enter some text before analyzing.");
      setHasAnalyzed(false);
      return;
    }
    setError("");
    setHasAnalyzed(true);
  }

  // Clear everything and reset
  function handleClear() {
    setText("");
    setHasAnalyzed(false);
    setError("");
  }

  // Live counts for display while typing
  const wordCount = countWords(text);
  const charCount = countChars(text);
  const sentenceCount = countSentences(text);

  return (
    <div className="space-y-6">
      {/* Tool header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-chart-3/15 border border-chart-3/25 flex items-center justify-center">
            <FileText size={20} className="text-chart-3" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Word Counter</h2>
            <p className="text-sm text-muted-foreground">Analyze word, character, and sentence counts instantly</p>
          </div>
        </div>
      </div>

      {/* Input card */}
      <div className="tool-card rounded-2xl bg-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-foreground">
            Paste your text
          </label>
          {/* Live character counter shown while typing */}
          {text.length > 0 && (
            <span className="text-xs text-muted-foreground">
              {charCount} chars
            </span>
          )}
        </div>

        {/* Large textarea */}
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            // Clear error as user types, but keep live analysis
            if (error) setError("");
            // Update live stats when user edits
            if (hasAnalyzed && e.target.value.trim() === "") {
              setHasAnalyzed(false);
            }
          }}
          placeholder="Paste or type your text here..."
          rows={8}
          className={`
            w-full px-4 py-3 rounded-xl bg-background border text-foreground
            placeholder:text-muted-foreground/50 text-sm leading-relaxed
            focus:outline-none focus:ring-2 focus:ring-chart-3/50 focus:border-chart-3/50
            transition-all duration-200 resize-none
            ${error ? "border-destructive/70 focus:ring-destructive/40" : "border-input"}
          `}
        />

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 text-destructive text-sm animate-in fade-in slide-in-from-top-1 duration-200">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleAnalyze}
            className="
              flex-1 py-3 rounded-xl font-medium text-sm text-primary-foreground
              bg-chart-3 hover:bg-chart-3/85 active:scale-[0.98]
              transition-all duration-200 cursor-pointer
              shadow-lg shadow-chart-3/20
            "
          >
            Analyze Text
          </button>
          {text && (
            <button
              onClick={handleClear}
              className="
                px-5 py-3 rounded-xl font-medium text-sm
                bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground
                border border-border
                active:scale-[0.98] transition-all duration-200 cursor-pointer
              "
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {hasAnalyzed && text.trim() && (
        <div className="tool-card rounded-2xl bg-card p-6 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Analysis Results
          </h3>

          {/* Stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatBox
              label="Words"
              value={wordCount}
              icon={BookOpen}
              color="bg-primary/15 text-primary"
            />
            <StatBox
              label="Characters"
              value={charCount}
              icon={Hash}
              color="bg-accent/15 text-accent"
            />
            <StatBox
              label="Sentences"
              value={sentenceCount}
              icon={AlignLeft}
              color="bg-chart-3/15 text-chart-3"
            />
          </div>

          {/* Reading time estimate */}
          <div className="bg-background rounded-xl px-4 py-3 border border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Estimated reading time</span>
            <span className="text-sm font-medium text-foreground">
              {wordCount < 200
                ? "Less than 1 min"
                : `~${Math.round(wordCount / 200)} min`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
