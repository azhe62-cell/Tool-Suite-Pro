import { useState } from "react";
import { Radio, Copy, Check, AlertCircle, Volume2 } from "lucide-react";

// Complete Morse code lookup table
const MORSE_MAP: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.",
  G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..",
  M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
  S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
  "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.",
  "!": "-.-.--", "/": "-..-.", "(": "-.--.", ")": "-.--.-",
  "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-",
  "+": ".-.-.", "-": "-....-", "_": "..--.-", "\"": ".-..-.",
  "$": "...-..-", "@": ".--.-.",
};

// Reverse map for decoding morse back to text
const REVERSE_MORSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_MAP).map(([k, v]) => [v, k])
);

function textToMorse(text: string): string {
  return text
    .toUpperCase()
    .split("")
    .map((char) => {
      if (char === " ") return "/";
      return MORSE_MAP[char] ?? "?";
    })
    .join(" ");
}

function morseToText(morse: string): string {
  return morse
    .split(" / ")
    .map((word) =>
      word
        .split(" ")
        .map((code) => REVERSE_MORSE[code] ?? "?")
        .join("")
    )
    .join(" ");
}

// Play the morse code as audio using Web Audio API
function playMorse(morse: string) {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const dotDuration = 0.08; // seconds per dot
  let time = ctx.currentTime + 0.1;

  for (const char of morse) {
    if (char === ".") {
      // Short beep
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 600;
      gain.gain.setValueAtTime(0.5, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dotDuration - 0.01);
      osc.start(time);
      osc.stop(time + dotDuration);
      time += dotDuration * 1.5;
    } else if (char === "-") {
      // Long beep (3x dot)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 600;
      gain.gain.setValueAtTime(0.5, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dotDuration * 3 - 0.01);
      osc.start(time);
      osc.stop(time + dotDuration * 3);
      time += dotDuration * 3 + dotDuration * 0.5;
    } else if (char === " ") {
      // Space between letters
      time += dotDuration * 2;
    } else if (char === "/") {
      // Space between words
      time += dotDuration * 4;
    }
  }
}

export function MorseCodeTool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function handleConvert() {
    const trimmed = input.trim();
    if (!trimmed) {
      setError(`Please enter ${mode === "encode" ? "text" : "Morse code"} to convert.`);
      setOutput("");
      return;
    }
    setError("");
    if (mode === "encode") {
      setOutput(textToMorse(trimmed));
    } else {
      setOutput(morseToText(trimmed));
    }
  }

  function handleCopy() {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handlePlay() {
    if (!output || mode !== "encode") return;
    playMorse(output);
  }

  function switchMode(newMode: "encode" | "decode") {
    setMode(newMode);
    setInput("");
    setOutput("");
    setError("");
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-chart-5/15 border border-chart-5/25 flex items-center justify-center">
          <Radio size={20} className="text-chart-5" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Morse Code Generator</h2>
          <p className="text-sm text-muted-foreground">Encode text to Morse or decode Morse to text</p>
        </div>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-1 bg-secondary/50 rounded-xl p-1 border border-border">
        <button
          onClick={() => switchMode("encode")}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
            ${mode === "encode"
              ? "bg-card text-primary shadow-sm border border-primary/30"
              : "text-muted-foreground hover:text-foreground"
            }`}
        >
          Text → Morse
        </button>
        <button
          onClick={() => switchMode("decode")}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
            ${mode === "decode"
              ? "bg-card text-primary shadow-sm border border-primary/30"
              : "text-muted-foreground hover:text-foreground"
            }`}
        >
          Morse → Text
        </button>
      </div>

      {/* Input card */}
      <div className="tool-card rounded-2xl bg-card p-6 space-y-4">
        <label className="block text-sm font-medium text-foreground">
          {mode === "encode" ? "Enter text" : "Enter Morse code (use spaces between letters, / between words)"}
        </label>

        <textarea
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (error) setError("");
          }}
          placeholder={
            mode === "encode"
              ? "Type anything here..."
              : "... --- ... / .... . .-.. .-.. ---"
          }
          rows={4}
          className={`w-full px-4 py-3 rounded-xl bg-background border text-foreground text-sm
            font-${mode === "decode" ? "mono" : "sans"} leading-relaxed
            focus:outline-none focus:ring-2 focus:ring-chart-5/50 focus:border-chart-5/60
            transition-all duration-200 resize-none
            ${error ? "border-destructive/70" : "border-input"}`}
        />

        {error && (
          <div className="flex items-center gap-2 text-destructive text-sm animate-in fade-in duration-200">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        <button
          onClick={handleConvert}
          className="w-full py-3 rounded-xl font-medium text-sm text-primary-foreground
            bg-chart-5 hover:bg-chart-5/85 active:scale-[0.98]
            transition-all duration-200 cursor-pointer shadow-lg shadow-chart-5/20"
        >
          Convert
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="tool-card rounded-2xl bg-card p-6 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Output</h3>
            <div className="flex gap-2">
              {/* Play button only for Morse output */}
              {mode === "encode" && (
                <button
                  onClick={handlePlay}
                  title="Play as audio"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                    bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground
                    border border-border active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <Volume2 size={13} />
                  Play
                </button>
              )}
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                  bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground
                  border border-border active:scale-95 transition-all duration-200 cursor-pointer"
              >
                {copied ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Result text */}
          <div className="bg-background rounded-xl p-4 border border-border min-h-[80px]">
            <p className={`text-foreground leading-relaxed break-all ${mode === "encode" ? "font-mono text-lg tracking-widest" : "text-base"}`}>
              {output}
            </p>
          </div>

          {/* Quick reference */}
          {mode === "encode" && (
            <p className="text-xs text-muted-foreground/60 text-center">
              · = dot &nbsp;&nbsp; − = dash &nbsp;&nbsp; space = letter gap &nbsp;&nbsp; / = word gap
            </p>
          )}
        </div>
      )}
    </div>
  );
}
