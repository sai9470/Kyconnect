# KyConnect — Database Structure & Backend APIs (V1)

Derived from the current React prototype (`src/types.ts`, role workspaces, pipelines).

---

## 1. Domain summary

Multi-tenant B2B staffing platform with **7 roles**:

| Role | Primary domain |
|---|---|
| Recruiter | Jobs, applicants, network, talent search |
| Bench Sales | Candidate onboard → approval → hotlist → client submittals |
| Job Seeker | Profile, assessments, applications, chats, placement |
| Employer Admin | Approvals, clients/MSA, team seats, subscription |
| Hiring Manager | Shortlists, interviews, scorecards |
| End Client | Reqs, vendors, timesheets |
| Platform Admin | KYC, trust, RTR disputes, fraud |

**Core hubs:** `Organization` → `User` · `Candidate` ↔ `Job` via `Submittal` · `ClientAccount` ↔ vendors.

---

## 2. Recommended database tables (normalized)

### Identity & tenancy
| Table | Purpose |
|---|---|
| `organizations` | Staffing agency / employer / MSP / end-client tenant |
| `users` | Login identity (email, password hash, status) |
| `memberships` | User ↔ org + `user_role` + seat flags |
| `user_profiles` | Bio, phone, LinkedIn, hotlist visibility, prefs |
| `team_permissions` | Per-member permission bits (approve jobs, view rates, …) |

### Candidates & hotlist
| Table | Purpose |
|---|---|
| `candidates` | Durable candidate profile |
| `candidate_skills` | M:N skills |
| `hotlist_posts` | Feed/share posts (optional media) |
| `saved_candidates` | User bookmarks |
| `candidate_approvals` | Employer Admin approval queue |
| `approved_bench_candidates` | Post-approval bench roster snapshot |

### Jobs & pipeline
| Table | Purpose |
|---|---|
| `jobs` | Requirements / postings |
| `job_skills` | M:N |
| `job_applicants` | Direct applications (seeker or recruiter) |
| `submittals` | Candidate→job pipeline cycle |
| `submittal_stage_events` | Stage history / audit |
| `interviews` | Scheduled interviews on a submittal |
| `scorecards` | HM interview feedback |
| `onboarding_phases` | Post-placement checklist items |
| `placements` | Placed assignment snapshot |

### Assessments
| Table | Purpose |
|---|---|
| `assessment_templates` | Catalog |
| `job_tagged_assessments` | Job ↔ template |
| `assessment_attempts` | Seeker attempts + scores |

### Network & messaging
| Table | Purpose |
|---|---|
| `connections` | User↔user (pending/connected) |
| `partner_requests` | Submittal proposal / interview query / bench partnership |
| `chat_threads` | Recruiter↔seeker (or B2B) threads |
| `chat_messages` | Messages |
| `notifications` | In-app alerts |

### Clients, vendors, docs, time
| Table | Purpose |
|---|---|
| `client_accounts` | MSA clients of an agency |
| `client_requisitions` | End-client reqs |
| `vendor_relationships` | Client ↔ vendor agency tiers |
| `documents` | MSA, RTR, Offer, NDA, Resume, I-9, … |
| `timesheets` | Consultant hours for approval |

### Billing & platform
| Table | Purpose |
|---|---|
| `subscriptions` | Org plan + seats |
| `invoices` | Billing history |
| `agency_kyc` | Platform KYC / COI |
| `trust_records` | ID / company verification |
| `rtr_disputes` | Dual-agency RTR conflicts |
| `fraud_cases` | Fraud escalations |
| `disputes` | General moderation disputes |

### Reference
| Table | Purpose |
|---|---|
| `skills` | Skill catalog |
| `locations` | Country / state / city |
| `visa_types` | Country-scoped visa options |

---

## 3. Key relationships

```
organizations 1──N memberships N──1 users
organizations 1──N candidates
organizations 1──N jobs
organizations 1──N client_accounts
organizations 1──1 subscriptions 1──N invoices

candidates N──M jobs  (via submittals / job_applicants)
submittals 1──N interviews
submittals 1──N onboarding_phases
submittals 0──1 placements
jobs 0──1 job_tagged_assessments
users N──M users  (connections)
users 1──N chat_threads 1──N chat_messages
client_accounts N──M organizations (vendor_relationships)
```

---

## 4. ER diagram (complete, field-level)

