// Terminal Noir design: dark, amber accents, JetBrains Mono for code
// Sections: Hero, Commands (with search+filter), Shortcuts, Power Combos, Env Vars, Workflows
import { useState, useMemo, useCallback } from "react";
import { Menu, Terminal, Zap, Keyboard, Variable, BookOpen, Combine, Copy, Check, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import SearchBar from "@/components/SearchBar";
import CommandCard from "@/components/CommandCard";
import Sidebar from "@/components/Sidebar";
import { COMMANDS, SHORTCUTS, POWER_COMBOS, ENV_VARS, WORKFLOWS, CATEGORIES, type Category } from "@/lib/data";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663568977484/P9aD7zrGQrwg8tgCTp4S5S/hero-bg-mPqu8SN7RFYkqJqfTeEwvd.webp";

export default function Home() {
  const [activeSection, setActiveSection] = useState("commands");
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedWorkflow, setExpandedWorkflow] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered commands
  const filteredCommands = useMemo(() => {
    let cmds = COMMANDS;
    if (activeCategory !== "all") {
      cmds = cmds.filter((c) => c.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      cmds = cmds.filter(
        (c) =>
          c.command.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.example.toLowerCase().includes(q)
      );
    }
    return cmds;
  }, [activeCategory, search]);

  // Category counts
  const commandCounts = useMemo(() => {
    const counts: Record<string, number> = { all: COMMANDS.length };
    CATEGORIES.forEach((cat) => {
      counts[cat.id] = COMMANDS.filter((c) => c.category === cat.id).length;
    });
    return counts;
  }, []);

  const handleCopy = useCallback((text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedId(null), 1800);
  }, []);

  const handleSectionChange = (s: string) => {
    setActiveSection(s);
    setSearch("");
    setActiveCategory("all");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        activeCategory={activeCategory}
        onSectionChange={handleSectionChange}
        onCategoryChange={setActiveCategory}
        commandCounts={commandCounts}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-3 border-b border-border px-4 py-3 bg-card/50 backdrop-blur-sm flex-shrink-0">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden text-muted-foreground hover:text-foreground p-1 rounded"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1 max-w-xl">
            {activeSection === "commands" && (
              <SearchBar
                value={search}
                onChange={setSearch}
                resultCount={search ? filteredCommands.length : undefined}
              />
            )}
          </div>
          <div className="hidden md:flex items-center gap-3 ml-auto">
            <span className="text-xs font-mono text-muted-foreground">105 commands · 15 shortcuts · 20 combos</span>
            <a
              href="https://code.claude.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-mono text-primary hover:text-primary/80 transition-colors"
            >
              Official Docs <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto scroll-smooth">
          {/* ─── HERO (only on commands section with no search) ─── */}
          {activeSection === "commands" && !search && activeCategory === "all" && (
            <div
              className="relative overflow-hidden scanlines"
              style={{
                backgroundImage: `url('${HERO_BG}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-background/75" />
              <div className="relative z-10 px-6 py-12 md:py-16 max-w-3xl">
                <div className="flex items-center gap-2 mb-4">
                  <span className="cmd-pill">$ claude --version april-2026</span>
                </div>
                <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground leading-tight mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Claude Code<br />
                  <span className="text-primary cursor-blink">Interactive Reference</span>
                </h1>
                <p className="text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed mb-6">
                  The complete command reference for Claude Code — 105 commands, 15 shortcuts, 20 power combos, and practical workflow guides. Search, filter, and copy instantly.
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: "105 Commands", section: "commands" },
                    { label: "15 Shortcuts", section: "shortcuts" },
                    { label: "20 Power Combos", section: "combos" },
                    { label: "Workflows", section: "workflows" },
                  ].map(({ label, section }) => (
                    <button
                      key={section}
                      onClick={() => handleSectionChange(section)}
                      className="rounded border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-mono text-primary hover:bg-primary/20 transition-colors"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="px-4 md:px-6 py-6">
            {/* ─── COMMANDS SECTION ─── */}
            {activeSection === "commands" && (
              <div>
                {/* Section header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-mono font-semibold text-foreground uppercase tracking-wider">
                      {activeCategory === "all"
                        ? "All Commands"
                        : CATEGORIES.find((c) => c.id === activeCategory)?.label}
                    </h2>
                    <span className="text-xs font-mono text-muted-foreground">({filteredCommands.length})</span>
                  </div>
                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                    >
                      clear search
                    </button>
                  )}
                </div>

                {filteredCommands.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <Terminal className="h-10 w-10 text-muted-foreground/30 mb-3" />
                    <p className="text-muted-foreground font-mono text-sm">No commands match "{search}"</p>
                    <button onClick={() => setSearch("")} className="mt-2 text-xs text-primary hover:underline font-mono">
                      Clear search
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {filteredCommands.map((cmd) => (
                      <CommandCard key={cmd.id} command={cmd} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ─── SHORTCUTS SECTION ─── */}
            {activeSection === "shortcuts" && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Keyboard className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-mono font-semibold text-foreground uppercase tracking-wider">Keyboard Shortcuts & Notation</h2>
                  <span className="text-xs font-mono text-muted-foreground">({SHORTCUTS.length})</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {SHORTCUTS.map((s, i) => (
                    <div
                      key={i}
                      className="group flex items-start gap-3 rounded border border-border bg-card p-3 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex-shrink-0 min-w-[120px]">
                        <kbd className="font-mono text-xs font-semibold text-primary bg-primary/10 border border-primary/30 rounded px-2 py-1 whitespace-nowrap">
                          {s.key}
                        </kbd>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground/80">{s.description}</p>
                        {s.isNew && (
                          <span className="inline-block mt-1 text-[10px] font-mono font-semibold uppercase tracking-wider badge-amber border rounded px-1.5 py-0.5">NEW</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ─── POWER COMBOS SECTION ─── */}
            {activeSection === "combos" && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Combine className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-mono font-semibold text-foreground uppercase tracking-wider">Power Combos</h2>
                  <span className="text-xs font-mono text-muted-foreground">({POWER_COMBOS.length})</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
                  Combine commands and features to unlock advanced workflows. These pairings are more powerful than the sum of their parts.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {POWER_COMBOS.map((combo, i) => (
                    <div
                      key={combo.id}
                      className="group flex gap-3 rounded border border-border bg-card p-4 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded bg-primary/10 border border-primary/30 flex items-center justify-center">
                        <span className="text-[10px] font-mono font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <code className="font-mono text-xs font-semibold text-primary break-all">{combo.combo}</code>
                          <button
                            onClick={() => handleCopy(combo.combo, combo.id)}
                            className="flex-shrink-0 p-1 rounded text-muted-foreground hover:text-primary transition-colors"
                          >
                            {copiedId === combo.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          </button>
                        </div>
                        <p className="text-sm text-foreground/80 leading-relaxed">{combo.description}</p>
                        {combo.isNew && (
                          <span className="inline-block mt-2 text-[10px] font-mono font-semibold uppercase tracking-wider badge-amber border rounded px-1.5 py-0.5">NEW</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ─── ENV VARIABLES SECTION ─── */}
            {activeSection === "env" && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Variable className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-mono font-semibold text-foreground uppercase tracking-wider">Environment Variables</h2>
                  <span className="text-xs font-mono text-muted-foreground">({ENV_VARS.length})</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
                  Hidden gems for power users. Set these in your shell profile or CI environment to customize Claude Code's behavior.
                </p>
                <div className="space-y-2">
                  {ENV_VARS.map((ev, i) => (
                    <div
                      key={i}
                      className="group flex items-start gap-4 rounded border border-border bg-card p-4 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <code className="font-mono text-sm font-semibold text-primary break-all">{ev.name}</code>
                          {ev.isNew && (
                            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider badge-amber border rounded px-1.5 py-0.5">NEW</span>
                          )}
                        </div>
                        <p className="text-sm text-foreground/80 leading-relaxed">{ev.description}</p>
                      </div>
                      <button
                        onClick={() => handleCopy(ev.name, `env-${i}`)}
                        className="flex-shrink-0 p-1.5 rounded text-muted-foreground hover:text-primary transition-colors"
                      >
                        {copiedId === `env-${i}` ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  ))}
                </div>

                {/* Piping examples */}
                <div className="mt-8">
                  <h3 className="text-sm font-mono font-semibold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-primary" /> Piping & Scripting Examples
                  </h3>
                  <div className="space-y-3">
                    {[
                      { label: "Pipe a file for review", code: "cat file.py | claude -p \"review this code for security vulnerabilities\"" },
                      { label: "Pipe output to jq", code: "claude -p \"list the top 5 largest files as JSON\" | jq" },
                      { label: "Analyze logs", code: "tail -200 app.log | claude -p \"Slack me if you see any anomalies\"" },
                      { label: "CI translation task", code: "claude -p \"translate new strings into French and raise a PR for review\"" },
                    ].map((ex, i) => (
                      <div key={i} className="rounded border border-border bg-card p-3">
                        <p className="text-xs text-muted-foreground mb-2">{ex.label}</p>
                        <div className="flex items-start gap-2">
                          <code className="font-mono text-xs text-primary flex-1 break-all">{ex.code}</code>
                          <button
                            onClick={() => handleCopy(ex.code, `pipe-${i}`)}
                            className="flex-shrink-0 p-1 rounded text-muted-foreground hover:text-primary transition-colors"
                          >
                            {copiedId === `pipe-${i}` ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ─── WORKFLOWS SECTION ─── */}
            {activeSection === "workflows" && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-mono font-semibold text-foreground uppercase tracking-wider">Common Workflows</h2>
                </div>
                <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
                  Step-by-step guides for everyday development tasks, with ready-to-use prompts you can adapt to your own projects.
                </p>

                {/* Quick start */}
                <div className="mb-8 rounded border border-primary/30 bg-primary/5 p-5">
                  <h3 className="font-mono text-sm font-semibold text-primary mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4" /> Getting Started in 5 Steps
                  </h3>
                  <div className="space-y-2">
                    {[
                      { step: "01", cmd: "npm i -g @anthropic-ai/claude-code", desc: "Install the CLI globally" },
                      { step: "02", cmd: "cd your-project", desc: "Navigate to your project" },
                      { step: "03", cmd: "claude", desc: "Start an interactive session" },
                      { step: "04", cmd: "/init", desc: "Generate CLAUDE.md memory file" },
                      { step: "05", cmd: "start building", desc: "Describe what you want to accomplish" },
                    ].map((item) => (
                      <div key={item.step} className="flex items-center gap-3">
                        <span className="text-[10px] font-mono text-primary/60 w-5 flex-shrink-0">{item.step}</span>
                        <code className="font-mono text-xs text-primary bg-primary/10 border border-primary/20 rounded px-2 py-0.5 flex-shrink-0">{item.cmd}</code>
                        <span className="text-xs text-muted-foreground">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Workflow cards */}
                <div className="space-y-3">
                  {WORKFLOWS.map((wf) => {
                    const isExpanded = expandedWorkflow === wf.id;
                    return (
                      <div key={wf.id} className="rounded border border-border bg-card overflow-hidden">
                        <button
                          onClick={() => setExpandedWorkflow(isExpanded ? null : wf.id)}
                          className="w-full flex items-center justify-between p-4 text-left hover:bg-accent/30 transition-colors"
                        >
                          <div>
                            <h3 className="font-semibold text-sm text-foreground mb-0.5">{wf.title}</h3>
                            <p className="text-xs text-muted-foreground">{wf.description}</p>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0 ml-3" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0 ml-3" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="border-t border-border px-4 pb-4 pt-3 space-y-4">
                            {/* Steps */}
                            <div>
                              <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground/60 mb-2">Steps</p>
                              <ol className="space-y-1.5">
                                {wf.steps.map((step, i) => (
                                  <li key={i} className="flex items-start gap-2.5">
                                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-[10px] font-mono font-bold text-primary mt-0.5">
                                      {i + 1}
                                    </span>
                                    <code className="text-xs font-mono text-foreground/80 leading-relaxed">{step}</code>
                                  </li>
                                ))}
                              </ol>
                            </div>

                            {/* Example prompt */}
                            {wf.prompt && (
                              <div>
                                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground/60 mb-2">Example Prompt</p>
                                <div className="flex items-start gap-2 rounded border border-border bg-background/60 p-3">
                                  <p className="flex-1 text-xs font-mono text-primary/90 leading-relaxed">{wf.prompt}</p>
                                  <button
                                    onClick={() => handleCopy(wf.prompt!, `wf-${wf.id}`)}
                                    className="flex-shrink-0 p-1 rounded text-muted-foreground hover:text-primary transition-colors"
                                  >
                                    {copiedId === `wf-${wf.id}` ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
