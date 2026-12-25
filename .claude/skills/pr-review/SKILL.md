---
name: pr-review
description: Run 3 parallel reviewer subagents on a pull request
---

Review a pull request from 3 angles using subagents that run in parallel.

## Getting the diff

- If `$ARGUMENTS` is a PR number: use `gh pr diff $ARGUMENTS`
- If `$ARGUMENTS` is empty: use `git diff main...HEAD`

## Subagents

Launch all 3 subagents in parallel using the Agent tool. Each subagent gets this prompt:

> Review this diff for [your angle]. Get the diff by running: `[diff command]`

The 3 subagents are:

1. **bug-hunter** — looks for logic errors, edge cases, unhandled null/undefined, and race conditions
2. **performance-reviewer** — looks for N+1 queries, unnecessary re-renders, missing memoization, and bundle size
3. **security-reviewer** — looks for injection risks, auth gaps, exposed secrets, and unsafe data handling

## Merging results

After all 3 subagents report back, write one unified review:

1. Group findings by severity: **Critical**, **Warning**, **Info**
2. Merge duplicates — if two reviewers found the same issue, keep one and note both reviewers
3. Each finding must show:
   - Which reviewer found it (bug-hunter, performance, or security)
   - File and line number
   - Issue description
   - Suggested fix
4. End with a **Verdict**: APPROVE, REQUEST CHANGES, or COMMENT
