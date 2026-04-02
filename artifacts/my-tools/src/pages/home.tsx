import { useState } from "react";
import { QRCodeTool } from "@/components/tools/QRCodeTool";
import { BarcodeTool } from "@/components/tools/BarcodeTool";
import { WordCounterTool } from "@/components/tools/WordCounterTool";
import { TypingSpeedTool } from "@/components/tools/TypingSpeedTool";
import { AgeCalculatorTool } from "@/components/tools/AgeCalculatorTool";
import { CurrencyCalculatorTool } from "@/components/tools/CurrencyCalculatorTool";
import { MorseCodeTool } from "@/components/tools/MorseCodeTool";
import { Navbar, type Tool } from "@/components/Navbar";

export default function Home() {
  // Track which tool is currently active
  const [activeTool, setActiveTool] = useState<Tool>("qr");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top navigation bar */}
      <Navbar activeTool={activeTool} setActiveTool={setActiveTool} />

      {/* Main content area */}
      <main className="max-w-3xl mx-auto px-4 py-10">
        {/* Animated tool transition */}
        <div
          key={activeTool}
          className="animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          {activeTool === "qr"          && <QRCodeTool />}
          {activeTool === "barcode"     && <BarcodeTool />}
          {activeTool === "wordcounter" && <WordCounterTool />}
          {activeTool === "typing"      && <TypingSpeedTool />}
          {activeTool === "age"         && <AgeCalculatorTool />}
          {activeTool === "currency"    && <CurrencyCalculatorTool />}
          {activeTool === "morse"       && <MorseCodeTool />}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-muted-foreground text-xs py-8 mt-10">
        My Tools &mdash; Free browser-based utilities. No data sent to any server.
      </footer>
    </div>
  );
}
