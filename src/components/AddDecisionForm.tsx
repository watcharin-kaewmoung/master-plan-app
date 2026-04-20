"use client";

import { addDecision } from "@/app/actions";
import { Plus } from "lucide-react";
import { useRef, useState, useTransition } from "react";

export function AddDecisionForm({ companyId }: { companyId: string }) {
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
        className="flex items-center gap-1.5 text-[12px] text-fg-dim hover:text-fg hover:bg-surface-2 transition px-2 py-1.5 rounded-sm focus-ring"
      >
        <Plus className="h-3 w-3" />
        Add decision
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
          await addDecision(companyId, trimmed);
          setContent("");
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
        placeholder="decision ที่ต้องตัดสิน…"
        className="w-full bg-surface border border-border-strong rounded-sm px-2 py-1.5 text-[13px] text-fg outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder:text-fg-dim transition"
      />
    </form>
  );
}
