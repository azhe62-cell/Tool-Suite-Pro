import { useState, useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";
import { Download, AlertCircle } from "lucide-react";

export function BarcodeTool() {
  const [inputValue, setInputValue] = useState("");
  const [barcodeValue, setBarcodeValue] = useState("");
  const [error, setError] = useState("");
  const [renderError, setRenderError] = useState("");
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!barcodeValue || !svgRef.current) return;
    try {
      JsBarcode(svgRef.current, barcodeValue, {
        format: "CODE128",
        lineColor: "#0d0d18",
        width: 2.5,
        height: 90,
        displayValue: true,
        fontOptions: "500",
        font: "Inter, sans-serif",
        fontSize: 13,
        textMargin: 8,
        background: "#ffffff",
      });
      setRenderError("");
    } catch {
      setRenderError("Could not generate barcode. Please check your input.");
    }
  }, [barcodeValue]);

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

  function handleDownload() {
    const svg = svgRef.current;
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const img = new Image();
    const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const link = document.createElement("a");
        link.download = "barcode.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-1">Barcode Generator</h2>
        <p className="text-sm text-muted-foreground">Generate industry-standard CODE128 barcodes from any text or number sequence.</p>
      </div>

      <div className="pro-card p-5 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Text or Numbers</label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => { setInputValue(e.target.value); if (error) setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            placeholder="123456789 or product code…"
            className={`pro-input ${error ? "error" : ""}`}
          />
          {error && (
            <p className="flex items-center gap-1.5 text-xs text-destructive animate-in fade-in duration-150">
              <AlertCircle size={12} /> {error}
            </p>
          )}
        </div>
        <button onClick={handleGenerate} className="pro-btn pro-btn-primary" style={{ background: "hsl(175 80% 40%)", boxShadow: "0 4px 16px hsl(175 80% 40% / .3)" }}>
          Generate Barcode
        </button>
      </div>

      {barcodeValue && (
        <div className="pro-card p-5 space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-250">
          <p className="section-label">Result</p>
          {renderError ? (
            <p className="flex items-center gap-1.5 text-sm text-destructive"><AlertCircle size={14} />{renderError}</p>
          ) : (
            <>
              <div className="flex justify-center">
                <div className="p-5 bg-white rounded-2xl shadow-lg" style={{ boxShadow: "0 8px 32px hsl(175 80% 40% / .2)" }}>
                  <svg ref={svgRef} />
                </div>
              </div>
              <div className="result-chip">
                <span className="text-xs text-muted-foreground">Encoded</span>
                <span className="text-xs text-foreground font-mono truncate max-w-[280px]">{barcodeValue}</span>
              </div>
              <button onClick={handleDownload} className="pro-btn pro-btn-ghost">
                <Download size={14} />
                Download PNG
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
