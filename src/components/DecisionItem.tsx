"use client";

import { deleteDecision, resolveDecision } from "@/app/actions";
import { cn } from "@/lib/utils";
import { Check, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useTransition } from "react";
import { toast } from "sonner";

type Decision = {
  id: string;
  content: string;
  deadline: Date | null;
  resolved: boolean;
};

export function DecisionItem({ decision }: { decision: Decision }) {
  const [pending, startTransition] = useTransition();

  return (
    <motion.div
      layout
      layoutId={`decision-${decision.id}`}
      transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
      className={cn(
        "group flex items-start gap-2 px-2 py-2 rounded-sm hover:bg-surface-2 transition-colors",
        pending && "opacity-60",
        decision.resolved && "opacity-50"
      )}
    >
      <span className="mt-0.5 text-sm shrink-0">🤔</span>
      <span
        className={cn(
          "text-[13px] leading-relaxed flex-1 min-w-0 break-words",
          decision.resolved && "line-through"
        )}
      >
        {decision.content}
        {decision.deadline && (
          <span className="ml-2 text-[10px] text-danger font-mono">
            · due {new Date(decision.deadline).toLocaleDateString("th-TH")}
          </span>
        )}
      </span>

      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 shrink-0">
        {!decision.resolved && (
          <button
            title="Mark resolved"
            onClick={() =>
              startTransition(async () => {
                await resolveDecision(decision.id);
                toast.success("Decision resolved");
              })
            }
            className="h-5 w-5 grid place-items-center rounded-xs text-fg-dim hover:text-success hover:bg-surface focus-ring"
          >
            <Check className="h-3 w-3" />
          </button>
        )}
        <button
          title="Delete"
          onClick={() =>
            startTransition(async () => {
              await deleteDecision(decision.id);
              toast.success("Decision deleted");
            })
          }
          className="h-5 w-5 grid place-items-center rounded-xs text-fg-dim hover:text-danger hover:bg-surface focus-ring"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
    </motion.div>
  );
}
