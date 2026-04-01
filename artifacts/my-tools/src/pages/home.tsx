import { useState } from "react";
import { QRCodeTool } from "@/components/tools/QRCodeTool";
import { BarcodeTool } from "@/components/tools/BarcodeTool";
import { WordCounterTool } from "@/components/tools/WordCounterTool";
import { Navbar } from "@/components/Navbar";

// The three available tools
type Tool = "qr" | "barcode" | "wordcounter";

export default function Home() {
  // Track which tool tab is currently active
  const [activeTool, setActiveTool] = useState<Tool>("qr");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top navigation bar */}
      <Navbar activeTool={activeTool} setActiveTool={setActiveTool} />

      {/* Main content area */}
      <main className="max-w-3xl mx-auto px-4 py-10">
        {/* Tool section with fade-in transition */}
        <div
          key={activeTool}
          className="animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          {activeTool === "qr" && <QRCodeTool />}
          {activeTool === "barcode" && <BarcodeTool />}
          {activeTool === "wordcounter" && <WordCounterTool />}
        </div>
      </main>

      {/* Subtle footer */}
      <footer className="text-center text-muted-foreground text-xs py-8 mt-10">
        My Tools &mdash; Free browser-based utilities. No data sent to any server.
      </footer>
    </div>
  );
}
