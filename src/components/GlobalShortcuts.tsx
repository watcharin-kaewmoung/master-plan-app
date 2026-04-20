"use client";

import { quickCapture } from "@/app/actions";
import { cn, INBOX_SLUG } from "@/lib/utils";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  ArrowRight,
  ClipboardCheck,
  Command as CmdIcon,
  Inbox,
  LayoutDashboard,
  Plus,
  Sparkles,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

type CompanyItem = {
  id: string;
  slug: string;
  name: string;
  status: string;
  group: string;
};

export function GlobalShortcuts({
  companies,
  currentWeek,
}: {
  companies: CompanyItem[];
  currentWeek: string;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [captureOpen, setCaptureOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const visible = companies.filter((c) => c.group !== "system");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const tag = target.tagName;
      const typing =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        target.isContentEditable ||
        target.getAttribute("role") === "textbox";

      // Cmd/Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      // Cmd/Ctrl+Shift+Space — quick capture
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.code === "Space") {
        e.preventDefault();
        setCaptureOpen(true);
        return;
      }
      // ? — help
      if (e.key === "?" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setHelpOpen(true);
        return;
      }
      // / — also opens palette (search)
      if (e.key === "/" && !typing) {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }
      // g then letter — vim-style jump
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const runAction = useCallback(
    (fn: () => void) => {
      setPaletteOpen(false);
      fn();
    },
    [setPaletteOpen]
  );

  return (
    <>
      {/* Command Palette */}
      <Dialog.Root open={paletteOpen} onOpenChange={setPaletteOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[540px] max-w-[92vw] z-50 rounded-lg border border-border-strong bg-surface shadow-[var(--shadow-pop)] overflow-hidden"
          >
            <Dialog.Title className="sr-only">Command Palette</Dialog.Title>
            <Command label="Command Menu" loop>
              <div className="flex items-center gap-2 px-4 border-b border-border">
                <CmdIcon className="h-3.5 w-3.5 text-fg-dim shrink-0" />
                <Command.Input placeholder="Type a command or search…" />
                <kbd className="text-[10px] font-mono text-fg-dim">ESC</kbd>
              </div>
              <Command.List>
                <Command.Empty>ไม่มีผลลัพธ์</Command.Empty>

                <Command.Group heading="Navigate">
                  <Command.Item
                    onSelect={() => runAction(() => router.push("/"))}
                  >
                    <Sun className="h-3.5 w-3.5 text-fg-dim" />
                    Today
                    <span className="ml-auto text-[10px] font-mono text-fg-dim">
                      G T
                    </span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runAction(() => router.push("/inbox"))}
                  >
                    <Inbox className="h-3.5 w-3.5 text-fg-dim" />
                    Inbox
                    <span className="ml-auto text-[10px] font-mono text-fg-dim">
                      G I
                    </span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runAction(() => router.push("/ventures"))}
                  >
                    <LayoutDashboard className="h-3.5 w-3.5 text-fg-dim" />
                    Ventures board
                    <span className="ml-auto text-[10px] font-mono text-fg-dim">
                      G V
                    </span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runAction(() => router.push(`/review/${currentWeek}`))
                    }
                  >
                    <ClipboardCheck className="h-3.5 w-3.5 text-fg-dim" />
                    Weekly review — {currentWeek}
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Companies">
                  {visible.map((c) => (
                    <Command.Item
                      key={c.id}
                      value={`go ${c.name} ${c.slug}`}
                      onSelect={() =>
                        runAction(() =>
                          router.push(`/companies/${c.slug}`)
                        )
                      }
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full shrink-0",
                          c.status === "green" && "bg-success",
                          c.status === "yellow" && "bg-warning",
                          c.status === "red" && "bg-danger"
                        )}
                      />
                      {c.name}
                      <ArrowRight className="ml-auto h-3 w-3 text-fg-dim" />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Create">
                  <Command.Item
                    onSelect={() =>
                      runAction(() => {
                        setCaptureOpen(true);
                      })
                    }
                  >
                    <Plus className="h-3.5 w-3.5 text-fg-dim" />
                    Quick capture task
                    <span className="ml-auto text-[10px] font-mono text-fg-dim">
                      ⌘⇧␣
                    </span>
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Preferences">
                  <Command.Item
                    onSelect={() =>
                      runAction(() =>
                        setTheme(resolvedTheme === "dark" ? "light" : "dark")
                      )
                    }
                  >
                    <Sparkles className="h-3.5 w-3.5 text-fg-dim" />
                    Toggle{" "}
                    {resolvedTheme === "dark" ? "light" : "dark"} mode
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runAction(() => setHelpOpen(true))}
                  >
                    <CmdIcon className="h-3.5 w-3.5 text-fg-dim" />
                    Show keyboard shortcuts
                    <span className="ml-auto text-[10px] font-mono text-fg-dim">
                      ?
                    </span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Quick Capture */}
      <QuickCaptureDialog
        open={captureOpen}
        onOpenChange={setCaptureOpen}
        companies={visible}
      />

      {/* Keyboard Help */}
      <KeyboardHelp open={helpOpen} onOpenChange={setHelpOpen} />
    </>
  );
}

