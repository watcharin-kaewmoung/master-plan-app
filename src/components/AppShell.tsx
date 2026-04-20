import { prisma } from "@/lib/prisma";
import { getIsoWeek } from "@/lib/utils";
import { Sidebar } from "./Sidebar";
import { GlobalShortcuts } from "./GlobalShortcuts";

export async function AppShell({ children }: { children: React.ReactNode }) {
  const companies = await prisma.company.findMany({
    orderBy: { position: "asc" },
    select: {
      id: true,
      slug: true,
      name: true,
      status: true,
      group: true,
      stage: true,
    },
  });

  const currentWeek = getIsoWeek();

  return (
    <div className="flex min-h-screen bg-bg text-fg">
      <Sidebar companies={companies} currentWeek={currentWeek} />
      <main className="flex-1 min-w-0">{children}</main>
      <GlobalShortcuts companies={companies} currentWeek={currentWeek} />
    </div>
  );
}
