// Terminal Noir design: dark cards, amber accent, JetBrains Mono for commands
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Command } from "@/lib/data";
import { CATEGORIES } from "@/lib/data";

interface CommandCardProps {
  command: Command;
}

export default function CommandCard({ command }: CommandCardProps) {
  const [copied, setCopied] = useState(false);

  const category = CATEGORIES.find((c) => c.id === command.category);
  const colorClass = category ? `badge-${category.color}` : "badge-amber";

  const handleCopy = () => {
    navigator.clipboard.writeText(command.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const colorDot: Record<string, string> = {
    amber: "bg-amber-400", blue: "bg-blue-400", violet: "bg-violet-400",
    emerald: "bg-emerald-400", orange: "bg-orange-400", cyan: "bg-cyan-400",
    pink: "bg-pink-400", sky: "bg-sky-400", lime: "bg-lime-400",
  };

  return (
    <div className="group relative flex flex-col gap-3 rounded-md border border-border bg-card p-4 transition-all duration-200 hover:border-primary/40 hover:bg-accent/30">
      {/* Top row: command + copy */}
      <div className="flex items-start justify-between gap-2">
        <code className="font-mono text-sm font-medium text-primary leading-relaxed break-all">
          {command.command}
        </code>
        <button
          onClick={handleCopy}
          className="flex-shrink-0 rounded p-1 text-muted-foreground transition-colors hover:text-primary hover:bg-primary/10"
          title="Copy command"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Description */}
      <p className="text-sm text-foreground/80 leading-relaxed">{command.description}</p>

      {/* Example */}
      <div className="rounded border border-border/50 bg-background/60 px-3 py-2">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="text-primary/60 font-mono text-xs mr-1">eg.</span>
          {command.example}
        </p>
      </div>

      {/* Footer badges */}
      <div className="flex items-center gap-2 flex-wrap mt-auto">
        {command.isNew && (
          <span className="inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider badge-amber">
            NEW
          </span>
        )}
        <span className={`inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider ${colorClass}`}>
          <span className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${colorDot[category?.color ?? 'amber'] ?? 'bg-amber-400'}`} />
          {category?.label ?? command.category}
        </span>
      </div>
    </div>
  );
}