**Canonical file:** [`KyConnect-ER-Complete.mmd`](./KyConnect-ER-Complete.mmd) (also copied as `KyConnect-ER-Diagram.mmd`)

| Metric | Count |
|---|---:|
| Tables / entities | **72** |
| Relationships | **130** |
| Attribute coverage | Every UI field from `types.ts` + role screens (approvals, scorecards, KYC, RTR, fraud, timesheets, subscription, chat, assessments, portfolio, etc.) |

Open the `.mmd` in any Mermaid viewer / VS Code Mermaid preview for the full interactive ERD.

---

## 5. Backend API catalog (V1)

Base: `/api/v1` · Auth: Bearer JWT · Multi-tenant via `X-Org-Id` or token claim.

### 5.1 Auth
| Method | Path | Notes |
|---|---|---|
| POST | `/auth/signup` | Role-aware wizard payload |
| POST | `/auth/login` | Email + password (+ optional role) |
| POST | `/auth/forgot-password` | Send reset |
| POST | `/auth/reset-password` | Token + new password |
| POST | `/auth/logout` | Invalidate session |
| GET | `/auth/me` | Current user + memberships |
| PATCH | `/users/me` | Profile / prefs |
| PATCH | `/users/me/password` | Change password |

### 5.2 Organizations & team
| Method | Path | Notes |
|---|---|---|
| GET | `/orgs/me` | Current org |
| PATCH | `/orgs/me` | Branding / settings |
| GET | `/orgs/me/members` | Team seats |
| POST | `/orgs/me/members/invite` | Invite + role + permissions |
| PATCH | `/orgs/me/members/:id` | Role / status / permissions |
| DELETE | `/orgs/me/members/:id` | Remove seat |
| GET | `/orgs/directory` | Staffing company browse |
| POST | `/orgs/:id/save` | Save company |

### 5.3 Candidates & hotlist
| Method | Path | Notes |
|---|---|---|
| GET | `/candidates` | Search / filters |
| POST | `/candidates` | Create / onboard |
| GET | `/candidates/:id` | Detail |
| PATCH | `/candidates/:id` | Edit |
| DELETE | `/candidates/:id` | Soft delete |
| POST | `/candidates/:id/hotlist` | Publish to hotlist |
| POST | `/candidates/:id/save` | Bookmark |
| DELETE | `/candidates/:id/save` | Unsave |
| GET | `/hotlist` | Feed |
| GET | `/public/talent` | Public talent |

### 5.4 Approvals (Employer Admin)
| Method | Path | Notes |
|---|---|---|
| GET | `/approvals/candidates` | Queue |
| PATCH | `/approvals/candidates/:id` | In review / revise |
| POST | `/approvals/candidates/:id/approve` | Approve + assign bench |
| POST | `/approvals/candidates/:id/activate` | Destination hotlist \| onboarded |
| GET | `/approvals/jobs` | Req approval queue |
| POST | `/approvals/jobs/:id/approve` | Approve req |
| POST | `/approvals/jobs/:id/revise` | Request revision |

### 5.5 Jobs
| Method | Path | Notes |
|---|---|---|
| GET | `/jobs` | List (role-scoped) |
| POST | `/jobs` | Create posting / req |
| GET | `/jobs/:id` | Detail + applicants summary |
| PATCH | `/jobs/:id` | Update / status |
| GET | `/jobs/search` | Filtered search |
| GET | `/public/jobs` | Public jobs |
| GET | `/jobs/:id/applicants` | Applicants funnel |
| PATCH | `/jobs/:id/applicants/:applicantId` | Stage change |

### 5.6 Submittals / pipeline
| Method | Path | Notes |
|---|---|---|
| GET | `/submittals` | Pipeline list |
| POST | `/jobs/:id/submittals` | Submit candidate(s) + RTR flag |
| GET | `/submittals/:id` | Detail + interviews |
| PATCH | `/submittals/:id/stage` | Advance / reject |
| POST | `/submittals/:id/interviews` | Schedule |
| PATCH | `/interviews/:id` | Complete / reschedule / feedback |
| POST | `/submittals/:id/placement` | Mark placed |
| PATCH | `/onboarding-phases/:id` | Complete phase |

### 5.7 Hiring Manager
| Method | Path | Notes |
|---|---|---|
| GET | `/hm/shortlists` | Pending review |
| PATCH | `/hm/shortlists/:id` | Schedule / pass |
| GET | `/hm/interviews` | Upcoming |
| GET | `/hm/scorecards` | Due / done |
| POST | `/hm/scorecards` | Submit scores |
| PATCH | `/hm/scorecards/:id` | Update |

