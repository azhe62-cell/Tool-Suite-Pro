import { QrCode, Barcode, FileText } from "lucide-react";

type Tool = "qr" | "barcode" | "wordcounter";

interface NavbarProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
}

// Navigation items configuration
const tools: { id: Tool; label: string; icon: React.ElementType }[] = [
  { id: "qr", label: "QR Code", icon: QrCode },
  { id: "barcode", label: "Barcode", icon: Barcode },
  { id: "wordcounter", label: "Word Counter", icon: FileText },
];

export function Navbar({ activeTool, setActiveTool }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <span className="text-primary font-bold text-sm">M</span>
            </div>
            <span className="font-semibold text-foreground tracking-tight">
              My<span className="gradient-text">Tools</span>
            </span>
          </div>

          {/* Tool tabs */}
          <nav className="flex items-center gap-1">
            {tools.map(({ id, label, icon: Icon }) => {
              const isActive = activeTool === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTool(id)}
                  className={`
                    flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium
                    border transition-all duration-200 cursor-pointer
                    ${isActive
                      ? "nav-tab-active text-primary border-primary/40"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }
                  `}
                >
                  <Icon size={15} />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
