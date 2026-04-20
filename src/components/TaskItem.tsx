"use client";

import { deleteTask, moveTask, toggleTask } from "@/app/actions";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { Check, MoveRight, Trash2 } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";

type Task = {
  id: string;
  content: string;
  column: string;
  completedAt: Date | null;
};

const NEXT_COLUMN: Record<string, string> = {
  focus: "backlog",
  backlog: "waiting",
  waiting: "focus",
  done: "focus",
};

export function TaskItem({
  task,
  showColumnMove = true,
}: {
  task: Task;
  showColumnMove?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [optimisticDone, setOptimisticDone] = useOptimistic(
    !!task.completedAt,
    (_, next: boolean) => next
  );

  const onToggle = () => {
    startTransition(async () => {
      setOptimisticDone(!optimisticDone);
      await toggleTask(task.id);
    });
  };

  const onMove = () => {
    startTransition(async () => {
      await moveTask(task.id, NEXT_COLUMN[task.column]);
    });
  };

  const onDelete = () => {
    startTransition(async () => {
      await deleteTask(task.id);
      toast.success("Task deleted", {
        description: task.content.slice(0, 60),
      });
    });
  };

  return (
    <motion.div
      layout
      layoutId={task.id}
      transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
      className={cn(
        "group flex items-start gap-2 px-2 py-1.5 rounded-sm transition-colors",
        "hover:bg-surface-2",
        pending && "opacity-60"
      )}
    >
      <button
        onClick={onToggle}
        aria-label={optimisticDone ? "Mark as not done" : "Mark as done"}
        className={cn(
          "mt-0.5 h-4 w-4 shrink-0 rounded-xs border grid place-items-center transition focus-ring",
          optimisticDone
            ? "bg-accent border-accent text-accent-fg"
            : "border-border-strong hover:border-accent"
        )}
      >
        {optimisticDone && <Check className="h-3 w-3" strokeWidth={3} />}
      </button>

      <span
        className={cn(
          "text-[13px] leading-relaxed flex-1 min-w-0 break-words",
          optimisticDone && "line-through text-fg-muted"
        )}
      >
        {task.content}
      </span>

      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 shrink-0">
        {showColumnMove && !optimisticDone && (
          <button
            title={`Move → ${NEXT_COLUMN[task.column]}`}
            onClick={onMove}
            className="h-5 w-5 grid place-items-center rounded-xs text-fg-dim hover:text-accent hover:bg-surface focus-ring"
          >
            <MoveRight className="h-3 w-3" />
          </button>
        )}
        <button
          title="Delete"
          onClick={onDelete}
          className="h-5 w-5 grid place-items-center rounded-xs text-fg-dim hover:text-danger hover:bg-surface focus-ring"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
    </motion.div>
  );
}
