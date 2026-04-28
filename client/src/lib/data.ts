// Design: Terminal Noir — dark background, amber/orange accents, JetBrains Mono for code
// All command data for the Claude Code Interactive Reference

export type Category =
  | "project"
  | "info"
  | "mode"
  | "feature"
  | "environment"
  | "integrations"
  | "discovery"
  | "cloud"
  | "cli";

export interface Command {
  id: string;
  command: string;
  description: string;
  example: string;
  category: Category;
  isNew?: boolean;
}

export interface Shortcut {
  key: string;
  description: string;
  isNew?: boolean;
}

export interface PowerCombo {
  id: string;
  combo: string;
  description: string;
  isNew?: boolean;
}

export interface EnvVar {
  name: string;
  description: string;
  isNew?: boolean;
}

export interface Workflow {
  id: string;
  title: string;
  description: string;
  steps: string[];
  prompt?: string;
}

export const CATEGORIES: { id: Category; label: string; icon: string; color: string }[] = [
  { id: "project", label: "Project Management", icon: "FolderOpen", color: "amber" },
  { id: "info", label: "Information & Status", icon: "BarChart2", color: "blue" },
  { id: "mode", label: "Mode & Model Control", icon: "Sliders", color: "violet" },
  { id: "feature", label: "Feature Management", icon: "Zap", color: "emerald" },
  { id: "environment", label: "Environment Settings", icon: "Settings", color: "orange" },
  { id: "integrations", label: "Integrations & Extensions", icon: "Plug", color: "cyan" },
  { id: "discovery", label: "Discovery & Onboarding", icon: "Compass", color: "pink" },
  { id: "cloud", label: "Bundle & Cloud", icon: "Cloud", color: "sky" },
  { id: "cli", label: "CLI Commands", icon: "Terminal", color: "lime" },
];

