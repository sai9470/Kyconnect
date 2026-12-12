# KyConnect (Frontend)

React 19 + Vite + TypeScript + Tailwind UI for the KyConnect B2B staffing exchange.

## Features

- Multi-role workspaces: Recruiter, Bench Sales, Job Seeker, Employer Admin, Hiring Manager, End Client, Platform Admin
- Auth: email/password, forgot password, LinkedIn stub, role-gated login
- Public Jobs / Public Talent browse
- Assessments gate for seekers, hotlist/jobs/network for staffing roles
- Wired to FastAPI (`kyconnect-api`) with stubbed third-party integrations

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Requires API on `:8000` (see sibling `kyconnect-api`).

Demo login: `recruiter@kyconnect.demo` / `Password123!`

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Vite app on port 3000 |
| `npm run build` | Production build |
| `npm run storybook` | UI kit Storybook |
| `npm run test:e2e` | Playwright E2E (API + app + mocks must be up) |
| `npm run test:e2e:ui` | Playwright UI mode |
| `npm run test:e2e:report` | Open HTML report |

## E2E

Specs live under `e2e/` (page objects + shared fixtures). Annotated screenshots go to `test-results/` for the **kyconnect-test-console**.

```bash
# terminals: API :8000, mocks :8090, this app :3000
npx playwright install chromium
npm run test:e2e
```

## Related packages

| Package | Port | Role |
|---------|------|------|
| [kyconnect-api](https://github.com/sai9470/kyconnect-api) | 8000 | FastAPI backend |
| [kyconnect-mocks](https://github.com/sai9470/kyconnect-mocks) | 8090 | Third-party mock server |
| [kyconnect-test-console](https://github.com/sai9470/kyconnect-test-console) | 3200 | Playwright results UI |
| [kyconnect-screen-atlas](https://github.com/sai9470/kyconnect-screen-atlas) | 3100 | Screen / role map for Cursor |

## Stack

React 19 · Vite 6 · TypeScript · Tailwind 4 · Playwright · Storybook