function QuickCaptureDialog({
  open,
  onOpenChange,
  companies,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  companies: CompanyItem[];
}) {
  const [content, setContent] = useState("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const submit = () => {
    const trimmed = content.trim();
    if (!trimmed) return;
    startTransition(async () => {
      const result = await quickCapture(trimmed);
      setContent("");
      onOpenChange(false);
      if (result?.companySlug && result.companySlug !== INBOX_SLUG) {
        toast.success(`เพิ่มใน ${result.companyName}`, {
          action: {
            label: "เปิด",
            onClick: () => router.push(`/companies/${result.companySlug}`),
          },
        });
      } else {
        toast.success("เพิ่มใน Inbox", {
          action: {
            label: "ไป Inbox",
            onClick: () => router.push("/inbox"),
          },
        });
      }
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 w-[520px] max-w-[92vw] z-50 rounded-lg border border-border-strong bg-surface shadow-[var(--shadow-pop)] overflow-hidden"
        >
          <Dialog.Title className="sr-only">Quick capture</Dialog.Title>
          <div className="px-4 py-3 flex items-center gap-2 border-b border-border">
            <Plus className="h-3.5 w-3.5 text-accent shrink-0" />
            <input
              autoFocus
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submit();
                } else if (e.key === "Escape") {
                  onOpenChange(false);
                }
              }}
              disabled={pending}
              placeholder="เพิ่ม task… ใช้ @company !priority เพื่อ tag"
              className="flex-1 bg-transparent outline-none text-sm text-fg placeholder:text-fg-dim"
            />
          </div>
          <div className="px-4 py-2 text-[10px] text-fg-dim flex items-center gap-3">
            <span>
              <kbd className="font-mono">@</kbd>
              {companies.slice(0, 3).map((c, i) => (
                <span key={c.slug} className="font-mono">
                  {i > 0 ? " | " : " "}
                  {c.slug}
                </span>
              ))}
              {companies.length > 3 && (
                <span className="font-mono"> | …</span>
              )}
            </span>
            <span>·</span>
            <span>
              <kbd className="font-mono">!p0</kbd>{" "}
              <kbd className="font-mono">!p1</kbd>{" "}
              <kbd className="font-mono">!p2</kbd>
            </span>
            <span className="ml-auto">
              <kbd className="font-mono">Enter</kbd> save ·{" "}
              <kbd className="font-mono">Esc</kbd> cancel
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function KeyboardHelp({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const rows = [
    { keys: ["⌘", "K"], label: "Open command palette" },
    { keys: ["⌘", "⇧", "Space"], label: "Quick capture task" },
    { keys: ["/"], label: "Focus search / open palette" },
    { keys: ["?"], label: "Show this help" },
    { keys: ["⌘", "Z"], label: "Undo last destructive action" },
    { keys: ["Esc"], label: "Close dialog / cancel" },
  ];
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] max-w-[92vw] z-50 rounded-lg border border-border-strong bg-surface shadow-[var(--shadow-pop)] p-5"
        >
          <Dialog.Title className="text-sm font-semibold mb-3">
            Keyboard shortcuts
          </Dialog.Title>
          <div className="space-y-1.5">
            {rows.map((r) => (
              <div
                key={r.label}
                className="flex items-center justify-between py-1 text-[13px]"
              >
                <span className="text-fg">{r.label}</span>
                <span className="flex items-center gap-1">
                  {r.keys.map((k, i) => (
                    <kbd
                      key={i}
                      className="inline-flex h-5 min-w-5 items-center justify-center rounded-xs border border-border bg-surface-2 px-1.5 font-mono text-[10px] text-fg-muted"
                    >
                      {k}
                    </kbd>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
