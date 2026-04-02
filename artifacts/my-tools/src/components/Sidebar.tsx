import { useState } from "react";
import {
  QrCode, Barcode, FileText, Keyboard,
  Calendar, TrendingUp, Radio, Menu, X, Zap
} from "lucide-react";

export type Tool =
  | "qr" | "barcode" | "wordcounter" | "typing"
  | "age" | "currency" | "morse";

interface ToolDef {
  id: Tool;
  label: string;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}

export const TOOLS: ToolDef[] = [
  { id: "qr",          label: "QR Code",        description: "Generate scannable QR codes",      icon: QrCode,     iconClass: "icon-primary" },
  { id: "barcode",     label: "Barcode",         description: "Create CODE128 barcodes",          icon: Barcode,    iconClass: "icon-teal"    },
  { id: "wordcounter", label: "Word Counter",    description: "Analyze words & characters",       icon: FileText,   iconClass: "icon-sky"     },
  { id: "typing",      label: "Typing Speed",    description: "Test your WPM & accuracy",         icon: Keyboard,   iconClass: "icon-violet"  },
  { id: "age",         label: "Age Calculator",  description: "Calculate exact age & milestones", icon: Calendar,   iconClass: "icon-rose"    },
  { id: "currency",    label: "Currency",        description: "Live currency conversion",         icon: TrendingUp, iconClass: "icon-emerald" },
  { id: "morse",       label: "Morse Code",      description: "Encode & decode Morse signals",    icon: Radio,      iconClass: "icon-amber"   },
];

interface SidebarProps {
  activeTool: Tool;
  setActiveTool: (t: Tool) => void;
}

export function Sidebar({ activeTool, setActiveTool }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function selectTool(id: Tool) {
    setActiveTool(id);
    setMobileOpen(false);
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
          <Zap size={15} className="text-primary" />
        </div>
        <div>
          <p className="font-semibold text-sm text-foreground leading-none">MyTools</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">7 free browser tools</p>
        </div>
      </div>

      {/* Tool list */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        <p className="section-label px-2 mb-3">Tools</p>
        {TOOLS.map(({ id, label, description, icon: Icon, iconClass }) => {
          const isActive = activeTool === id;
          return (
            <button
              key={id}
              onClick={() => selectTool(id)}
              className={`nav-item w-full text-left ${isActive ? "active" : ""}`}
            >
              {/* Icon */}
              <span className={`w-7 h-7 rounded-md border flex items-center justify-center flex-shrink-0 ${iconClass}`}>
                <Icon size={14} />
              </span>
              {/* Label + description */}
              <span className="flex flex-col min-w-0">
                <span className="text-sm font-medium leading-tight">{label}</span>
                <span className="text-[11px] text-muted-foreground leading-tight truncate">{description}</span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-sidebar-border">
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          All tools run locally in your browser. No data is sent to any server.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside className="hidden md:flex flex-col w-60 h-screen fixed left-0 top-0 bg-sidebar border-r border-sidebar-border z-40">
        <SidebarContent />
      </aside>

      {/* ── Mobile top bar ── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 h-14 bg-sidebar/95 backdrop-blur border-b border-sidebar-border flex items-center justify-between px-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
            <Zap size={13} className="text-primary" />
          </div>
          <span className="font-semibold text-sm text-foreground">MyTools</span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <Menu size={16} />
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer */}
          <div className="relative w-72 h-full bg-sidebar border-r border-sidebar-border animate-in slide-in-from-left duration-200">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground cursor-pointer"
            >
              <X size={14} />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
}
