export type HookCategory =
  | "Security"
  | "Code Quality"
  | "Testing"
  | "Git"
  | "Notifications"
  | "Logging"
  | "Context"
  | "Workflow";

export interface Hook {
  /** Stable slug, unique across the list. */
  id: string;
  name: string;
  category: HookCategory;
  /** 1–2 sentences of plain text, at most 200 characters. */
  description: string;
  /** https://github.com/<owner>/<repo>[/tree/...] */
  repoUrl: string;
}

const KARANB192 = "https://github.com/karanb192/claude-code-hooks/tree/main/plugins";

export const hooks: Hook[] = [
  {
    id: "auto-stage",
    name: "Auto Stage",
    category: "Git",
    description:
      "Runs git add on each file Claude edits or writes, so git status shows what Claude touched.",
    repoUrl: `${KARANB192}/auto-stage`,
  },
  {
    id: "block-dangerous-commands",
    name: "Block Dangerous Commands",
    category: "Security",
    description:
      "Blocks rm -rf ~, fork bombs, curl piped to sh and force pushes to main before they run.",
    repoUrl: `${KARANB192}/block-dangerous-commands`,
  },
  {
    id: "cc-safety-net",
    name: "CC Safety Net",
    category: "Security",
    description:
      "Blocks destructive Git and file commands, and access to secrets, before a tool call runs.",
    repoUrl: "https://github.com/kenryu42/cc-safety-net",
  },
  {
    id: "claude-code-toast",
    name: "Claude Code Toast",
    category: "Notifications",
    description:
      "Shows a macOS toast message when Claude Code is waiting for you to respond.",
    repoUrl: "https://github.com/eyalzh/claude-code-toast",
  },
  {
    id: "claude-organize",
    name: "Claude Organize",
    category: "Workflow",
    description:
      "Sorts the temporary scripts and docs Claude creates into proper folders.",
    repoUrl: "https://github.com/ramakay/claude-organizer",
  },
  {
    id: "claude-reflect",
    name: "Claude Reflect",
    category: "Context",
    description:
      "Captures your corrections and preferences as you work, then syncs them to CLAUDE.md and AGENTS.md.",
    repoUrl: "https://github.com/BayramAnnakov/claude-reflect",
  },
  {
    id: "claudio",
    name: "Claudio",
    category: "Notifications",
    description:
      "Plays contextual sounds for tool calls, prompts, notifications and completions.",
    repoUrl: "https://github.com/ctoth/claudio",
  },
  {
    id: "format-code",
    name: "Format Code",
    category: "Code Quality",
    description:
      "Formats edited files with ruff (Python) or Prettier (JS, TS, JSON, Markdown and more).",
    repoUrl: `${KARANB192}/format-code`,
  },
  {
    id: "git-safety",
    name: "Git Safety",
    category: "Git",
    description:
      "Blocks pushes to main, protected-branch deletion and destructive gh CLI commands.",
    repoUrl: `${KARANB192}/git-safety`,
  },
  {
    id: "multi-agent-observability",
    name: "Multi-Agent Observability",
    category: "Logging",
    description:
      "A real-time dashboard for hook events from concurrent Claude Code agents.",
    repoUrl:
      "https://github.com/disler/claude-code-hooks-multi-agent-observability",
  },
  {
    id: "notify-permission",
    name: "Notify Permission",
    category: "Notifications",
    description:
      "Sends a Slack alert when Claude needs your permission or input, so you can stop watching the terminal.",
    repoUrl: `${KARANB192}/notify-permission`,
  },
  {
    id: "plannotator",
    name: "Plannotator",
    category: "Workflow",
    description:
      "Annotate the agent's plans and code changes in your browser and send feedback back.",
    repoUrl: "https://github.com/backnotprop/plannotator",
  },
  {
    id: "post-compact-reminder",
    name: "Post-Compact Reminder",
    category: "Context",
    description:
      "Reminds Claude to re-read AGENTS.md after context compaction.",
    repoUrl: "https://github.com/Dicklesworthstone/post_compact_reminder",
  },
  {
    id: "prompt-injection-defender",
    name: "Prompt Injection Defender",
    category: "Security",
    description:
      "Scans tool outputs for prompt injection attempts and warns Claude.",
    repoUrl:
      "https://github.com/lasso-security/claude-hooks/tree/dev/.claude/skills/prompt-injection-defender",
  },
  {
    id: "protect-secrets",
    name: "Protect Secrets",
    category: "Security",
    description:
      "Stops Claude from reading, modifying or exfiltrating sensitive files such as .env, SSH keys and cloud credentials.",
    repoUrl: `${KARANB192}/protect-secrets`,
  },
  {
    id: "protect-tests",
    name: "Protect Tests",
    category: "Testing",
    description:
      "Blocks deleting, renaming away or skip-disabling tests to make a suite pass instead of fixing the code.",
    repoUrl: `${KARANB192}/protect-tests`,
  },
  {
    id: "session-logger",
    name: "Session Logger",
    category: "Logging",
    description:
      "Writes a Markdown log of each session's files and commands, with best-effort redaction.",
    repoUrl: `${KARANB192}/session-logger`,
  },
  {
    id: "smart-approve",
    name: "Smart Approve",
    category: "Security",
    description:
      "Checks each part of a compound bash command against your allow and deny rules.",
    repoUrl: "https://github.com/liberzon/claude-hooks",
  },
  {
    id: "tdd-guard",
    name: "TDD Guard",
    category: "Testing",
    description:
      "Blocks code written without a failing test, or beyond what the tests require.",
    repoUrl: "https://github.com/nizos/tdd-guard",
  },
];
