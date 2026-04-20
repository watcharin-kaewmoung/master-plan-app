import { AddTaskForm } from "@/components/AddTaskForm";
import { TaskItem } from "@/components/TaskItem";
import { prisma } from "@/lib/prisma";
import { INBOX_SLUG } from "@/lib/utils";
import { Inbox as InboxIcon } from "lucide-react";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function InboxPage() {
  const inbox = await prisma.company.findUnique({
    where: { slug: INBOX_SLUG },
    include: {
      tasks: {
        where: { completedAt: null },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!inbox) notFound();

  const otherCompanies = await prisma.company.findMany({
    where: { group: { not: "system" } },
    select: { slug: true, name: true },
    orderBy: { position: "asc" },
  });

  return (
    <div className="max-w-3xl mx-auto w-full px-8 py-10">
      <header className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <InboxIcon className="h-5 w-5 text-fg-dim" />
          <h1 className="text-3xl font-semibold tracking-tight">Inbox</h1>
        </div>
        <p className="text-[13px] text-fg-muted">
          task ที่ยังไม่ได้จัดเข้าบริษัท — triage ทุกวันเพื่อไม่ให้ค้าง
        </p>
      </header>

      <div className="rounded-lg border border-border bg-surface overflow-hidden">
        <div className="px-3 py-2 border-b border-border bg-surface-2/50 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-fg-muted uppercase tracking-wider">
            Unsorted
          </span>
          <span className="text-[10px] font-mono text-fg-dim">
            {inbox.tasks.length}
          </span>
        </div>
        <div className="py-1 px-2">
          {inbox.tasks.map((t) => (
            <InboxTaskRow
              key={t.id}
              task={t}
              companies={otherCompanies}
            />
          ))}
          <AddTaskForm companyId={inbox.id} column="backlog" />
        </div>
      </div>

      <div className="mt-4 text-[11px] text-fg-dim">
        💡 ใช้ <kbd className="font-mono border border-border rounded-xs px-1 bg-surface">⌘⇧␣</kbd>{" "}
        ทุกที่ในแอพเพื่อ quick-capture ลง Inbox — ระบุ{" "}
        <kbd className="font-mono border border-border rounded-xs px-1 bg-surface">@slug</kbd>{" "}
        เพื่อส่งตรงเข้าบริษัท
      </div>
    </div>
  );
}

function InboxTaskRow({
  task,
  companies,
}: {
  task: {
    id: string;
    content: string;
    column: string;
    completedAt: Date | null;
  };
  companies: { slug: string; name: string }[];
}) {
  return (
    <div className="flex items-start gap-2 group">
      <div className="flex-1">
        <TaskItem task={task} showColumnMove={false} />
      </div>
      <MoveToCompanyMenu taskId={task.id} companies={companies} />
    </div>
  );
}

function MoveToCompanyMenu(_props: {
  taskId: string;
  companies: { slug: string; name: string }[];
}) {
  // Placeholder for future move-to-company menu — for V2 keep inline,
  // rely on quick-capture + moveTaskToCompany server action.
  return null;
}
