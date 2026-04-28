// Terminal Noir sidebar: dark, textured, amber active states
import { FolderOpen, BarChart2, Sliders, Zap, Settings, Plug, Compass, Cloud, Terminal, Keyboard, Combine, Variable, BookOpen, X } from "lucide-react";
import type { Category } from "@/lib/data";
import { CATEGORIES } from "@/lib/data";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  FolderOpen, BarChart2, Sliders, Zap, Settings, Plug, Compass, Cloud, Terminal,
};

const NAV_SECTIONS = [
  { id: "commands", label: "Commands", icon: Terminal },
  { id: "shortcuts", label: "Shortcuts", icon: Keyboard },
  { id: "combos", label: "Power Combos", icon: Combine },
  { id: "env", label: "Env Variables", icon: Variable },
  { id: "workflows", label: "Workflows", icon: BookOpen },
];

interface SidebarProps {
  activeSection: string;
  activeCategory: Category | "all";
  onSectionChange: (s: string) => void;
  onCategoryChange: (c: Category | "all") => void;
  commandCounts: Record<string, number>;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({
  activeSection,
  activeCategory,
  onSectionChange,
  onCategoryChange,
  commandCounts,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 flex-shrink-0 flex flex-col border-r border-border bg-sidebar overflow-y-auto
          transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0 lg:z-auto
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{ backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663568977484/P9aD7zrGQrwg8tgCTp4S5S/sidebar-texture-G4g2iCLvn54N69Z7FqBYwV.webp')", backgroundSize: "cover", backgroundBlendMode: "multiply" }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-border/50">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Terminal className="h-3.5 w-3.5 text-primary" />
            </div>
            <div>
              <p className="text-xs font-mono font-semibold text-primary leading-none">CLAUDE CODE</p>
              <p className="text-[10px] text-muted-foreground font-mono leading-none mt-0.5">Reference</p>
            </div>
          </div>
          <button onClick={onMobileClose} className="lg:hidden text-muted-foreground hover:text-foreground p-1">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main nav */}
        <nav className="px-2 py-3 border-b border-border/50">
          <p className="px-2 mb-1.5 text-[10px] font-mono uppercase tracking-widest text-muted-foreground/60">Sections</p>
          {NAV_SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { onSectionChange(id); onMobileClose?.(); }}
              className={`w-full flex items-center gap-2.5 rounded px-2 py-1.5 text-sm transition-colors text-left ${
                activeSection === id
                  ? "bg-primary/15 text-primary font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5 flex-shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        {/* Category filter (only shown for commands section) */}
        {activeSection === "commands" && (
          <nav className="px-2 py-3 flex-1">
            <p className="px-2 mb-1.5 text-[10px] font-mono uppercase tracking-widest text-muted-foreground/60">Filter by Category</p>
            <button
              onClick={() => onCategoryChange("all")}
              className={`w-full flex items-center justify-between rounded px-2 py-1.5 text-sm transition-colors text-left mb-0.5 ${
                activeCategory === "all"
                  ? "bg-primary/15 text-primary font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`}
            >
              <span>All Commands</span>
              <span className="text-xs font-mono text-muted-foreground">{commandCounts["all"] ?? 0}</span>
            </button>
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] ?? Terminal;
              return (
                <button
                  key={cat.id}
                  onClick={() => { onCategoryChange(cat.id); onMobileClose?.(); }}
                  className={`w-full flex items-center justify-between rounded px-2 py-1.5 text-sm transition-colors text-left ${
                    activeCategory === cat.id
                      ? "bg-primary/15 text-primary font-medium"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 flex-shrink-0" />
                    <span className="truncate">{cat.label}</span>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground ml-1">{commandCounts[cat.id] ?? 0}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Footer */}
        <div className="px-4 py-3 border-t border-border/50 mt-auto">
          <p className="text-[10px] font-mono text-muted-foreground/50">April 2026 · 105 Commands</p>
        </div>
      </aside>
    </>
  );
}
