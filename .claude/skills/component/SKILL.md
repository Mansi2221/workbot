---
name: component
description: Scaffold a React component with a test file
---

Create a React component named `$ARGUMENTS` in `src/components/`.

## Steps

1. Convert the component name to kebab-case for the file name (e.g., `Notice` → `notice`, `UserCard` → `user-card`).
2. Create `src/components/<kebab-name>.tsx` — a React component that:
   - Exports a named function component (not default export)
   - Uses Tailwind CSS for styling
   - Follows the patterns in `src/components/site-header.tsx`
   - Accepts a `className` prop merged with `cn()` if the project uses it
3. Create `src/components/<kebab-name>.test.tsx` beside it with:
   - A render test using `renderToStaticMarkup` from `react-dom/server`
   - An assertion that the component renders without error
   - Follow the pattern in `src/components/site-header.test.tsx`
4. This project imports components by path and has no barrel files — skip barrel file exports.

## Conventions

- Read `AGENTS.md` for project conventions before writing code.
- Server Components by default — only add `"use client"` when the component needs browser APIs or interactivity.
- Use shadcn/ui primitives from `src/components/ui/` when appropriate.
