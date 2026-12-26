Review the current changes in this repo before they are committed.

1. Run `git diff` and `git status` to see what changed.
2. Check the diff against the rules in CLAUDE.md, especially: no secrets, Stripe signatures verified, schema changes made through Drizzle migrations, shared types kept in `packages/shared`.
3. Run `pnpm typecheck` and `pnpm lint`.
4. Report findings grouped as blocking, should-fix, and nits. Include file and line references.
