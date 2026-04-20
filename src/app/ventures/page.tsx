import { CompanyCard } from "@/components/CompanyCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function VenturesPage() {
  const companies = await prisma.company.findMany({
    where: { group: { not: "system" } },
    orderBy: { position: "asc" },
    include: {
      tasks: { select: { column: true, completedAt: true } },
      decisions: { where: { resolved: false }, select: { id: true } },
    },
  });

  const live = companies.filter(
    (c) => c.group === "thunder" && c.stage === "live"
  );
  const dev = companies.filter(
    (c) => c.group === "thunder" && c.stage === "dev"
  );
  const personal = companies.filter((c) => c.group === "personal");

  return (
    <div className="max-w-6xl mx-auto w-full px-8 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Ventures</h1>
        <p className="text-[13px] text-fg-muted mt-1">
          ภาพรวม {companies.length} ธุรกิจในพอร์ต — กดเข้าแต่ละตัวเพื่อจัดการ task
        </p>
      </header>

      <Section title="Live" count={live.length}>
        {live.map((c) => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </Section>

      <Section title="In development" count={dev.length}>
        {dev.map((c) => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </Section>

      <Section title="Personal" count={personal.length}>
        {personal.map((c) => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </Section>
    </div>
  );
}

function Section({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <div className="flex items-baseline gap-2 mb-3">
        <h2 className="text-[10px] font-semibold uppercase tracking-wider text-fg-dim">
          {title}
        </h2>
        <span className="text-[10px] font-mono text-fg-dim">{count}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {children}
      </div>
    </section>
  );
}
