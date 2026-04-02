import { useState } from "react";
import { AlertCircle, BookOpen, Hash, AlignLeft, Clock } from "lucide-react";

function StatBox({ label, value, icon: Icon, color }: {
  label: string; value: number; icon: React.ElementType; color: string;
}) {
  return (
    <div className="stat-box">
      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border mb-2 ${color}`}>
        <Icon size={14} />
      </span>
      <p className="text-2xl font-bold text-foreground leading-none">{value.toLocaleString()}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

export function WordCounterTool() {
  const [text, setText] = useState("");
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [error, setError] = useState("");

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;
  const sentenceCount = text.trim() === "" ? 0 : (text.match(/[^.!?]*[.!?]+/g)?.length ?? (text.trim() ? 1 : 0));

  function handleAnalyze() {
    if (text.trim() === "") { setError("Please enter some text before analyzing."); setHasAnalyzed(false); return; }
    setError("");
    setHasAnalyzed(true);
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-1">Word Counter</h2>
        <p className="text-sm text-muted-foreground">Paste any text to get an instant breakdown of words, characters, and sentences.</p>
      </div>

      <div className="pro-card p-5 space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Text</label>
            {text.length > 0 && <span className="text-xs text-muted-foreground">{charCount.toLocaleString()} chars</span>}
          </div>
          <textarea
            value={text}
            onChange={(e) => { setText(e.target.value); if (error) setError(""); if (hasAnalyzed && e.target.value.trim() === "") setHasAnalyzed(false); }}
            placeholder="Paste or type your text here…"
            rows={7}
            className={`pro-input resize-none leading-relaxed ${error ? "error" : ""}`}
          />
          {error && (
            <p className="flex items-center gap-1.5 text-xs text-destructive animate-in fade-in duration-150">
              <AlertCircle size={12} /> {error}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button onClick={handleAnalyze} className="pro-btn pro-btn-primary flex-1" style={{ background: "hsl(200 80% 40%)", boxShadow: "0 4px 16px hsl(200 80% 40% / .3)" }}>
            Analyze
          </button>
          {text && (
            <button onClick={() => { setText(""); setHasAnalyzed(false); setError(""); }} className="pro-btn pro-btn-ghost" style={{ width: "auto", padding: "0 1.25rem" }}>
              Clear
            </button>
          )}
        </div>
      </div>

      {hasAnalyzed && text.trim() && (
        <div className="pro-card p-5 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-250">
          <p className="section-label">Results</p>
          <div className="grid grid-cols-3 gap-3">
            <StatBox label="Words"      value={wordCount}     icon={BookOpen}   color="icon-primary" />
            <StatBox label="Characters" value={charCount}     icon={Hash}       color="icon-sky" />
            <StatBox label="Sentences"  value={sentenceCount} icon={AlignLeft}  color="icon-teal" />
          </div>
          <div className="result-chip">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock size={13} />
              <span className="text-xs">Estimated reading time</span>
            </div>
            <span className="text-xs font-medium text-foreground">
              {wordCount < 200 ? "< 1 min" : `~${Math.round(wordCount / 200)} min`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