export const COMMANDS: Command[] = [
  // PROJECT MANAGEMENT
  { id: "init", command: "/init", description: "Auto-generate a CLAUDE.md for your project", example: "Run when starting a new project to establish coding standards and architecture notes.", category: "project" },
  { id: "memory", command: "/memory", description: "Edit the CLAUDE.md memory file", example: "Update project conventions as your team's practices evolve mid-sprint.", category: "project" },
  { id: "context", command: "/context", description: "See what is consuming your context window", example: "Use when responses slow down to identify large files eating context.", category: "project" },
  { id: "compact", command: "/compact", description: "Compress context to free up space", example: "Run after a long debugging session before starting a new feature.", category: "project" },
  { id: "clear", command: "/clear", description: "Reset conversation history", example: "Start fresh without losing your terminal history.", category: "project" },
  { id: "resume", command: "/resume", description: "Resume a past session", example: "Return to an interrupted feature branch from yesterday.", category: "project" },
  { id: "fork", command: "/fork", description: "Branch conversation into a new session", example: "Explore an alternative implementation without losing current progress.", category: "project" },
  { id: "rename", command: "/rename", description: "Rename the current session", example: "Give a descriptive name like 'auth-refactor' for easier resumption.", category: "project" },
  { id: "add-dir", command: "/add-dir", description: "Add an extra directory to context", example: "Include a shared library repo when working on a monorepo.", category: "project" },
  { id: "copy", command: "/copy", description: "Select and copy code blocks", example: "Quickly extract generated code to paste into another file.", category: "project" },
  { id: "diff", command: "/diff", description: "View all changes in an interactive viewer", example: "Review Claude's proposed changes before committing to git.", category: "project" },
  { id: "export", command: "/export", description: "Export conversation to file or clipboard", example: "Save a complex debugging session as documentation.", category: "project" },
  { id: "recap", command: "/recap", description: "One-line summary of current session", example: "Quickly remind yourself what you were working on after a break.", category: "project", isNew: true },
  { id: "focus", command: "/focus", description: "Minimal view: last prompt + response only", example: "Reduce terminal clutter during deep focused work.", category: "project", isNew: true },

  // INFORMATION & STATUS
  { id: "usage", command: "/usage", description: "Check token usage against plan limits", example: "Verify you have enough capacity before starting a large refactor.", category: "info" },
  { id: "cost", command: "/cost", description: "Show current session cost", example: "Track API spending on complex multi-file tasks.", category: "info" },
  { id: "help", command: "/help", description: "List all available commands", example: "Discover new features or check command syntax quickly.", category: "info" },
  { id: "tasks", command: "/tasks", description: "Check background tasks", example: "Monitor the progress of a long-running test suite.", category: "info" },
  { id: "doctor", command: "/doctor", description: "Run environment diagnostics", example: "Troubleshoot connection or permission issues.", category: "info" },
  { id: "stats", command: "/stats", description: "Generate usage statistics as HTML report", example: "Review your team's AI utilization over the past month.", category: "info" },
  { id: "debug", command: "/debug", description: "Display troubleshooting info", example: "Gather detailed information for a bug report.", category: "info" },
  { id: "effort", command: "/effort", description: "Switch thinking level (low/medium/high/xhigh)", example: "Increase to 'high' for complex architectural decisions, 'low' for quick edits.", category: "info" },
  { id: "extra-usage", command: "/extra-usage", description: "Enable additional usage capacity", example: "Request more tokens when hitting plan limits on large codebases.", category: "info" },
  { id: "insights", command: "/insights", description: "Analyze sessions and friction points", example: "Identify patterns in where your prompts are least effective.", category: "info", isNew: true },
  { id: "heapdump", command: "/heapdump", description: "Memory snapshot for debugging", example: "Capture state when Claude Code becomes unresponsive.", category: "info", isNew: true },
  { id: "release-notes", command: "/release-notes", description: "View changelog in version picker", example: "See what's new after an automatic background update.", category: "info", isNew: true },

  // MODE & MODEL CONTROL
  { id: "model", command: "/model", description: "Switch between Opus, Sonnet, and Haiku", example: "Use Haiku for quick edits and Opus for complex reasoning tasks.", category: "mode" },
  { id: "fast", command: "/fast", description: "Toggle Fast Mode (Opus 4.6 at 2.5x speed)", example: "Speed up routine tasks without sacrificing model quality.", category: "mode" },
  { id: "plan", command: "/plan", description: "Toggle Plan Mode (read-only planning)", example: "Safely explore a codebase without allowing any file edits.", category: "mode" },
  { id: "output-style", command: "/output-style", description: "Change output style", example: "Request concise answers during rapid iteration or detailed explanations when learning.", category: "mode" },
  { id: "voice", command: "/voice", description: "Enable voice prompting (hold/tap/off)", example: "Dictate complex requirements instead of typing long prompts.", category: "mode" },
  { id: "color", command: "/color", description: "Set prompt bar color", example: "Visually distinguish between different project sessions in split terminals.", category: "mode", isNew: true },
  { id: "tui", command: "/tui", description: "Flicker-free fullscreen mode", example: "Immerse yourself in a distraction-free interface for long sessions.", category: "mode", isNew: true },

  // FEATURE MANAGEMENT
  { id: "hooks", command: "/hooks", description: "Configure lifecycle hooks", example: "Set up auto-formatting after every file edit, or run lint before commit.", category: "feature" },
  { id: "agents", command: "/agents", description: "Create and manage sub-agents", example: "Delegate code review, security audits, or testing to specialized agents.", category: "feature" },
  { id: "permissions", command: "/permissions", description: "Change permission settings", example: "Adjust which shell commands Claude can run without asking for confirmation.", category: "feature" },
  { id: "sandbox", command: "/sandbox", description: "Enable sandbox mode", example: "Safely test untrusted code or scripts in an isolated environment.", category: "feature" },
  { id: "config", command: "/config", description: "Open settings interface", example: "Customize your global Claude Code preferences and defaults.", category: "feature" },
  { id: "rewind", command: "/rewind", description: "Rewind conversation and/or code changes", example: "Undo a mistaken refactor and try a different approach.", category: "feature" },
  { id: "login", command: "/login", description: "Re-authenticate", example: "Refresh your session token when it expires.", category: "feature" },
  { id: "logout", command: "/logout", description: "Log out", example: "Secure your terminal on a shared or public machine.", category: "feature" },
  { id: "privacy-settings", command: "/privacy-settings", description: "View/update privacy settings", example: "Manage data sharing preferences for your organization.", category: "feature", isNew: true },
  { id: "reload-plugins", command: "/reload-plugins", description: "Reload plugins without restart", example: "Apply changes to a custom plugin you are actively developing.", category: "feature", isNew: true },

  // ENVIRONMENT SETTINGS
  { id: "terminal-setup", command: "/terminal-setup", description: "Set up Shift+Enter keybinding", example: "Enable multi-line prompts in your terminal emulator.", category: "environment" },
  { id: "keybindings", command: "/keybindings", description: "Open keybindings config", example: "Customize shortcuts to match your existing workflow.", category: "environment" },
  { id: "status-line", command: "/status-line", description: "Set up terminal status line", example: "Display Claude's status in your tmux or screen session.", category: "environment" },
  { id: "theme", command: "/theme", description: "Change syntax highlighting theme", example: "Match Claude's output to your terminal's color scheme.", category: "environment" },
  { id: "upgrade", command: "/upgrade", description: "Upgrade your Claude plan", example: "Access higher usage limits or advanced models.", category: "environment" },

  // INTEGRATIONS & EXTENSIONS
  { id: "install-github-app", command: "/install-github-app", description: "Set up GitHub PR auto-review", example: "Automate code reviews on every pull request in your repositories.", category: "integrations" },
  { id: "install-slack-app", command: "/install-slack-app", description: "Install Claude Slack app + OAuth", example: "Interact with Claude directly from your team's Slack workspace.", category: "integrations", isNew: true },
  { id: "plugin", command: "/plugin", description: "Plugin management (add/remove/marketplace)", example: "Browse the marketplace for language-specific tools or custom integrations.", category: "integrations" },
  { id: "mcp", command: "/mcp", description: "Check MCP status and authentication", example: "Verify connections to external data sources like Jira, Notion, or Figma.", category: "integrations" },
  { id: "rc", command: "/rc", description: "Switch to Remote Control (phone/tablet)", example: "Continue a session from your phone while away from your desk.", category: "integrations" },
  { id: "review", command: "/review", description: "Code review for a specified PR", example: "Get an AI perspective on a colleague's pull request before merging.", category: "integrations" },
  { id: "security-review", command: "/security-review", description: "Security audit of uncommitted changes", example: "Check for vulnerabilities before committing sensitive auth changes.", category: "integrations" },
  { id: "skills", command: "/skills", description: "Skill management menu", example: "Manage custom capabilities and reusable workflows added to your workspace.", category: "integrations" },
  { id: "find-skills", command: "/find-skills", description: "Browse and install skills", example: "Discover new workflows created by the community.", category: "integrations" },
  { id: "chrome", command: "/chrome", description: "Control your browser from Claude Code", example: "Automate web testing or gather information from live documentation.", category: "integrations" },
  { id: "ide", command: "/ide", description: "Manage IDE integrations", example: "Connect Claude Code to VS Code or JetBrains for inline assistance.", category: "integrations" },
  { id: "btw", command: "/btw", description: "Ask a side question without interrupting", example: "Look up documentation while Claude is processing a large task.", category: "integrations" },
  { id: "loop", command: "/loop", description: "Run a prompt on a recurring schedule", example: "Automatically check for CI failures every hour.", category: "integrations" },
  { id: "setup-bedrock", command: "/setup-bedrock", description: "Configure Amazon Bedrock", example: "Route requests through AWS for enterprise compliance requirements.", category: "integrations", isNew: true },
  { id: "setup-vertex", command: "/setup-vertex", description: "Configure Google Vertex AI", example: "Route requests through GCP infrastructure.", category: "integrations", isNew: true },
  { id: "web-setup", command: "/web-setup", description: "Connect GitHub to Claude Code web", example: "Enable repository access from the web interface.", category: "integrations", isNew: true },

  // DISCOVERY & ONBOARDING
  { id: "powerup", command: "/powerup", description: "Interactive lessons for features", example: "Learn advanced features through guided, hands-on tutorials.", category: "discovery", isNew: true },
  { id: "team-onboarding", command: "/team-onboarding", description: "Generate team guide from your setup", example: "Create a tailored onboarding document for new team members.", category: "discovery", isNew: true },
  { id: "fewer-permission-prompts", command: "/fewer-permission-prompts", description: "Build allowlist from usage", example: "Analyze your session history to auto-approve commonly used commands.", category: "discovery", isNew: true },
  { id: "mobile", command: "/mobile", description: "QR code for mobile app download", example: "Quickly get the mobile app on your phone.", category: "discovery", isNew: true },
  { id: "passes", command: "/passes", description: "Gift a free week to friends", example: "Share Claude Code with a colleague who hasn't tried it yet.", category: "discovery", isNew: true },
  { id: "stickers", command: "/stickers", description: "Order Claude Code stickers", example: "Deck out your laptop with official Claude Code swag.", category: "discovery", isNew: true },

  // BUNDLE & CLOUD
  { id: "simplify", command: "/simplify", description: "3-agent review (architecture, duplicates, perf)", example: "Run a comprehensive cleanup pass on a module before shipping.", category: "cloud" },
  { id: "batch", command: "/batch", description: "Large-scale parallel changes across worktrees", example: "Apply a framework migration across multiple isolated branches simultaneously.", category: "cloud" },
  { id: "ultraplan", command: "/ultraplan", description: "Draft plan in cloud, review in browser", example: "Offload complex architectural planning to cloud infrastructure.", category: "cloud", isNew: true },
  { id: "ultrareview", command: "/ultrareview", description: "Multi-agent code review in cloud sandbox", example: "Conduct deep security and performance audits without tying up your local machine.", category: "cloud", isNew: true },
  { id: "autofix-pr", command: "/autofix-pr", description: "Auto-fix PR when CI fails or reviewers comment", example: "Automatically resolve linting or test failures on your pull requests.", category: "cloud", isNew: true },
  { id: "teleport", command: "/teleport", description: "Pull web session into terminal", example: "Start a task on your phone and finish it in your local terminal.", category: "cloud", isNew: true },
  { id: "remote-env", command: "/remote-env", description: "Configure default remote environment", example: "Set up standard cloud containers for consistent team environments.", category: "cloud", isNew: true },

  // CLI COMMANDS
  { id: "cli-start", command: "claude", description: "Start an interactive session", example: "claude", category: "cli" },
  { id: "cli-prompt", command: 'claude "question"', description: "Start with an initial prompt", example: 'claude "explain the auth module"', category: "cli" },
  { id: "cli-print", command: 'claude -p "question"', description: "Non-interactive mode, then exit", example: 'claude -p "list all TODO comments" > todos.txt', category: "cli" },
  { id: "cli-continue", command: "claude -c", description: "Resume the most recent session", example: "claude -c", category: "cli" },
  { id: "cli-resume", command: 'claude -r "ID"', description: "Resume a session by ID or name", example: 'claude -r "auth-refactor" "finish the PR"', category: "cli" },
  { id: "cli-from-pr", command: "claude --from-pr", description: "Resume session linked to a PR", example: "claude --from-pr 123", category: "cli" },
  { id: "cli-update", command: "claude update", description: "Update to latest version", example: "claude update", category: "cli" },
  { id: "cli-mcp-add", command: "claude mcp add", description: "Add an MCP server", example: "claude mcp add", category: "cli" },
  { id: "cli-mcp-list", command: "claude mcp list", description: "List configured MCP servers", example: "claude mcp list", category: "cli" },
  { id: "cli-mcp-remove", command: "claude mcp remove", description: "Remove an MCP server", example: "claude mcp remove my-server", category: "cli" },
  { id: "cli-mcp-serve", command: "claude mcp serve", description: "Run Claude Code as an MCP server", example: "claude mcp serve", category: "cli" },
  { id: "cli-auth-login", command: "claude auth login", description: "Authenticate", example: "claude auth login --console", category: "cli" },
  { id: "cli-auth-status", command: "claude auth status", description: "Check auth status", example: "claude auth status", category: "cli" },
  { id: "cli-auth-logout", command: "claude auth logout", description: "Log out", example: "claude auth logout", category: "cli" },
  { id: "cli-agents", command: "claude agents", description: "List configured agents", example: "claude agents", category: "cli" },
  { id: "cli-rc", command: "claude rc", description: "Start Remote Control session", example: "claude rc", category: "cli" },
  { id: "cli-plugin", command: "claude plugin", description: "Plugin management", example: "claude plugin install code-review@claude-plugins-official", category: "cli" },
  { id: "cli-config-list", command: "claude config list", description: "Display all settings", example: "claude config list", category: "cli" },
  { id: "cli-config-set", command: "claude config set", description: "Update a setting", example: 'claude config set defaultModel sonnet', category: "cli" },
  { id: "cli-skip-perms", command: "claude --dangerously-skip-permissions", description: "No permission prompts", example: "claude --dangerously-skip-permissions -p 'run all tests'", category: "cli" },
  { id: "cli-worktree", command: "claude --worktree", description: "Isolated git worktree for parallel work", example: "claude --worktree", category: "cli" },
  { id: "cli-model", command: "claude --model opus", description: "Specify model at launch", example: "claude --model opus", category: "cli" },
  { id: "cli-agents-json", command: "claude --agents '{json}'", description: "Define sub-agents at launch", example: `claude --agents '{"reviewer":{"prompt":"You are a code reviewer"}}'`, category: "cli" },
  { id: "cli-append-prompt", command: "claude --append-system-prompt", description: "Add to system prompt", example: 'claude --append-system-prompt "Always use TypeScript"', category: "cli" },
  { id: "cli-max-turns", command: "claude --max-turns N", description: "Set turn limit", example: "claude -p --max-turns 5 'refactor auth module'", category: "cli" },
  { id: "cli-remote", command: "claude --remote", description: "Start web session with remote env", example: 'claude --remote "Fix the login bug"', category: "cli", isNew: true },
  { id: "cli-teleport", command: "claude --teleport", description: "Pull web session into terminal", example: "claude --teleport", category: "cli", isNew: true },
  { id: "cli-output-json", command: "claude --output json", description: "Machine-readable JSON output", example: "claude -p --output-format json 'list todos' | jq", category: "cli", isNew: true },
];

