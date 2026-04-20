import { prisma } from "@/lib/prisma";
import { ClipboardCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ week: string }>;
}) {
  const { week } = await params;

  const companies = await prisma.company.findMany({
    where: { group: { not: "system" } },
    orderBy: { position: "asc" },
    include: {
      tasks: {
        where: { completedAt: { not: null } },
        select: { id: true, content: true, completedAt: true },
      },
    },
  });

  const completedThisWeek = companies.flatMap((c) =>
    c.tasks.map((t) => ({ ...t, company: c.name, slug: c.slug }))
  );

  return (
    <div className="max-w-3xl mx-auto w-full px-8 py-10">
      <header className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <ClipboardCheck className="h-5 w-5 text-fg-dim" />
          <h1 className="text-3xl font-semibold tracking-tight">
            Weekly review
          </h1>
          <span className="ml-2 text-[11px] font-mono text-fg-dim">{week}</span>
        </div>
        <p className="text-[13px] text-fg-muted">
          ศุกร์เย็น 30 นาที — ทวนอะไรสำเร็จ อะไรค้าง วางสัปดาห์หน้า
        </p>
      </header>

      <Section title="1. Wins ของสัปดาห์">
        <p className="text-[12px] text-fg-muted mb-2">
          Task ที่ทำเสร็จ — คิดใหม่อีกครั้งว่าอะไรคือ win จริงๆ
        </p>
        {completedThisWeek.length === 0 ? (
          <EmptyBlock>ยังไม่มีอะไรทำเสร็จใน cycle นี้</EmptyBlock>
        ) : (
          <ul className="space-y-1 text-[13px]">
            {completedThisWeek.slice(0, 20).map((t) => (
              <li key={t.id} className="flex gap-2 items-start">
                <span className="text-success mt-0.5">✓</span>
                <span className="text-fg">{t.content}</span>
                <span className="text-[10px] text-fg-dim ml-auto font-mono">
                  {t.company}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="2. Pulse — ธุรกิจไหนเปลี่ยน status?">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {companies.map((c) => (
            <div
              key={c.id}
              className="flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-2"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  c.status === "green"
                    ? "bg-success"
                    : c.status === "yellow"
                      ? "bg-warning"
                      : "bg-danger"
                }`}
              />
              <span className="text-[13px]">{c.name}</span>
              <span className="text-[10px] text-fg-dim ml-auto font-mono">
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="3. Decisions ที่ต้องตัดสินใจ">
        <p className="text-[12px] text-fg-muted">
          (รายการรวมอยู่ในแต่ละ company page — จะ aggregate ที่นี่ใน V2.1)
        </p>
      </Section>

      <Section title="4. Top 3 สัปดาห์หน้า">
        <p className="text-[12px] text-fg-muted">
          เปิดหน้า <strong>Today</strong> → เพิ่ม 3 focus task ในบริษัทที่สำคัญสัปดาห์หน้า
        </p>
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="text-sm font-semibold mb-3 text-fg">{title}</h2>
      <div className="rounded-lg border border-border bg-surface px-4 py-3">
        {children}
      </div>
    </section>
  );
}

function EmptyBlock({ children }: { children: React.ReactNode }) {
  return (
    <div className="py-4 text-center text-[12px] text-fg-dim">{children}</div>
  );
}
