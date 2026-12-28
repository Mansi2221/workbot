---
name: write-test
description: Rules for writing tests in this project
---

# Write Test

When writing tests, follow these rules:

1. **Use Vitest, not Jest.** This project uses Vitest as its test runner. Do not use Jest APIs or install Jest packages.
2. **Test file location.** Place all test files in `src/__tests__/`. Name them `<subject>.test.ts` or `<subject>.test.tsx`.
3. **Explicit imports.** Import test utilities from `vitest` explicitly:
   ```ts
   import { describe, test, expect, vi } from "vitest";
   ```
   Do not rely on globals even though they are enabled in the config.
4. **Run tests before committing.** Always run `pnpm test` and confirm all tests pass before creating a commit.

## Example

```tsx
// src/__tests__/feature-card.test.tsx
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FeatureCard } from "@/components/feature-card";

describe("FeatureCard", () => {
  test("renders title and description", () => {
    render(<FeatureCard title="Hello" description="World" />);
    expect(screen.getByText("Hello")).toBeDefined();
    expect(screen.getByText("World")).toBeDefined();
  });
});
```