export const SHORTCUTS: Shortcut[] = [
  { key: "Esc", description: "Stop processing the current request" },
  { key: "Esc × 2", description: "Open the rewind menu to undo actions" },
  { key: "Shift+Tab", description: "Cycle modes: normal → auto-accept → plan" },
  { key: "Tab", description: "Toggle extended thinking mode" },
  { key: "Ctrl+F", description: "Stop all background agents" },
  { key: "Ctrl+V", description: "Paste an image from clipboard into the prompt" },
  { key: "Ctrl+R", description: "Reverse search command history" },
  { key: "@filename", description: "Reference a specific file or directory" },
  { key: "#content", description: "Add content directly to CLAUDE.md memory" },
  { key: "!command", description: "Execute a shell command from the prompt bar" },
  { key: "& task", description: "Run a task in the background" },
  { key: '"think harder"', description: "Force high effort for a single turn" },
  { key: '"ultra think"', description: "Force maximum reasoning depth" },
  { key: '@"agent-name"', description: "Invoke a specific subagent directly", isNew: true },
  { key: "@/path/to/skill", description: "Reference a custom skill directly", isNew: true },
];

export const POWER_COMBOS: PowerCombo[] = [
  { id: "pc1", combo: "claude -c + /compact", description: "Resume last session then immediately free up context space for new work." },
  { id: "pc2", combo: "/hooks + /agents", description: "Auto-trigger specialized sub-agents on file changes (e.g., run security agent when auth files are modified)." },
  { id: "pc3", combo: "--worktree + /batch", description: "Execute large-scale changes across multiple isolated branches simultaneously." },
  { id: "pc4", combo: "/mcp + /skills", description: "Connect to external APIs via MCP and expose them as reusable team skills." },
  { id: "pc5", combo: "/review + /simplify", description: "Perform a standard code review followed by a 3-agent cleanup pass." },
  { id: "pc6", combo: "/loop + /stats", description: "Set up a recurring monitoring task and track usage statistics over time." },
  { id: "pc7", combo: '"ultra think" + /plan', description: "Apply maximum reasoning depth in read-only mode for safe architectural design." },
  { id: "pc8", combo: "/fork + Tab", description: "Branch your conversation and enable extended thinking to explore a difficult alternative." },
  { id: "pc9", combo: "/ultraplan + /teleport", description: "Draft a complex plan using cloud infrastructure, then pull the session to your local terminal.", isNew: true },
  { id: "pc10", combo: "/autofix-pr + /loop", description: "Automatically monitor and fix continuous integration failures on your pull requests.", isNew: true },
  { id: "pc11", combo: '@"agent" + & task', description: "Dispatch a specialized subagent to handle a task in the background.", isNew: true },
  { id: "pc12", combo: "/color + /agents", description: "Assign different prompt bar colors to different agent workspaces for visual tracking.", isNew: true },
  { id: "pc13", combo: "claude -p + jq", description: "Pipe structured JSON output from Claude directly into CLI tools for further processing.", isNew: true },
  { id: "pc14", combo: "/batch + /autofix-pr", description: "Apply updates across multiple worktrees and automatically fix any resulting CI failures.", isNew: true },
  { id: "pc15", combo: "/ultrareview + /diff", description: "Conduct a heavy multi-agent review in the cloud, then inspect changes locally.", isNew: true },
  { id: "pc16", combo: "/team-onboarding + /skills", description: "Package your skills into a tailored team setup guide.", isNew: true },
  { id: "pc17", combo: "/chrome + /vision", description: "Browser control with screenshot verification loop for end-to-end testing.", isNew: true },
  { id: "pc18", combo: "/recap + /export", description: "Summarize the current session then save it to a file for documentation.", isNew: true },
  { id: "pc19", combo: "/insights + /fewer-permission-prompts", description: "Analyze friction points then auto-fix permissions to streamline your workflow.", isNew: true },
  { id: "pc20", combo: "claude -p + --output json", description: "Non-interactive mode with structured JSON output for scripting and automation.", isNew: true },
];

