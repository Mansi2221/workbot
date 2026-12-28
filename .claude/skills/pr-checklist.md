---
name: pr-checklist
description: Checklist and rules for pull requests in this project
---

# PR Checklist

When creating or reviewing a pull request, enforce these rules:

1. **Run checks before merging.** Both `pnpm check` and `pnpm test` must pass with zero errors and zero warnings.
2. **One feature per PR.** Each pull request should address a single feature, fix, or chore. Do not bundle unrelated changes.
3. **Branch naming.** Branch names must start with one of:
   - `feat/` — new features
   - `fix/` — bug fixes
   - `chore/` — maintenance, deps, config
4. **No `console.log` in production code.** Remove all `console.log` statements before opening a PR. Logging utilities or `console.error`/`console.warn` for genuine error handling are acceptable.

## Pre-PR Verification

```bash
pnpm check    # lint + format + typecheck + build
pnpm test     # all tests pass
grep -rn 'console\.log' src/ --include='*.ts' --include='*.tsx'  # should return nothing
```
