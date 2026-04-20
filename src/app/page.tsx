import { AddTaskForm } from "@/components/AddTaskForm";
import { StatusDot } from "@/components/StatusDot";
import { TaskItem } from "@/components/TaskItem";
import { prisma } from "@/lib/prisma";
import { formatDateTH, getIsoWeek, INBOX_SLUG } from "@/lib/utils";
import { Calendar, Flame } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function TodayPage() {
  const companies = await prisma.company.findMany({
    where: { group: { not: "system" } },
    orderBy: { position: "asc" },
    include: {
      tasks: {
        where: { column: "focus", completedAt: null },
        orderBy: { position: "asc" },
      },
      decisions: {
        where: { resolved: false },
        orderBy: { createdAt: "desc" },
        take: 3,
      },
    },
  });

  const withFocus = companies.filter((c) => c.tasks.length > 0);
  const noFocus = companies.filter((c) => c.tasks.length === 0);

  const totalFocus = companies.reduce((a, c) => a + c.tasks.length, 0);
  const totalDecisions = companies.reduce((a, c) => a + c.decisions.length, 0);

  const week = getIsoWeek();
  const today = formatDateTH();

  return (
    <div className="max-w-4xl mx-auto w-full px-8 py-10">
      <header className="mb-8">
        <div className="flex items-start justify-between gap-4 mb-1">
          <h1 className="text-3xl font-semibold tracking-tight text-fg">
            วันนี้
          </h1>
          <div className="flex items-center gap-3 text-[11px] text-fg-dim font-mono">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3 w-3" />
              {today}
            </span>
            <span>·</span>
            <span>{week}</span>
          </div>
        </div>
        <p className="text-[13px] text-fg-muted">
          {totalFocus > 0 ? (
            <>
              มี <strong className="text-fg font-semibold">{totalFocus}</strong>{" "}
              focus task ใน{" "}
              <strong className="text-fg font-semibold">
                {withFocus.length}
              </strong>{" "}
              บริษัทที่ต้องทำวันนี้
              {totalDecisions > 0 && (
                <>
                  {" "}
                  · <span className="text-warning">{totalDecisions}</span>{" "}
                  decision รอตัดสินใจ
                </>
              )}
            </>
          ) : (
            "ยังไม่มี focus task สำหรับสัปดาห์นี้ — เปิดบริษัทที่ต้องลุยแล้วเพิ่ม 3 อย่างก่อน"
          )}
        </p>
      </header>

      {withFocus.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-6">
          {withFocus.map((c) => (
            <CompanyFocus key={c.id} company={c} />
          ))}
        </div>
      )}

      {noFocus.length > 0 && (
        <section className="mt-10 pt-6 border-t border-border">
          <h3 className="text-[10px] uppercase tracking-wider text-fg-dim font-semibold mb-3">
            Quiet · ไม่มี focus
          </h3>
          <div className="flex flex-wrap gap-2">
            {noFocus.map((c) => (
              <Link
                key={c.id}
                href={`/companies/${c.slug}`}
                className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg hover:border-border-strong transition focus-ring"
              >
                <StatusDot
                  companyId={c.id}
                  status={c.status}
                  size="sm"
                />
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function CompanyFocus({
  company,
}: {
  company: {
    id: string;
    slug: string;
    name: string;
    status: string;
    priority: string | null;
    tasks: { id: string; content: string; column: string; completedAt: Date | null }[];
    decisions: { id: string; content: string; resolved: boolean; deadline: Date | null }[];
  };
}) {
  return (
    <section className="rounded-lg border border-border bg-surface overflow-hidden">
      <div className="px-4 py-2.5 flex items-center gap-2 border-b border-border bg-surface-2/50">
        <StatusDot companyId={company.id} status={company.status} />
        <Link
          href={`/companies/${company.slug}`}
          className="text-[13px] font-medium hover:text-accent transition"
        >
          {company.name}
        </Link>
        {company.priority && (
          <span className="text-[10px] font-mono text-fg-dim">
            {company.priority}
          </span>
        )}
        <Flame className="h-3 w-3 text-warning ml-auto" />
        <span className="text-[10px] font-mono text-fg-dim">
          {company.tasks.length}/3
        </span>
      </div>
      <div className="py-1 px-2">
        {company.tasks.map((t) => (
          <TaskItem key={t.id} task={t} showColumnMove={false} />
        ))}
        {company.tasks.length < 3 && (
          <AddTaskForm companyId={company.id} column="focus" />
        )}
      </div>
      {company.decisions.length > 0 && (
        <div className="border-t border-border px-4 py-2 bg-surface-2/30">
          <div className="text-[10px] text-fg-dim mb-1 font-semibold uppercase tracking-wider">
            Decisions pending
          </div>
          <ul className="space-y-0.5">
            {company.decisions.map((d) => (
              <li key={d.id} className="text-[12px] text-fg-muted">
                🤔 {d.content}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function EmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-border-strong bg-surface-2/30 py-16 px-6 text-center">
      <div className="text-sm text-fg-muted mb-1">ยังไม่มี focus task</div>
      <div className="text-[12px] text-fg-dim">
        กด <kbd className="font-mono border border-border rounded-xs px-1 py-0.5 bg-surface">⌘K</kbd>{" "}
        เพื่อไปบริษัทที่ต้องวาง Top 3 ของสัปดาห์ หรือ{" "}
        <kbd className="font-mono border border-border rounded-xs px-1 py-0.5 bg-surface">⌘⇧␣</kbd>{" "}
        เพื่อ quick capture
      </div>
    </div>
  );
}
