<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# hier-loop

Fresh App Router starter: Next.js 16.4.6, React 19.3.1, Tailwind CSS v4, shadcn/ui (`base-nova` style on `@base-ui/react`).

## Commands

Use npm (`package-lock.json` is the lockfile).

- `npm run dev` / `npm run build` / `npm run start`
- `npm run lint` — runs `eslint` directly (flat config in `eslint.config.mjs`; Next 16 has no `next lint`)
- `npm run typecheck` — `tsc --noEmit`
- `npm run format` — rewrites **all** `*.{ts,tsx}` files; for one file use `npx prettier --write <path>`
- No test runner or tests are configured. Verify with `npm run lint` and `npm run typecheck`; also build when routing/config changes.

## Quirks that matter

- Tailwind v4 has **no `tailwind.config.*`**. Theme tokens live in `app/globals.css` via `@theme inline` and CSS variables; keep new tokens there.
- Prettier is LF, no semicolons, double quotes, 80 columns, with `prettier-plugin-tailwindcss` pointed at `app/globals.css`. Some existing files still have semicolons; lint does not enforce Prettier.
- `cn` comes from the **`cn` npm package**, not `clsx`/`tailwind-merge`. UI primitives import `import { cn } from "cn"`; `lib/utils.ts` just re-exports it. Match the existing file's import style.
- Path alias `@/*` maps to the repo root, not `src/`. App Router entrypoints are `app/layout.tsx` and `app/page.tsx`; `hooks/` is currently empty.
- Add shadcn components with `npx shadcn@latest add <name>`; aliases are defined in `components.json` (`@/components/ui`, `@/lib`, etc.).
- Theme is next-themes with the `class` attribute. The `d` key toggles dark mode except while typing in inputs/contenteditable; root `<html>` uses `suppressHydrationWarning`.
