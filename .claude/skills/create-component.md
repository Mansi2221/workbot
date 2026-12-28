---
name: create-component
description: Rules for creating React components in this project
---

# Create Component

When creating a new React component, follow these rules:

1. **Server Components by default.** Do not add `"use client"` unless the component needs browser APIs, hooks, or event handlers.
2. **TypeScript with explicit props.** Define a `Props` type or interface and annotate the component parameter. No `any`.
3. **Tailwind for styling.** Use Tailwind utility classes. Do not create CSS modules or separate stylesheets.
4. **File location.** Place components in `src/components/`. Only shadcn/ui primitives go in `src/components/ui/`.
5. **Kebab-case file naming.** Use `feature-card.tsx`, not `FeatureCard.tsx` or `featureCard.tsx`.
6. **Named exports only.** Use `export function ComponentName` — no `export default`.

## Example

```tsx
// src/components/feature-card.tsx

type Props = {
  title: string;
  description: string;
};

export function FeatureCard({ title, description }: Props) {
  return (
    <div className="rounded-lg border p-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
```
