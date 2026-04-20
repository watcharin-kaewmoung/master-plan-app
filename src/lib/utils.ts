import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getIsoWeek(date = new Date()): string {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNum = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );
  return `${d.getUTCFullYear()}-W${String(weekNum).padStart(2, "0")}`;
}

export function formatDateTH(date = new Date()): string {
  return date.toLocaleDateString("th-TH", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const STATUS_DOT = {
  green: "bg-success",
  yellow: "bg-warning",
  red: "bg-danger",
} as const;

export const PRIORITY_STYLES = {
  P0: "bg-danger/12 text-danger border-danger/25",
  P1: "bg-warning/12 text-warning border-warning/25",
  P2: "bg-accent/12 text-accent border-accent/25",
  P3: "bg-fg-muted/12 text-fg-muted border-fg-muted/25",
} as const;

export const STAGE_LABEL: Record<string, string> = {
  live: "Live",
  dev: "In Dev",
  idea: "Idea",
};

export const COLUMN_META = {
  focus: { label: "Focus", emoji: "🔥", max: 3 },
  backlog: { label: "Backlog", emoji: "📋", max: null },
  waiting: { label: "Waiting", emoji: "⏸️", max: null },
  done: { label: "Done", emoji: "✅", max: null },
} as const;

export type ColumnKey = keyof typeof COLUMN_META;

export const INBOX_SLUG = "inbox";
