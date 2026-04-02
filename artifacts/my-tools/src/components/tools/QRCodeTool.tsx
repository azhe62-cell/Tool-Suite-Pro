import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, AlertCircle, Link } from "lucide-react";

export function QRCodeTool() {
  const [inputValue, setInputValue] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [error, setError] = useState("");
  const canvasRef = useRef<HTMLDivElement>(null);

  function handleGenerate() {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError("Please enter a URL or text to generate a QR code.");
      setQrValue("");
      return;
    }
    setError("");
    setQrValue(trimmed);
  }

  function handleDownload() {
    const canvas = canvasRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <div className="space-y-4">
      {/* Intro */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-1">QR Code Generator</h2>
        <p className="text-sm text-muted-foreground">Enter any URL or text and get a high-quality QR code ready to download.</p>
      </div>

      {/* Input panel */}
      <div className="pro-card p-5 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">URL or Text</label>
          <div className="relative">
            <Link size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => { setInputValue(e.target.value); if (error) setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              placeholder="https://example.com or any text…"
              className={`pro-input pl-9 ${error ? "error" : ""}`}
            />
          </div>
          {error && (
            <p className="flex items-center gap-1.5 text-xs text-destructive animate-in fade-in duration-150">
              <AlertCircle size={12} /> {error}
            </p>
          )}
        </div>
        <button onClick={handleGenerate} className="pro-btn pro-btn-primary">
          Generate QR Code
        </button>
      </div>

      {/* Output panel */}
      {qrValue && (
        <div className="pro-card p-5 space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-250">
          <p className="section-label">Result</p>

          {/* QR code — white bg required for scannability */}
          <div className="flex justify-center">
            <div
              ref={canvasRef}
              className="p-5 bg-white rounded-2xl shadow-lg"
              style={{ boxShadow: "0 8px 32px rgba(99,102,241,.25)" }}
            >
              <QRCodeCanvas
                value={qrValue}
                size={200}
                bgColor="#ffffff"
                fgColor="#0d0d18"
                level="H"
                includeMargin={false}
              />
            </div>
          </div>

          {/* Encoded value */}
          <div className="result-chip">
            <span className="text-xs text-muted-foreground">Encoded</span>
            <span className="text-xs text-foreground font-mono truncate max-w-[280px]">{qrValue}</span>
          </div>

          <button onClick={handleDownload} className="pro-btn pro-btn-ghost">
            <Download size={14} />
            Download PNG
          </button>
        </div>
      )}
    </div>
  );
}
