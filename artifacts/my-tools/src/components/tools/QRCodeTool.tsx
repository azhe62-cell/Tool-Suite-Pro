import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, QrCode, AlertCircle } from "lucide-react";

export function QRCodeTool() {
  // The text/URL the user wants to encode
  const [inputValue, setInputValue] = useState("");
  // The value used to render the QR code (only set when user clicks Generate)
  const [qrValue, setQrValue] = useState("");
  // Error message if input is empty on generate
  const [error, setError] = useState("");

  // Reference to the canvas element so we can export it as PNG
  const canvasRef = useRef<HTMLDivElement>(null);

  // Generate the QR code — validates input first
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

  // Download the QR code as a PNG file
  function handleDownload() {
    const canvas = canvasRef.current?.querySelector("canvas");
    if (!canvas) return;

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = url;
    link.click();
  }

  // Also generate when user presses Enter
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleGenerate();
  }

  return (
    <div className="space-y-6">
      {/* Tool header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center">
            <QrCode size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">QR Code Generator</h2>
            <p className="text-sm text-muted-foreground">Convert any URL or text into a scannable QR code</p>
          </div>
        </div>
      </div>

      {/* Input card */}
      <div className="tool-card rounded-2xl bg-card p-6 space-y-4">
        <label className="block text-sm font-medium text-foreground">
          Enter URL or text
        </label>

        {/* Text input */}
        <div className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={handleKeyDown}
            placeholder="https://example.com or any text..."
            className={`
              w-full px-4 py-3 rounded-xl bg-background border text-foreground
              placeholder:text-muted-foreground/50 text-sm
              focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/60
              transition-all duration-200
              ${error ? "border-destructive/70 focus:ring-destructive/40" : "border-input"}
            `}
          />
        </div>

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 text-destructive text-sm animate-in fade-in slide-in-from-top-1 duration-200">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          className="
            w-full py-3 rounded-xl font-medium text-sm text-primary-foreground
            bg-primary hover:bg-primary/90 active:scale-[0.98]
            transition-all duration-200 cursor-pointer
            shadow-lg shadow-primary/20
          "
        >
          Generate QR Code
        </button>
      </div>

      {/* QR Code output */}
      {qrValue && (
        <div className="tool-card rounded-2xl bg-card p-6 space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Generated QR Code
          </h3>

          {/* QR code display — white background for scannability */}
          <div className="flex justify-center">
            <div
              ref={canvasRef}
              className="p-4 bg-white rounded-2xl shadow-xl inline-block glow-primary"
            >
              <QRCodeCanvas
                value={qrValue}
                size={220}
                bgColor="#ffffff"
                fgColor="#0f0f1a"
                level="H"
                includeMargin={false}
              />
            </div>
          </div>

          {/* Encoded value preview */}
          <div className="bg-background rounded-xl px-4 py-3 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Encoded value</p>
            <p className="text-sm text-foreground truncate">{qrValue}</p>
          </div>

          {/* Download button */}
          <button
            onClick={handleDownload}
            className="
              w-full flex items-center justify-center gap-2
              py-3 rounded-xl font-medium text-sm
              bg-secondary hover:bg-secondary/80 text-foreground
              border border-border hover:border-primary/30
              active:scale-[0.98] transition-all duration-200 cursor-pointer
            "
          >
            <Download size={16} />
            Download QR Code (PNG)
          </button>
        </div>
      )}
    </div>
  );
}
