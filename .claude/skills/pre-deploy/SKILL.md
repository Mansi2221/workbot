---
name: pre-deploy
description: Run pre-deployment checks and report pass/fail
disable-model-invocation: true
---

Run these 4 checks and report a pass/fail summary table. Do not fix anything — only report.

## Inline commands

```sh
pnpm typecheck
```

```sh
pnpm test
```

```sh
grep -rn "console\.log" src/ --include="*.ts" --include="*.tsx" || echo "No console.log found"
```

```sh
node -e "
const fs = require('fs');
const path = require('path');
const examplePath = path.join(process.cwd(), '.env.example');
if (!fs.existsSync(examplePath)) { console.log('No .env.example found — skipping env check'); process.exit(0); }
const required = fs.readFileSync(examplePath, 'utf8').split('\n').map(l => l.split('=')[0].trim()).filter(Boolean).filter(l => !l.startsWith('#'));
const envPath = path.join(process.cwd(), '.env.local');
const envVars = fs.existsSync(envPath) ? Object.fromEntries(fs.readFileSync(envPath, 'utf8').split('\n').filter(l => l && !l.startsWith('#')).map(l => l.split('=').map(s => s.trim()))) : {};
const missing = required.filter(k => !envVars[k] && !process.env[k]);
if (missing.length) { console.log('Missing env vars: ' + missing.join(', ')); } else { console.log('All required env vars are set'); }
"
```

## Output format

Print a table with columns: Check, Result (pass or fail), Details. End with a verdict: **READY TO DEPLOY** or **NOT READY**.
