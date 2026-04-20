"use server";

import { prisma } from "@/lib/prisma";
import { INBOX_SLUG } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function addTask(
  companyId: string,
  content: string,
  column: string
) {
  const c = content.trim();
  if (!c) return;
  const last = await prisma.task.findFirst({
    where: { companyId, column },
    orderBy: { position: "desc" },
  });
  await prisma.task.create({
    data: {
      companyId,
      content: c,
      column,
      position: (last?.position ?? -1) + 1,
    },
  });
  revalidatePath("/", "layout");
}

export async function toggleTask(taskId: string) {
  const t = await prisma.task.findUnique({ where: { id: taskId } });
  if (!t) return;
  const done = !t.completedAt;
  await prisma.task.update({
    where: { id: taskId },
    data: {
      completedAt: done ? new Date() : null,
      column: done ? "done" : t.column === "done" ? "focus" : t.column,
    },
  });
  revalidatePath("/", "layout");
}

export async function deleteTask(taskId: string) {
  await prisma.task.delete({ where: { id: taskId } });
  revalidatePath("/", "layout");
}

export async function moveTask(taskId: string, column: string) {
  const t = await prisma.task.findUnique({ where: { id: taskId } });
  if (!t) return;
  const last = await prisma.task.findFirst({
    where: { companyId: t.companyId, column },
    orderBy: { position: "desc" },
  });
  await prisma.task.update({
    where: { id: taskId },
    data: { column, position: (last?.position ?? -1) + 1 },
  });
  revalidatePath("/", "layout");
}

export async function moveTaskToCompany(taskId: string, companySlug: string) {
  const target = await prisma.company.findUnique({
    where: { slug: companySlug },
  });
  if (!target) return;
  await prisma.task.update({
    where: { id: taskId },
    data: { companyId: target.id, column: "backlog" },
  });
  revalidatePath("/", "layout");
}

export async function addDecision(companyId: string, content: string) {
  const c = content.trim();
  if (!c) return;
  await prisma.decision.create({
    data: { companyId, content: c },
  });
  revalidatePath("/", "layout");
}

export async function resolveDecision(decisionId: string, resolution?: string) {
  await prisma.decision.update({
    where: { id: decisionId },
    data: {
      resolved: true,
      resolvedAt: new Date(),
      resolution: resolution?.trim() || null,
    },
  });
  revalidatePath("/", "layout");
}

export async function deleteDecision(decisionId: string) {
  await prisma.decision.delete({ where: { id: decisionId } });
  revalidatePath("/", "layout");
}

export async function updateCompanyStatus(companyId: string, status: string) {
  await prisma.company.update({
    where: { id: companyId },
    data: { status },
  });
  revalidatePath("/", "layout");
}

export async function updateCompanyField(
  companyId: string,
  field: "role" | "priority" | "kpi" | "quarterGoal" | "accountable",
  value: string
) {
  await prisma.company.update({
    where: { id: companyId },
    data: { [field]: value.trim() || null },
  });
  revalidatePath("/", "layout");
}

/**
 * Quick capture: parse `@company` and `!priority` tokens, route to that company
 * or to the Inbox pseudo-company if no tag.
 */
export async function quickCapture(
  rawContent: string
): Promise<{ companySlug: string; companyName: string } | null> {
  const text = rawContent.trim();
  if (!text) return null;

  const companySlugMatch = text.match(/@([a-z0-9-]+)/i);
  const prioMatch = text.match(/!(p[0-3]|high|med|low)/i);

  let cleaned = text;
  if (companySlugMatch) cleaned = cleaned.replace(companySlugMatch[0], "");
  if (prioMatch) cleaned = cleaned.replace(prioMatch[0], "");
  cleaned = cleaned.replace(/\s+/g, " ").trim();
  if (!cleaned) return null;

  const companies = await prisma.company.findMany({
    select: { id: true, slug: true, name: true, group: true },
  });

  let target = companies.find((c) => c.slug === INBOX_SLUG) ?? null;
  if (companySlugMatch) {
    const needle = companySlugMatch[1].toLowerCase();
    const hit = companies.find(
      (c) =>
        c.slug.toLowerCase() === needle ||
        c.slug.toLowerCase().startsWith(needle) ||
        c.name.toLowerCase().includes(needle)
    );
    if (hit) target = hit;
  }
  if (!target) return null;

  const column = target.slug === INBOX_SLUG ? "backlog" : "focus";
  const last = await prisma.task.findFirst({
    where: { companyId: target.id, column },
    orderBy: { position: "desc" },
  });

  await prisma.task.create({
    data: {
      companyId: target.id,
      content: cleaned,
      column,
      position: (last?.position ?? -1) + 1,
    },
  });

  revalidatePath("/", "layout");
  return { companySlug: target.slug, companyName: target.name };
}
