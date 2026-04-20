import { StatusDot } from "@/components/StatusDot";
import { cn, PRIORITY_STYLES, STAGE_LABEL } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type CompanyForCard = {
  id: string;
  slug: string;
  name: string;
  stage: string;
  status: string;
  kpi: string | null;
  priority: string | null;
  tasks: { column: string; completedAt: Date | null }[];
  decisions: { id: string }[];
};

export function CompanyCard({ company }: { company: CompanyForCard }) {
  const focusOpen = company.tasks.filter(
    (t) => t.column === "focus" && !t.completedAt
  ).length;
  const backlog = company.tasks.filter((t) => t.column === "backlog").length;
  const waiting = company.tasks.filter((t) => t.column === "waiting").length;
  const decisionCount = company.decisions.length;

  return (
    <Link
      href={`/companies/${company.slug}`}
      className="group block rounded-lg border border-border bg-surface p-4 hover:border-border-strong transition focus-ring"
    >
      <div className="flex items-center gap-2 mb-2">
        <StatusDot companyId={company.id} status={company.status} />
        <h3 className="font-medium text-[14px] flex-1 truncate">
          {company.name}
        </h3>
        <ArrowUpRight className="h-3.5 w-3.5 text-fg-dim opacity-0 group-hover:opacity-100 transition" />
      </div>

      <div className="flex items-center gap-1.5 mb-3">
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
        <span className="text-[10px] font-mono text-fg-dim uppercase tracking-wider">
          {STAGE_LABEL[company.stage] ?? company.stage}
        </span>
      </div>

      {company.kpi && (
        <div className="text-[12px] text-fg-muted mb-3 line-clamp-2 leading-relaxed">
          {company.kpi}
        </div>
      )}

      <div className="flex items-center gap-3 text-[11px] text-fg-dim">
        <span className="flex items-center gap-1">
          <span aria-hidden>🔥</span>
          <span className={cn(focusOpen > 0 && "text-fg font-semibold")}>
            {focusOpen}
          </span>
        </span>
        <span className="flex items-center gap-1">
          <span aria-hidden>📋</span>
          <span>{backlog}</span>
        </span>
        {waiting > 0 && (
          <span className="flex items-center gap-1">
            <span aria-hidden>⏸️</span>
            <span>{waiting}</span>
          </span>
        )}
        {decisionCount > 0 && (
          <span className="flex items-center gap-1 text-warning ml-auto">
            <span aria-hidden>🤔</span>
            <span className="font-semibold">{decisionCount}</span>
          </span>
        )}
      </div>
    </Link>
  );
}
