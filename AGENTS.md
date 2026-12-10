<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- begin:xcglobal-rules-block -->

# XC Global Platform — Agent Rules & Map

## Tech Stack
- **Framework:** Next.js 16 (App Router, TypeScript, Tailwind CSS)
- **Backend/Auth:** Supabase SSR (`@supabase/ssr`), PostgreSQL with RLS
- **Email:** Resend API (`xcglobalhq.com`, replies route to `xcglobalproject@gmail.com`)
- **Hosting:** Vercel

## Key Directory Map (Jump straight here, do not scan repo)
- `app/page.tsx` & `app/layout.tsx`: Public marketing site & Open Graph metadata
- `app/admin/`: Admin Control Center (`emails/`, `layout.tsx`, etc.)
- `app/growth-os/`: Client portal (`/growth-os`)
- `app/talent-os/`: Talent bench portal (`/talent-os`)
- `app/actions/`: Server Actions (`admin-email.ts`, etc.)
- `app/api/`: Route Handlers (`webhooks/resend-inbound/route.ts`, `admin/emails/inbox/route.ts`)
- `lib/auth.ts`: Role-based guards (`requireRole(["admin"])`)
- `lib/supabase/`: Server, client, and `admin.ts` (`createAdminClient()`) helpers
- `components/`: Reusable UI & currency console components

## Token-Saving & Coding Rules
1. **Zero Broad Searches:** Use the Directory Map above to open only the 1–3 relevant files needed for the task.
2. **Reuse Existing Helpers:** Always use `requireRole`, `createAdminClient`, and existing Tailwind design tokens (`bg-surface-white`, `border-border`, `text-text-*`). Never write duplicate auth or Supabase clients.
3. **Concise Output:** Make targeted edits, run `npx tsc --noEmit` to verify types, and keep summaries brief.
4. **Database Changes:** Output new SQL migrations into `supabase/migrations/` and clearly note if the user needs to paste/run the SQL in Supabase Dashboard.

<!-- END:xcglobal-rules-block -->