export const ENV_VARS: EnvVar[] = [
  { name: "CLAUDE_CODE_MAX_OUTPUT_TOKENS", description: "Override the maximum number of output tokens per response." },
  { name: "CLAUDE_CODE_DISABLE_NONESSENTIAL", description: "Enable CI mode: disables spinners and update checks for clean pipeline output." },
  { name: "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS", description: "Enable the TeammateTool for multi-agent collaboration." },
  { name: "ENABLE_PROMPT_CACHING_1H", description: "Set the prompt cache time-to-live to 1 hour to reduce costs on repeated contexts.", isNew: true },
  { name: "FORCE_PROMPT_CACHING_5M", description: "Force 5-minute prompt caching for short-lived sessions.", isNew: true },
  { name: "MCP_RESULT_SIZE_LIMIT=500000", description: "Increase the per-tool MCP result size limit up to 500K characters.", isNew: true },
  { name: "CLAUDE_CODE_USE_BEDROCK=1", description: "Route all requests through Amazon Bedrock for enterprise compliance." },
  { name: "CLAUDE_CODE_USE_VERTEX=1", description: "Route all requests through Google Vertex AI infrastructure." },
  { name: "CLAUDE_CODE_SKIP_COMPRESS", description: "Disable automatic compaction of the context window." },
  { name: "CLAUDE_AUTO_MODE=1", description: "Allow the AI classifier to handle permission decisions automatically.", isNew: true },
  { name: "CLAUDE_MONITOR_TOOL=1", description: "Enable real-time background streaming for monitoring tasks.", isNew: true },
  { name: "CLAUDE_COMPUTER_USE=1", description: "Enable native application control directly from the CLI.", isNew: true },
];

