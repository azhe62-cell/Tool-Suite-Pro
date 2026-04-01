import { useState, useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";
import { Download, Barcode as BarcodeIcon, AlertCircle } from "lucide-react";

export function BarcodeTool() {
  // The text/numbers the user wants to encode
  const [inputValue, setInputValue] = useState("");
  // The value used to render the barcode
  const [barcodeValue, setBarcodeValue] = useState("");
  // Error message if input is empty or invalid
  const [error, setError] = useState("");
  // Whether JsBarcode rendered successfully
  const [renderError, setRenderError] = useState("");

  // Reference to the SVG element that JsBarcode renders into
  const svgRef = useRef<SVGSVGElement>(null);

  // Re-render barcode whenever barcodeValue changes
  useEffect(() => {
    if (!barcodeValue || !svgRef.current) return;

    try {
      // JsBarcode renders directly onto the SVG element
      JsBarcode(svgRef.current, barcodeValue, {
        format: "CODE128",       // Most universal barcode format
        lineColor: "#1a1a2e",    // Dark ink color
        width: 2.5,
        height: 100,
        displayValue: true,
        fontOptions: "500",
        font: "Inter, sans-serif",
        fontSize: 14,
        textMargin: 8,
        background: "#ffffff",
      });
      setRenderError("");
    } catch {
      setRenderError("Could not generate barcode. Please check your input.");
    }
  }, [barcodeValue]);

  // Generate the barcode — validates input first
  function handleGenerate() {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError("Please enter text or numbers to generate a barcode.");
      setBarcodeValue("");
      return;
    }
    setError("");
    setBarcodeValue(trimmed);
  }

  // Download the barcode as a PNG by converting SVG to canvas
  function handleDownload() {
    const svg = svgRef.current;
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const img = new Image();
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const pngUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.download = "barcode.png";
        link.href = pngUrl;
        link.click();
      }
      URL.revokeObjectURL(url);
    };

    img.src = url;
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleGenerate();
  }

  return (
    <div className="space-y-6">
      {/* Tool header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center">
            <BarcodeIcon size={20} className="text-accent" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Barcode Generator</h2>
            <p className="text-sm text-muted-foreground">Create standard CODE128 barcodes from text or numbers</p>
          </div>
        </div>
      </div>

      {/* Input card */}
      <div className="tool-card rounded-2xl bg-card p-6 space-y-4">
        <label className="block text-sm font-medium text-foreground">
          Enter text or numbers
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
            placeholder="123456789 or product code..."
            className={`
              w-full px-4 py-3 rounded-xl bg-background border text-foreground
              placeholder:text-muted-foreground/50 text-sm
              focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/60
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
            bg-accent hover:bg-accent/85 active:scale-[0.98]
            transition-all duration-200 cursor-pointer
            shadow-lg shadow-accent/20
          "
        >
          Generate Barcode
        </button>
      </div>

      {/* Barcode output */}
      {barcodeValue && (
        <div className="tool-card rounded-2xl bg-card p-6 space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Generated Barcode
          </h3>

          {renderError ? (
            <div className="flex items-center gap-2 text-destructive text-sm">
              <AlertCircle size={14} />
              <span>{renderError}</span>
            </div>
          ) : (
            <>
              {/* Barcode display — white background is required for scannability */}
              <div className="flex justify-center">
                <div className="p-6 bg-white rounded-2xl shadow-xl inline-block glow-accent">
                  <svg ref={svgRef} />
                </div>
              </div>

              {/* Encoded value preview */}
              <div className="bg-background rounded-xl px-4 py-3 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Encoded value</p>
                <p className="text-sm text-foreground truncate">{barcodeValue}</p>
              </div>

              {/* Download button */}
              <button
                onClick={handleDownload}
                className="
                  w-full flex items-center justify-center gap-2
                  py-3 rounded-xl font-medium text-sm
                  bg-secondary hover:bg-secondary/80 text-foreground
                  border border-border hover:border-accent/30
                  active:scale-[0.98] transition-all duration-200 cursor-pointer
                "
              >
                <Download size={16} />
                Download Barcode (PNG)
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
