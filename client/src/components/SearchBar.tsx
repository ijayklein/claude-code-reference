// Terminal Noir: amber-glowing search bar with terminal aesthetic
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  resultCount?: number;
}

export default function SearchBar({ value, onChange, placeholder = "Search commands, descriptions, examples…", resultCount }: SearchBarProps) {
  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2.5 transition-colors focus-within:border-primary/60 focus-within:ring-1 focus-within:ring-primary/20">
        <Search className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 outline-none font-mono"
          spellCheck={false}
        />
        {value && (
          <div className="flex items-center gap-2">
            {resultCount !== undefined && (
              <span className="text-xs text-muted-foreground font-mono">{resultCount} found</span>
            )}
            <button
              onClick={() => onChange("")}
              className="rounded p-0.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