export const WORKFLOWS: Workflow[] = [
  {
    id: "new-codebase",
    title: "Understand a New Codebase",
    description: "Quickly orient yourself in an unfamiliar project using Plan Mode for safe, read-only exploration.",
    steps: [
      "Navigate to the project root: cd /path/to/project",
      "Start in Plan Mode to prevent accidental edits: claude --permission-mode plan",
      "Ask for a high-level overview",
      "Drill into specific areas of interest",
    ],
    prompt: "Give me an overview of this codebase. What are the key data models and how is authentication handled?",
  },
  {
    id: "fix-bug",
    title: "Fix a Bug Efficiently",
    description: "Provide the error context and let Claude trace the issue through your codebase, identify the root cause, and implement a fix.",
    steps: [
      "Share the error message or stack trace",
      "Ask Claude to suggest fixes",
      "Apply the chosen fix and verify",
    ],
    prompt: "I'm seeing this error when I run npm test. Suggest a few ways to fix the @ts-ignore in user.ts, then apply the best one and run the tests again.",
  },
  {
    id: "write-tests",
    title: "Write Comprehensive Tests",
    description: "Generate test suites that match your project's existing style, frameworks, and assertion patterns.",
    steps: [
      "Identify untested code",
      "Generate test scaffolding",
      "Add edge case coverage",
      "Run and verify all tests pass",
    ],
    prompt: "Find functions in NotificationsService.swift that are not covered by tests, and add test cases for edge conditions.",
  },
  {
    id: "create-pr",
    title: "Create a Pull Request",
    description: "Automate the tedious parts of version control — staging, commit messages, and PR descriptions.",
    steps: [
      "Summarize your changes",
      "Ask Claude to create the PR",
      "Review and refine the description",
    ],
    prompt: "Summarize the changes I've made to the authentication module and create a PR with a detailed description including security implications.",
  },
  {
    id: "parallel-refactor",
    title: "Large-Scale Parallel Refactor",
    description: "Use worktrees and batch processing to apply changes across multiple branches simultaneously without disrupting your main workspace.",
    steps: [
      "Start Claude with an isolated worktree: claude --worktree",
      "Use /batch to apply changes across branches",
      "Use /autofix-pr to handle any CI failures",
      "Review results with /diff",
    ],
    prompt: "Refactor all API calls in the services/ directory to use the new async/await pattern instead of Promise chains.",
  },
  {
    id: "ci-automation",
    title: "Automate CI with Piping",
    description: "Integrate Claude Code into your shell pipelines and CI/CD workflows for automated analysis and fixes.",
    steps: [
      "Pipe files or logs into Claude using stdin",
      "Use -p flag for non-interactive output",
      "Chain with other tools using pipes",
    ],
    prompt: "cat logs.txt | claude -p 'identify any error patterns and suggest fixes'",
  },
];
