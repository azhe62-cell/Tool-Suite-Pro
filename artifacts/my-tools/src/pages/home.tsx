import { useState } from "react";
import { Sidebar, TOOLS, type Tool } from "@/components/Sidebar";
import { QRCodeTool } from "@/components/tools/QRCodeTool";
import { BarcodeTool } from "@/components/tools/BarcodeTool";
import { WordCounterTool } from "@/components/tools/WordCounterTool";
import { TypingSpeedTool } from "@/components/tools/TypingSpeedTool";
import { AgeCalculatorTool } from "@/components/tools/AgeCalculatorTool";
import { CurrencyCalculatorTool } from "@/components/tools/CurrencyCalculatorTool";
import { MorseCodeTool } from "@/components/tools/MorseCodeTool";

export default function Home() {
  const [activeTool, setActiveTool] = useState<Tool>("qr");
  const toolMeta = TOOLS.find((t) => t.id === activeTool)!;
  const Icon = toolMeta.icon;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Fixed sidebar */}
      <Sidebar activeTool={activeTool} setActiveTool={setActiveTool} />

      {/* Main content — offset by sidebar width */}
      <div className="flex-1 md:ml-60 flex flex-col min-h-screen">

        {/* Top header bar */}
        <header className="sticky top-0 z-30 h-14 bg-background/80 backdrop-blur-md border-b border-border flex items-center px-6 gap-3">
          <span className={`w-7 h-7 rounded-md border flex items-center justify-center flex-shrink-0 ${toolMeta.iconClass}`}>
            <Icon size={14} />
          </span>
          <div className="flex items-baseline gap-2">
            <h1 className="text-sm font-semibold text-foreground">{toolMeta.label}</h1>
            <span className="text-xs text-muted-foreground hidden sm:inline">{toolMeta.description}</span>
          </div>
        </header>

        {/* Scrollable tool area */}
        <main className="flex-1 px-6 py-8 max-w-2xl w-full mx-auto">
          <div
            key={activeTool}
            className="animate-in fade-in slide-in-from-bottom-3 duration-250"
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

      </div>
    </div>
  );
}
