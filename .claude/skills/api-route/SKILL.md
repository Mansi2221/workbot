---
name: api-route
description: Scaffold a Next.js API route with Zod validation and tests
---

Create a Next.js API route named `$0` with methods from the remaining arguments (default: `GET`).

## Steps

1. Install `zod` if it is not already in `package.json`: run `pnpm add zod`.
2. Create `src/app/api/$0/types.ts`:
   - Define Zod schemas for the request body and response
   - Export inferred TypeScript types using `z.infer`
3. Create `src/app/api/$0/route.ts`:
   - Export one async function per requested method (`GET`, `POST`, etc.)
   - Parse and validate request input with the Zod schemas
   - Return `400` with `{ error: string, issues: ZodIssue[] }` on validation failure
   - Return `404` with `{ error: "Not found" }` for missing resources
   - Return `409` with `{ error: "Conflict" }` for conflicts
   - Return `200` with the response type on success
   - Use `NextRequest` and `NextResponse` from `next/server`
4. Create `src/app/api/$0/route.test.ts`:
   - One test per method that calls the handler with valid input and asserts 200
   - One test per method with invalid input that asserts 400
   - Import the handler directly and call it with a `new Request()`

## Conventions

- Read `AGENTS.md` for project conventions before writing code.
- Follow the patterns in `src/app/api/health/route.ts` for the route handler style.
