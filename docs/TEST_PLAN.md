# KyConnect Test Plan

## Context

KyConnect is a multi-role B2B staffing exchange:

- **Public/Auth:** landing, signup, login, forgot password, public jobs/talent  
- **Recruiter:** home feed, search talent, jobs, post job, applicants, saved, network, companies, requests, chats, utilities  
- **Bench Sales:** onboard, search requirements, hotlist, edit candidate, submissions, shared network/utilities  
- **Job Seeker:** assessment gate, profile, dashboard, jobs, chats, placement (own signup extras)  
- **Employer Admin / HM / End Client / Platform Admin:** role dashboards + utilities  
- **Third parties (stubs):** LinkedIn OAuth, email/SMTP, S3, Stripe, IDV, realtime chat  

## Unit tests (backend — pytest)

| Area | Covers |
|------|--------|
| Auth | register, login, wrong password, End Client signup rejected, forgot/reset, JWT me, **role mismatch rejected (no auto-membership)** |
| RBAC / membership | login only with existing membership, `/auth/me` payload |
| Candidates / onboard | CRUD, onboard → approval |
| Jobs / apply | create, list, public list, seeker apply |
| Submittals | create, advance stage |
| Network / saved | connections, partner requests, saved items |
| Chats | thread + message |
| Notifications / analytics / settings | list, read-all, overview, patch prefs |
| Documents | upload stub storage metadata |
| Employer / HM / Client / Admin | approvals, clients, team, subscription checkout stub, shortlists, scorecards, reqs, vendors, timesheets, trust/IDV, disputes |
| Integrations | stub ports return `disabled` / placeholder payloads when flags off |

**Does not cover:** pixel UI, browser navigation, visual regressions.

## E2E tests (Playwright)

| Suite | Covers |
|-------|--------|
| `auth.spec` | Landing CTAs, login success/fail, forgot password, LinkedIn stub, role-mismatch reject |
| `public.spec` | Public jobs + talent browse |
| `recruiter.spec` | Sidebar tabs + panel IDs + Post a Job CTA |
| `bench.spec` | Sidebar + Onboard Candidate CTA |
| `seeker.spec` | Locked → assessment / unlocked Public Profile + Post-Placement |
| `seeker-bench-mode.spec` | Pass All unlock → toggle bench-sales → restricted nav |
| `employer.spec` | Sidebar + Stripe upgrade stub |
| `hm-client-admin.spec` | HM/client/admin nav, timesheet approve, Start IDV |
| `shared-utils.spec` | Notifications, analytics, documents, settings, help, mocks health |
| `deep-flows.spec` | All-role login, Pass All unlock, Simulate Fail gate, create-job publish, ATS stub, candidate card, messaging dock, account settings, mark-all-read, docs upload control, bench search/hotlist, employer approve, clients, admin disputes, timesheet reject, HM shortlists, Employer Admin signup org step, header role switch |

Shared **test data** lives in `e2e/fixtures/testData.ts` (demo users, passwords, seed IDs).  
Page objects in `e2e/pages/` keep flows DRY.  
Third-party calls go through `kyconnect-mocks` (WireMock-style FastAPI) or Playwright route interception.

## Artifacts

- Playwright: screenshots on every test (pass + fail), JSON report, HTML report  
- Test Console UI (`kyconnect-test-console`): lists cases, last run status, annotated screenshots  
