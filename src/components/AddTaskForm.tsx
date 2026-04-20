"use client";

import { addTask } from "@/app/actions";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { useRef, useState, useTransition } from "react";

type Props = {
  companyId: string;
  column: string;
  compact?: boolean;
};

export function AddTaskForm({ companyId, column, compact = false }: Props) {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState("");
  const [pending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  if (!open) {
    return (
      <button
        onClick={() => {
          setOpen(true);
          setTimeout(() => inputRef.current?.focus(), 30);
        }}
        className={cn(
          "flex items-center gap-1.5 w-full rounded-sm text-fg-dim hover:text-fg hover:bg-surface-2 transition focus-ring",
          compact ? "text-[11px] px-1.5 py-1" : "text-[12px] px-2 py-1.5"
        )}
      >
        <Plus className="h-3 w-3" strokeWidth={2} />
        Add task
      </button>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const trimmed = content.trim();
        if (!trimmed) return setOpen(false);
        startTransition(async () => {
          await addTask(companyId, trimmed, column);
          setContent("");
          // keep focused for rapid entry
          inputRef.current?.focus();
        });
      }}
    >
      <input
        ref={inputRef}
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onBlur={() => {
          if (!content.trim()) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setContent("");
            setOpen(false);
          }
        }}
        disabled={pending}
        placeholder="พิมพ์ task แล้วกด Enter…"
        className="w-full bg-surface border border-border-strong rounded-sm px-2 py-1.5 text-[13px] text-fg outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder:text-fg-dim transition"
      />
    </form>
  );
}
