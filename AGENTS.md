<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design System & UI Architecture (Lime)

This project uses the **Lime** design system from `design.how`. Always read and follow `.agents/skills/lime/SKILL.md` (and `.claude/skills/lime/SKILL.md`) before building or editing any UI.

### Mandatory Design Workflow
1. **Reference the main design skills first**: Check `.agents/skills/lime/SKILL.md`, `.agents/skills/ui-review/SKILL.md`, and `.agents/skills/token-mapping/SKILL.md` before writing markup. When adding or using a Lime primitive, read `https://design.how/systems/lime/components/<name>.md` and install via `npx shadcn@latest add https://design.how/r/lime/<name>.json`.
2. **Check existing components for reusability before creating new ones**: Search `components/lime/ui/` and `components/` before adding a new component. Never duplicate markup or custom wrappers for buttons, badges, cards, dialogs, tabs, or lists when an existing component or variant already handles the job.
3. **Build robust components with proper variants for consistency**: Parameterize shared visual and behavioral differences through explicit `variant` and `size` props (using `class-variance-authority` and `@/lib/lime/utils`) rather than one-off inline classes. Keep sibling controls at uniform sizes and consistent variants.
4. **Tokens, scope, and single primary action**: Keep UI scoped under `.lime` with `LimePortalProvider`. Use Lime tokens only (`--page`, `--surface`, `--fg`, `--accent`, etc.) and never raw hex colors or arbitrary pixel values. Keep one `variant="primary"` button per view.
5. **No AI copy habits**: Avoid em dashes, exclamation hype, empty marketing buzzwords, and unnecessary filler labels. Use crisp, domain-accurate copy and `@number-flow/react` for dynamic numbers where helpful.
6. **Lint before finishing**: Always run `npx eslint -c lime.eslint.config.mjs .` and fix every reported error.