### 5.8 Assessments
| Method | Path | Notes |
|---|---|---|
| GET | `/assessments/templates` | Catalog |
| GET | `/assessments/mine` | Seeker attempts |
| POST | `/assessments/:id/start` | Start attempt |
| POST | `/assessments/:id/submit` | Submit answers / score |
| POST | `/assessments/invite` | Admin or recruiter+HM invite |
| PUT | `/jobs/:id/tagged-assessment` | Attach template |

### 5.9 Network & chat
| Method | Path | Notes |
|---|---|---|
| GET | `/connections` | Network |
| POST | `/connections/:userId/request` | Connect |
| POST | `/connections/:id/accept` | Accept |
| GET | `/partner-requests` | Inbox |
| PATCH | `/partner-requests/:id` | Accept / decline |
| GET | `/chats/threads` | Threads |
| POST | `/chats/threads` | Initiate |
| GET | `/chats/threads/:id/messages` | History |
| POST | `/chats/threads/:id/messages` | Send |
| PATCH | `/chats/threads/:id` | Archive / read |

### 5.10 Notifications & documents
| Method | Path | Notes |
|---|---|---|
| GET | `/notifications` | List |
| POST | `/notifications/read-all` | Mark read |
| PATCH | `/notifications/:id/read` | Single |
| GET | `/documents` | Vault |
| POST | `/documents` | Upload metadata + URL |
| PATCH | `/documents/:id` | Status |
| DELETE | `/documents/:id` | Remove |

### 5.11 Clients, vendors, timesheets
| Method | Path | Notes |
|---|---|---|
| CRUD | `/client-accounts` | Agency clients |
| CRUD | `/client-requisitions` | End-client reqs |
| GET/PATCH | `/vendors` | Vendor relationships |
| POST | `/client-requisitions/:id/distribute` | Send to vendors |
| GET | `/timesheets` | List |
| POST | `/timesheets` | Submit hours |
| POST | `/timesheets/:id/approve` | Approve |
| POST | `/timesheets/:id/reject` | Reject |

### 5.12 Subscription & analytics
| Method | Path | Notes |
|---|---|---|
| GET | `/subscription` | Current plan |
| POST | `/subscription/change-plan` | Change cycle/plan |
| GET | `/subscription/invoices` | History |
| GET | `/analytics/overview` | Role-scoped KPIs |
| GET | `/analytics/recruiter-performance` | Leaderboard |
| GET | `/analytics/bench-performance` | Leaderboard |
| GET | `/analytics/pipeline` | Funnel by status |

### 5.13 Platform admin
| Method | Path | Notes |
|---|---|---|
| GET/PATCH | `/admin/kyc` | Agency KYC |
| GET/PATCH | `/admin/trust` | Trust records |
| GET/PATCH | `/admin/rtr-disputes` | RTR arbitration |
| GET/PATCH | `/admin/fraud` | Fraud cases |
| GET/PATCH | `/admin/disputes` | Moderation |
| GET | `/admin/agencies` | Directory |

### 5.14 Settings / help
| Method | Path | Notes |
|---|---|---|
| GET/PATCH | `/settings` | Workspace prefs |
| GET | `/help/articles` | Static help (optional CMS) |

---

## 6. Suggested tech stack (backend)

| Layer | Suggestion |
|---|---|
| API | Node (NestJS/Express) or Python (FastAPI) |
| DB | PostgreSQL |
| Auth | JWT + refresh; optional OAuth (LinkedIn) |
| Files | S3-compatible object storage |
| Realtime | WebSocket / SSE for chat + notifications |
| Jobs | Queue for email, assessment scoring hooks |

---

## 7. Implementation notes

1. Collapse `JobApplicant`, `SubmittalCycle`, and `CandidateInterviewCycle` into **one submittal/application model** + stage history.
2. Store rates as `numeric` + `currency` + `pay_unit` (not `"$85/hr"` strings).
3. Always FK to `users` / `organizations` / `candidates` / `jobs` — avoid denormalized name strings as source of truth.
4. Soft-delete + audit columns (`created_at`, `updated_at`, `deleted_at`) on all primary tables.
5. Row-level tenancy: every query filtered by `organization_id` (except platform admin).
