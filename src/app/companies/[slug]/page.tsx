import { AddDecisionForm } from "@/components/AddDecisionForm";
import { AddTaskForm } from "@/components/AddTaskForm";
import { DecisionItem } from "@/components/DecisionItem";
import { StatusDot } from "@/components/StatusDot";
import { TaskItem } from "@/components/TaskItem";
import { prisma } from "@/lib/prisma";
import {
  cn,
  COLUMN_META,
  ColumnKey,
  PRIORITY_STYLES,
  STAGE_LABEL,
} from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = await prisma.company.findUnique({
    where: { slug },
    include: {
      tasks: { orderBy: { position: "asc" } },
      decisions: { orderBy: [{ resolved: "asc" }, { createdAt: "desc" }] },
      links: { orderBy: { position: "asc" } },
    },
  });

  if (!company) notFound();

  const cols: ColumnKey[] = ["focus", "backlog", "waiting", "done"];
  const pendingDecisions = company.decisions.filter((d) => !d.resolved);

  return (
    <div className="max-w-7xl mx-auto w-full px-8 py-8">
      <header className="mb-5">
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <StatusDot companyId={company.id} status={company.status} />
          <h1 className="text-2xl font-semibold tracking-tight">
            {company.name}
          </h1>
          <span className="text-[10px] uppercase tracking-wider text-fg-dim font-mono">
            {STAGE_LABEL[company.stage] ?? company.stage}
          </span>
          {company.priority && (
            <span
              className={cn(
                "text-[10px] font-mono font-medium border px-1.5 py-0.5 rounded-xs",
                PRIORITY_STYLES[
                  company.priority as keyof typeof PRIORITY_STYLES
                ]
              )}
            >
              {company.priority}
            </span>
          )}
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        <MetaField label="Role" value={company.role} />
        <MetaField label="KPI" value={company.kpi} />
        <MetaField label="Quarter goal" value={company.quarterGoal} />
        <MetaField label="Accountable" value={company.accountable} />
      </div>

      {company.links.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {company.links.map((l) => (
            <a
              key={l.id}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] bg-surface border border-border rounded-sm px-2 py-1 hover:border-border-strong hover:text-accent transition focus-ring"
            >
              {l.label}
              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
            </a>
          ))}
        </div>
      )}

      {company.snapshot && (
        <div className="rounded-lg border border-border bg-surface-2/50 p-3 text-[12px] leading-relaxed text-fg-muted mb-6">
          📌 {company.snapshot}
        </div>
      )}

      {/* Kanban */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8">
        {cols.map((col) => {
          const tasks = company.tasks.filter((t) => t.column === col);
          const meta = COLUMN_META[col];
          const overWip = meta.max && tasks.length > meta.max;
          const nearWip = meta.max && tasks.length === meta.max;
          return (
            <div
              key={col}
              className="rounded-lg border border-border bg-surface min-h-[200px] flex flex-col"
            >
              <div className="px-3 py-2 flex items-center justify-between border-b border-border">
                <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                  <span aria-hidden>{meta.emoji}</span>
                  {meta.label}
                </h3>
                <span
                  className={cn(
                    "text-[10px] font-mono",
                    overWip && "text-danger font-semibold",
                    nearWip && "text-warning font-semibold",
                    !overWip && !nearWip && "text-fg-dim"
                  )}
                >
                  {tasks.length}
                  {meta.max ? `/${meta.max}` : ""}
                </span>
              </div>
              <div className="flex flex-col gap-0 p-1.5 flex-1 scroll-thin overflow-y-auto max-h-[60vh]">
                {tasks.map((t) => (
                  <TaskItem key={t.id} task={t} />
                ))}
                {col !== "done" && (
                  <div className="mt-0.5">
                    <AddTaskForm companyId={company.id} column={col} compact />
                  </div>
                )}
                {tasks.length === 0 && col === "done" && (
                  <div className="text-[11px] text-fg-dim text-center py-4">
                    —
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Decisions */}
      <section className="rounded-lg border border-border bg-surface">
        <div className="px-3 py-2 border-b border-border flex items-center justify-between">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
            🤔 Decisions
          </h3>
          <span className="text-[10px] font-mono text-fg-dim">
            {pendingDecisions.length} pending
          </span>
        </div>
        <div className="p-1.5">
          {company.decisions.map((d) => (
            <DecisionItem key={d.id} decision={d} />
          ))}
          <div className="mt-0.5">
            <AddDecisionForm companyId={company.id} />
          </div>
        </div>
      </section>
    </div>
  );
}

function MetaField({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div className="rounded-sm border border-border bg-surface px-3 py-2">
      <div className="text-[9px] uppercase tracking-wider text-fg-dim font-semibold">
        {label}
      </div>
      <div className="text-[12px] mt-0.5 truncate text-fg">
        {value || <span className="text-fg-dim">—</span>}
      </div>
    </div>
  );
}
