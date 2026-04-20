# Master Plan — Command Center

Personal broad-control board for Watcharin Kaewmoung's 9 ventures + life.

## Stack

- Next.js 16 (App Router, Turbopack) + React 19
- TypeScript
- Tailwind CSS 4
- Prisma 7 + `@prisma/adapter-better-sqlite3`
- SQLite (local file at `prisma/dev.db`)

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Database

```bash
pnpm dlx prisma migrate dev          # apply migrations
pnpm tsx prisma/seed.ts              # seed 9 companies
pnpm dlx prisma studio               # visual DB editor
```

## Structure

```
src/
├── app/
│   ├── page.tsx                      ← / = Board (9 companies)
│   ├── companies/[slug]/page.tsx     ← company detail + Kanban
│   ├── actions.ts                    ← server actions (CRUD)
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── StatusDot.tsx                 ← click to cycle green/yellow/red
│   ├── AddTaskForm.tsx
│   ├── TaskItem.tsx                  ← toggle / move / delete
│   ├── AddDecisionForm.tsx
│   └── DecisionItem.tsx
├── lib/
│   ├── prisma.ts                     ← singleton client
│   └── utils.ts                      ← cn, ISO-week, color maps
└── generated/prisma/                 ← Prisma client (generated)

prisma/
├── schema.prisma
├── seed.ts
└── dev.db                            ← SQLite file
```

## V1 features

- ✅ Board view: 9 company cards grouped by Live / In Dev / Personal
- ✅ Click card → detail page with Kanban
- ✅ Add task inline per column
- ✅ Check/uncheck task (moves to Done)
- ✅ Move task → next column (hover shows arrow)
- ✅ Delete task
- ✅ Status dot cycle: green → yellow → red
- ✅ Add/resolve/delete decisions
- ✅ External links per company

## V2 ideas (not built yet)

- Drag-drop between columns
- Weekly review form + history
- Dashboard aggregate view (Top 3 across all companies)
- Edit company fields inline (priority, role, KPI)
- Import markdown from `Master plan/` Drive folder
- Mobile PWA
- Cloud DB (Turso) + deploy
- Auth
