import { QrCode, Barcode, FileText, Keyboard, Calendar, TrendingUp, Radio } from "lucide-react";

export type Tool = "qr" | "barcode" | "wordcounter" | "typing" | "age" | "currency" | "morse";

interface NavbarProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
}

// All available tools with their metadata
const tools: { id: Tool; label: string; icon: React.ElementType }[] = [
  { id: "qr",          label: "QR Code",       icon: QrCode },
  { id: "barcode",     label: "Barcode",        icon: Barcode },
  { id: "wordcounter", label: "Word Counter",   icon: FileText },
  { id: "typing",      label: "Typing Speed",   icon: Keyboard },
  { id: "age",         label: "Age Calculator", icon: Calendar },
  { id: "currency",    label: "Currency",       icon: TrendingUp },
  { id: "morse",       label: "Morse Code",     icon: Radio },
];

export function Navbar({ activeTool, setActiveTool }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-14 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <span className="text-primary font-bold text-sm">M</span>
            </div>
            <span className="font-semibold text-foreground tracking-tight">
              My<span className="gradient-text">Tools</span>
            </span>
          </div>

          {/* Tool tabs — scrollable on narrow screens */}
          <nav className="flex items-center gap-0.5 overflow-x-auto scrollbar-hide flex-1 justify-end">
            {tools.map(({ id, label, icon: Icon }) => {
              const isActive = activeTool === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTool(id)}
                  className={`
                    flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium
                    border whitespace-nowrap transition-all duration-200 cursor-pointer flex-shrink-0
                    ${isActive
                      ? "nav-tab-active text-primary border-primary/40"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }
                  `}
                >
                  <Icon size={13} />
                  <span className="hidden md:inline">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
