"use client";

import { updateCompanyStatus } from "@/app/actions";
import { cn } from "@/lib/utils";
import { useTransition } from "react";

type Props = {
  companyId: string;
  status: string;
  size?: "sm" | "md";
};

export function StatusDot({ companyId, status, size = "md" }: Props) {
  const [pending, startTransition] = useTransition();
  const order = ["green", "yellow", "red"] as const;
  const next =
    order[(order.indexOf(status as (typeof order)[number]) + 1) % order.length];
  const dim = size === "sm" ? "h-2 w-2" : "h-2.5 w-2.5";

  return (
    <button
      title={`Status: ${status} — click to cycle`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        startTransition(() => {
          updateCompanyStatus(companyId, next);
        });
      }}
      className={cn(
        "inline-block rounded-full shrink-0 transition hover:ring-2 hover:ring-offset-2 hover:ring-fg-dim/30",
        dim,
        status === "green" && "bg-success",
        status === "yellow" && "bg-warning",
        status === "red" && "bg-danger",
        pending && "opacity-50"
      )}
    />
  );
}
