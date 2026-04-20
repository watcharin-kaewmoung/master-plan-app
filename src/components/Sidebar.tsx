"use client";

import { cn } from "@/lib/utils";
import {
  ClipboardCheck,
  Inbox,
  LayoutDashboard,
  Sun,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

type CompanyItem = {
  slug: string;
  name: string;
  status: string;
  group: string;
  stage: string;
};

export function Sidebar({
  companies,
  currentWeek,
}: {
  companies: CompanyItem[];
  currentWeek: string;
}) {
  const pathname = usePathname();
  const visible = companies.filter((c) => c.group !== "system");
  const live = visible.filter((c) => c.group === "thunder" && c.stage === "live");
  const dev = visible.filter((c) => c.group === "thunder" && c.stage === "dev");
  const personal = visible.filter((c) => c.group === "personal");

  return (
    <aside className="w-56 shrink-0 flex flex-col border-r border-border bg-surface-2/40 h-screen sticky top-0">
      <div className="px-4 pt-4 pb-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 focus-ring rounded-sm">
          <div className="h-6 w-6 rounded-sm bg-accent grid place-items-center text-accent-fg">
            <Zap className="h-3.5 w-3.5" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold tracking-tight">
            Master Plan
          </span>
        </Link>
        <ThemeToggle />
      </div>

      <nav className="flex-1 overflow-y-auto scroll-thin px-2 pb-4 space-y-5">
        <SidebarGroup>
          <NavLink
            href="/"
            active={pathname === "/"}
            icon={<Sun className="h-3.5 w-3.5" />}
            label="Today"
          />
          <NavLink
            href="/inbox"
            active={pathname.startsWith("/inbox")}
            icon={<Inbox className="h-3.5 w-3.5" />}
            label="Inbox"
          />
          <NavLink
            href="/ventures"
            active={pathname.startsWith("/ventures")}
            icon={<LayoutDashboard className="h-3.5 w-3.5" />}
            label="Ventures"
          />
          <NavLink
            href={`/review/${currentWeek}`}
            active={pathname.startsWith("/review")}
            icon={<ClipboardCheck className="h-3.5 w-3.5" />}
            label="Weekly review"
            hint={currentWeek}
          />
        </SidebarGroup>

        <SidebarSection label="Live">
          {live.map((c) => (
            <CompanyLink
              key={c.slug}
              slug={c.slug}
              name={c.name}
              status={c.status}
              active={pathname === `/companies/${c.slug}`}
            />
          ))}
        </SidebarSection>

        <SidebarSection label="In dev">
          {dev.map((c) => (
            <CompanyLink
              key={c.slug}
              slug={c.slug}
              name={c.name}
              status={c.status}
              active={pathname === `/companies/${c.slug}`}
            />
          ))}
        </SidebarSection>

        {personal.length > 0 && (
          <SidebarSection label="Personal">
            {personal.map((c) => (
              <CompanyLink
                key={c.slug}
                slug={c.slug}
                name={c.name}
                status={c.status}
                active={pathname === `/companies/${c.slug}`}
              />
            ))}
          </SidebarSection>
        )}
      </nav>

      <div className="px-4 py-3 border-t border-border text-[10px] text-fg-dim font-mono">
        <span className="opacity-60">⌘K</span> palette ·{" "}
        <span className="opacity-60">⌘⇧␣</span> capture ·{" "}
        <span className="opacity-60">?</span> help
      </div>
    </aside>
  );
}

function SidebarGroup({ children }: { children: React.ReactNode }) {
  return <div className="space-y-0.5">{children}</div>;
}

function SidebarSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="px-3 pb-1 text-[10px] uppercase tracking-wider text-fg-dim font-semibold">
        {label}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function NavLink({
  href,
  active,
  icon,
  label,
  hint,
}: {
  href: string;
  active: boolean;
  icon: React.ReactNode;
  label: string;
  hint?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-sm text-sm transition focus-ring",
        active
          ? "bg-accent-soft text-accent font-medium"
          : "text-fg-muted hover:bg-surface-2 hover:text-fg"
      )}
    >
      <span
        className={cn(
          "shrink-0",
          active ? "text-accent" : "text-fg-dim"
        )}
      >
        {icon}
      </span>
      <span className="flex-1 truncate">{label}</span>
      {hint && (
        <span className="text-[9px] font-mono text-fg-dim">{hint}</span>
      )}
    </Link>
  );
}

function CompanyLink({
  slug,
  name,
  status,
  active,
}: {
  slug: string;
  name: string;
  status: string;
  active: boolean;
}) {
  return (
    <Link
      href={`/companies/${slug}`}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-sm text-[13px] transition focus-ring",
        active
          ? "bg-accent-soft text-accent font-medium"
          : "text-fg-muted hover:bg-surface-2 hover:text-fg"
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full shrink-0",
          status === "green" && "bg-success",
          status === "yellow" && "bg-warning",
          status === "red" && "bg-danger"
        )}
      />
      <span className="truncate">{name}</span>
    </Link>
  );
}
