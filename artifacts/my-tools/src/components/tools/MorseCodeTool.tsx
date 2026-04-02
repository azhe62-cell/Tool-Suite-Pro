import { useState } from "react";
import { Copy, Check, AlertCircle, Volume2 } from "lucide-react";

const MORSE_MAP: Record<string, string> = {
  A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",
  K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",
  U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",
  "0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----.",
  ".":".-.-.-",",":"--..--","?":"..--..","'":".----.","!":"-.-.--","/":"-..-.",
  "(":"-.--.",")":"-.--.-","&":".-...",":":"---...",";":"-.-.-.",
  "=":"-...-","+":".-.-.","-":"-....-","_":"..--.-","\"":".-..-.","@":".--.-.",
};
const REVERSE: Record<string,string> = Object.fromEntries(Object.entries(MORSE_MAP).map(([k,v])=>[v,k]));

function textToMorse(t:string){ return t.toUpperCase().split("").map(c=>c===" "?"/":(MORSE_MAP[c]??"?")).join(" "); }
function morseToText(m:string){ return m.split(" / ").map(w=>w.split(" ").map(c=>REVERSE[c]??"?").join("")).join(" "); }

function playMorse(morse:string){
  const ctx = new (window.AudioContext||(window as any).webkitAudioContext)();
  const dot = 0.08; let t = ctx.currentTime + .1;
  for(const c of morse){
    const dur = c==="."?dot:c==="-"?dot*3:0;
    if(dur>0){
      const osc=ctx.createOscillator(), g=ctx.createGain();
      osc.connect(g); g.connect(ctx.destination);
      osc.frequency.value=620;
      g.gain.setValueAtTime(.5,t);
      g.gain.exponentialRampToValueAtTime(.001,t+dur-.01);
      osc.start(t); osc.stop(t+dur);
      t+=dur+(c==="."?dot*.5:dot*.5);
    } else {
      t+=c===" "?dot*2:c==="/"?dot*4:0;
    }
  }
}

export function MorseCodeTool() {
  const [mode, setMode] = useState<"encode"|"decode">("encode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function convert() {
    const t = input.trim();
    if (!t) { setError(`Enter ${mode==="encode"?"text":"Morse code"} to convert.`); setOutput(""); return; }
    setError("");
    setOutput(mode==="encode" ? textToMorse(t) : morseToText(t));
  }

  function switchMode(m:"encode"|"decode"){ setMode(m); setInput(""); setOutput(""); setError(""); }

  function copy(){ navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),2000); }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-1">Morse Code Generator</h2>
        <p className="text-sm text-muted-foreground">Encode text to Morse or decode Morse back to plain text. Play audio to hear the signal.</p>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-1 bg-secondary/40 rounded-xl p-1 border border-border">
        {(["encode","decode"] as const).map(m=>(
          <button key={m} onClick={()=>switchMode(m)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer
              ${mode===m ? "bg-card text-foreground shadow-sm border border-border" : "text-muted-foreground hover:text-foreground"}`}>
            {m==="encode"?"Text → Morse":"Morse → Text"}
          </button>
        ))}
      </div>

      <div className="pro-card p-5 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {mode==="encode" ? "Text to encode" : "Morse code (spaces between letters, / between words)"}
          </label>
          <textarea
            value={input}
            onChange={e=>{ setInput(e.target.value); if(error) setError(""); }}
            placeholder={mode==="encode"?"Type anything here…":"... --- ... / .... . .-.. .-.. ---"}
            rows={4}
            className={`pro-input resize-none leading-relaxed ${mode==="decode"?"font-mono":""} ${error?"error":""}`}
          />
          {error && <p className="flex items-center gap-1.5 text-xs text-destructive animate-in fade-in duration-150"><AlertCircle size={12}/>{error}</p>}
        </div>
        <button onClick={convert} className="pro-btn pro-btn-primary" style={{ background:"hsl(43 90% 44%)", boxShadow:"0 4px 16px hsl(43 90% 44% / .3)"}}>
          Convert
        </button>
      </div>

      {output && (
        <div className="pro-card p-5 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-250">
          <div className="flex items-center justify-between">
            <p className="section-label">Output</p>
            <div className="flex gap-1.5">
              {mode==="encode" && (
                <button onClick={()=>playMorse(output)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-secondary border border-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  <Volume2 size={12}/> Play
                </button>
              )}
              <button onClick={copy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-secondary border border-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                {copied?<Check size={12} className="text-emerald-400"/>:<Copy size={12}/>}
                {copied?"Copied":"Copy"}
              </button>
            </div>
          </div>

          <div className="bg-background rounded-xl border border-border p-4 min-h-[60px]">
            <p className={`text-foreground leading-relaxed break-all ${mode==="encode"?"font-mono text-base tracking-widest":"text-sm"}`}>
              {output}
            </p>
          </div>

          {mode==="encode" && (
            <p className="text-[11px] text-center text-muted-foreground/50">
              · = dot &nbsp;·&nbsp; − = dash &nbsp;·&nbsp; space = letter gap &nbsp;·&nbsp; / = word gap
            </p>
          )}
        </div>
      )}
    </div>
  );
}
