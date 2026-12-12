# KyConnect ER Diagram

All 72 tables with PK/FK. Full column list: [KyConnect-ER-Complete.md](./KyConnect-ER-Complete.md)

```mermaid
erDiagram
  ORGANIZATIONS ||--o{ MEMBERSHIPS : employs
  USERS ||--o{ MEMBERSHIPS : joins
  USERS ||--|| USER_PROFILES : has
  MEMBERSHIPS ||--|| TEAM_PERMISSIONS : grants
  ORGANIZATIONS ||--o| ORGANIZATION_BRANDING : branded_as
  USERS ||--o{ PASSWORD_RESET_TOKENS : requests
  USERS ||--o{ AUTH_SESSIONS : opens
  USERS ||--o{ ORGANIZATION_SAVES : bookmarks
  ORGANIZATIONS ||--o{ ORGANIZATION_SAVES : saved
  COUNTRIES ||--o{ STATES : contains
  STATES ||--o{ CITIES : contains
  COUNTRIES ||--o{ VISA_TYPES : offers
  SKILLS ||--o{ CANDIDATE_SKILLS : tagged
  SKILLS ||--o{ JOB_SKILLS : required
  SKILLS ||--o{ ASSESSMENT_TEMPLATE_SKILLS : covers
  ORGANIZATIONS ||--o{ CANDIDATES : owns
  USERS ||--o{ CANDIDATES : posted_by
  CANDIDATES ||--o{ CANDIDATE_SKILLS : has
  CANDIDATES ||--o{ HOTLIST_POSTS : featured_in
  USERS ||--o{ HOTLIST_POSTS : authored
  USERS ||--o{ SAVED_CANDIDATES : bookmarks
  CANDIDATES ||--o{ SAVED_CANDIDATES : saved
  USERS ||--o{ CANDIDATE_LIKES : likes
  CANDIDATES ||--o{ CANDIDATE_LIKES : liked
  USERS ||--o{ CANDIDATE_NOTES : writes
  CANDIDATES ||--o{ CANDIDATE_NOTES : annotated
  CANDIDATES ||--o{ PORTFOLIO_PROJECTS : showcases
  PORTFOLIO_PROJECTS ||--o{ PORTFOLIO_PROJECT_FEATURES : has
  PORTFOLIO_PROJECTS ||--o{ PORTFOLIO_PROJECT_TECH : uses
  CANDIDATES ||--o{ CANDIDATE_APPROVALS : submitted_as
  USERS ||--o{ CANDIDATE_APPROVALS : submitted_by
  CANDIDATES ||--o| APPROVED_BENCH_CANDIDATES : becomes
  ORGANIZATIONS ||--o{ JOBS : posts
  USERS ||--o{ JOBS : created_by
  CLIENT_ACCOUNTS ||--o{ JOBS : for_client
  JOBS ||--o{ JOB_SKILLS : requires
  JOBS ||--o{ JOB_CYCLE_EVENTS : timeline
  JOBS ||--o| JOB_FILL_DETAILS : filled_as
  JOBS ||--o| JOB_TAGGED_ASSESSMENTS : tagged
  ASSESSMENT_TEMPLATES ||--o{ JOB_TAGGED_ASSESSMENTS : template
  JOBS ||--o{ JOB_APPLICANTS : receives
  CANDIDATES ||--o{ JOB_APPLICANTS : applicant
  JOBS ||--o{ JOB_VIEWS : tracked
  USERS ||--o{ SAVED_JOBS : saves
  JOBS ||--o{ SAVED_JOBS : saved
  JOBS ||--o{ REQUISITION_APPROVALS : approval_of
  CLIENT_REQUISITIONS ||--o{ CLIENT_REQ_VENDOR_DISTRIBUTIONS : distributed_to
  VENDOR_RELATIONSHIPS ||--o{ CLIENT_REQ_VENDOR_DISTRIBUTIONS : receives
  JOBS ||--o{ SUBMITTALS : pipeline
  CANDIDATES ||--o{ SUBMITTALS : submitted
  USERS ||--o{ SUBMITTALS : recruiter
  ORGANIZATIONS ||--o{ SUBMITTALS : agency
  SUBMITTALS ||--o{ SUBMITTAL_STAGE_EVENTS : history
  SUBMITTALS ||--o{ INTERVIEWS : schedules
  SUBMITTALS ||--o| PLACEMENTS : results_in
  PLACEMENTS ||--o{ ONBOARDING_PHASES : checklist
  INTERVIEWS ||--o| SCORECARDS : scored
  JOBS ||--o{ HM_SHORTLISTS : shortlist_for
  CANDIDATES ||--o{ HM_SHORTLISTS : shortlisted
  JOBS ||--o{ HM_ACTION_ITEMS : action_for
  CANDIDATES ||--o{ HM_ACTION_ITEMS : about
  SUBMITTALS ||--o{ RTR_AGREEMENTS : rtr
  ASSESSMENT_TEMPLATES ||--o{ ASSESSMENT_TEMPLATE_SKILLS : covers
  ASSESSMENT_TEMPLATES ||--o{ ASSESSMENT_ATTEMPTS : attempted
  USERS ||--o{ ASSESSMENT_ATTEMPTS : taker
  JOBS ||--o{ ASSESSMENT_ATTEMPTS : job_context
  ASSESSMENT_TEMPLATES ||--o{ ASSESSMENT_INVITES : invite
  USERS ||--o{ ASSESSMENT_INVITES : invitee
  USERS ||--o{ CONNECTIONS : requester
  USERS ||--o{ PARTNER_REQUESTS : sender
  CANDIDATES ||--o{ PARTNER_REQUESTS : about_candidate
  JOBS ||--o{ PARTNER_REQUESTS : about_job
  CHAT_THREADS ||--o{ CHAT_THREAD_PARTICIPANTS : has
  USERS ||--o{ CHAT_THREAD_PARTICIPANTS : in
  CHAT_THREADS ||--o{ CHAT_MESSAGES : contains
  USERS ||--o{ CHAT_MESSAGES : sender
  JOBS ||--o{ CHAT_THREADS : job_context
  CANDIDATES ||--o{ CHAT_THREADS : candidate_context
  USERS ||--o{ NOTIFICATIONS : receives
  ORGANIZATIONS ||--o{ CLIENT_ACCOUNTS : manages
  CLIENT_ACCOUNTS ||--o{ CLIENT_REQUISITIONS : opens
  CLIENT_ACCOUNTS ||--o{ VENDOR_RELATIONSHIPS : client_side
  ORGANIZATIONS ||--o{ VENDOR_RELATIONSHIPS : vendor_side
  PLACEMENTS ||--o{ TIMESHEETS : for_placement
  CLIENT_ACCOUNTS ||--o{ TIMESHEETS : approves
  ORGANIZATIONS ||--o{ DOCUMENTS : owns
  CANDIDATES ||--o{ DOCUMENTS : related_candidate
  JOBS ||--o{ DOCUMENTS : related_job
  ORGANIZATIONS ||--|| SUBSCRIPTIONS : has
  SUBSCRIPTIONS ||--o{ SUBSCRIPTION_FEATURES : includes
  SUBSCRIPTIONS ||--o{ INVOICES : billed
  SUBSCRIPTIONS ||--o| PAYMENT_METHODS : pays_with
  ORGANIZATIONS ||--o{ AGENCY_KYC_RECORDS : kyc
  ORGANIZATIONS ||--o{ TRUST_RECORDS : trust_entity
  USERS ||--o{ TRUST_RECORDS : trust_person
  ORGANIZATIONS ||--o{ RTR_DISPUTES : agency_a
  ORGANIZATIONS ||--o{ RTR_DISPUTES : agency_b
  CANDIDATES ||--o{ RTR_DISPUTES : contested_candidate
  JOBS ||--o{ RTR_DISPUTES : contested_job
  ORGANIZATIONS ||--o{ FRAUD_CASES : agency
  CANDIDATES ||--o{ FRAUD_CASES : target
  USERS ||--o{ FRAUD_CASES : reporter
  ORGANIZATIONS ||--o{ MODERATION_DISPUTES : party
  USERS ||--o{ MODERATION_DISPUTES : reporter_user
  ORGANIZATIONS ||--o{ RECRUITER_PERFORMANCE_STATS : tracks
  USERS ||--o{ RECRUITER_PERFORMANCE_STATS : recruiter
  ORGANIZATIONS ||--o{ BENCH_SALES_PERFORMANCE_STATS : tracks
  USERS ||--o{ BENCH_SALES_PERFORMANCE_STATS : bench_user

  ORGANIZATIONS {
    uuid id PK
    string name
    string org_type
    string verification_status
  }

  USERS {
    uuid id PK
    string email UK
    string full_name
    string status
  }

  MEMBERSHIPS {
    uuid id PK
    uuid organization_id FK
    uuid user_id FK
    string role
    string status
  }

  TEAM_PERMISSIONS {
    uuid membership_id PK_FK
    bool can_approve_jobs
    bool can_view_rates
    bool can_chat_candidates
    bool can_export_eeo
  }

  USER_PROFILES {
    uuid user_id PK_FK
    string phone
    string seeker_signup_type
    string hotlist_visibility
    string selected_visa_status
  }

  ORGANIZATION_BRANDING {
    uuid organization_id PK_FK
    string logo_url
    string primary_color
  }

  PASSWORD_RESET_TOKENS {
    uuid id PK
    uuid user_id FK
    string token_hash
    timestamptz expires_at
  }

  AUTH_SESSIONS {
    uuid id PK
    uuid user_id FK
    string refresh_token_hash
    timestamptz expires_at
  }

  ORGANIZATION_SAVES {
    uuid id PK
    uuid user_id FK
    uuid organization_id FK
  }

  COUNTRIES {
    string code PK
    string name
    string currency_code
    bool requires_work_visa
  }

  STATES {
    uuid id PK
    string country_code FK
    string name
  }

  CITIES {
    uuid id PK
    uuid state_id FK
    string name
  }

  VISA_TYPES {
    uuid id PK
    string country_code FK
    string code
    string label
  }

  SKILLS {
    uuid id PK
    string name UK
    string category
  }

  CANDIDATES {
    uuid id PK
    uuid organization_id FK
    uuid posted_by_user_id FK
    string email
    string visa_status
    string job_title
    bool is_hotlisted
  }

  CANDIDATE_SKILLS {
    uuid candidate_id PK_FK
    uuid skill_id PK_FK
  }

  HOTLIST_POSTS {
    uuid id PK
    uuid candidate_id FK
    uuid posted_by_user_id FK
    bool is_image_post
    timestamptz published_at
  }

  SAVED_CANDIDATES {
    uuid id PK
    uuid user_id FK
    uuid candidate_id FK
  }

  CANDIDATE_LIKES {
    uuid id PK
    uuid user_id FK
    uuid candidate_id FK
  }

  CANDIDATE_NOTES {
    uuid id PK
    uuid candidate_id FK
    uuid author_user_id FK
    text notes
  }

  PORTFOLIO_PROJECTS {
    uuid id PK
    uuid candidate_id FK
    string title
    string github_url
  }

  PORTFOLIO_PROJECT_FEATURES {
    uuid id PK
    uuid portfolio_project_id FK
    string feature_text
  }

  PORTFOLIO_PROJECT_TECH {
    uuid id PK
    uuid portfolio_project_id FK
    string tech_name
  }

  CANDIDATE_APPROVALS {
    uuid id PK
    uuid candidate_id FK
    uuid organization_id FK
    string source
    string status
    string activation_destination
  }

  APPROVED_BENCH_CANDIDATES {
    uuid id PK
    uuid candidate_id FK
    uuid organization_id FK
    date approved_date
    numeric assessment_score
  }

  JOBS {
    uuid id PK
    uuid organization_id FK
    uuid client_account_id FK
    string title
    string status
    string work_type
    numeric min_rate
    numeric max_rate
  }

  JOB_SKILLS {
    uuid job_id PK_FK
    uuid skill_id PK_FK
  }

  JOB_CYCLE_EVENTS {
    uuid id PK
    uuid job_id FK
    string stage
    bool completed
  }

  JOB_FILL_DETAILS {
    uuid job_id PK_FK
    uuid filled_candidate_id FK
    date filled_date
    int time_to_fill_days
  }

  JOB_TAGGED_ASSESSMENTS {
    uuid job_id PK_FK
    uuid assessment_template_id FK
    int passing_score
    bool auto_invite_on_apply
  }

  JOB_APPLICANTS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    string stage
    int match_score
    string assessment_status
  }

  JOB_VIEWS {
    uuid id PK
    uuid job_id FK
    uuid viewer_user_id FK
  }

  SAVED_JOBS {
    uuid id PK
    uuid user_id FK
    uuid job_id FK
  }

  REQUISITION_APPROVALS {
    uuid id PK
    uuid job_id FK
    string status
    string rate_cap_status
    numeric proposed_rate
    numeric cap_rate
  }

  SUBMITTALS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    uuid recruiter_user_id FK
    string stage
    string status
    numeric bill_rate
    numeric pay_rate
    bool rtr_agreed
  }

  SUBMITTAL_STAGE_EVENTS {
    uuid id PK
    uuid submittal_id FK
    string stage
    bool completed
  }

  INTERVIEWS {
    uuid id PK
    uuid submittal_id FK
    timestamptz scheduled_at
    string status
    string meeting_url
    int rating
  }

  SCORECARDS {
    uuid id PK
    uuid interview_id FK
    uuid evaluator_user_id FK
    string status
    string overall_recommendation
  }

  PLACEMENTS {
    uuid id PK
    uuid submittal_id FK
    uuid client_account_id FK
    date start_date
    string work_model
  }

  ONBOARDING_PHASES {
    uuid id PK
    uuid placement_id FK
    int phase_number
    string title
    bool completed
  }

  HM_SHORTLISTS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    string status
    int match_score
  }

  HM_ACTION_ITEMS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    string status
  }

  RTR_AGREEMENTS {
    uuid id PK
    uuid submittal_id FK
    uuid agency_org_id FK
    bool agreed
  }

  ASSESSMENT_TEMPLATES {
    uuid id PK
    string title
    string tier
    int passing_score
    int duration_minutes
  }

  ASSESSMENT_TEMPLATE_SKILLS {
    uuid assessment_template_id PK_FK
    uuid skill_id PK_FK
  }

  ASSESSMENT_ATTEMPTS {
    uuid id PK
    uuid assessment_template_id FK
    uuid user_id FK
    string status
    numeric score
  }

  ASSESSMENT_INVITES {
    uuid id PK
    uuid assessment_template_id FK
    uuid invitee_user_id FK
    string status
  }

  CONNECTIONS {
    uuid id PK
    uuid requester_user_id FK
    uuid addressee_user_id FK
    string status
  }

  PARTNER_REQUESTS {
    uuid id PK
    uuid sender_user_id FK
    uuid candidate_id FK
    string type
    string status
  }

  CHAT_THREADS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    string thread_type
    string status
  }

  CHAT_THREAD_PARTICIPANTS {
    uuid id PK
    uuid chat_thread_id FK
    uuid user_id FK
  }

  CHAT_MESSAGES {
    uuid id PK
    uuid chat_thread_id FK
    uuid sender_user_id FK
    text text
    timestamptz sent_at
  }

  NOTIFICATIONS {
    uuid id PK
    uuid user_id FK
    string kind
    bool unread
  }

  CLIENT_ACCOUNTS {
    uuid id PK
    uuid organization_id FK
    string company_name
    string type
    string status
  }

  CLIENT_REQUISITIONS {
    uuid id PK
    uuid client_account_id FK
    string title
    string status
  }

  VENDOR_RELATIONSHIPS {
    uuid id PK
    uuid client_account_id FK
    uuid vendor_organization_id FK
    string tier
    string status
  }

  CLIENT_REQ_VENDOR_DISTRIBUTIONS {
    uuid id PK
    uuid client_requisition_id FK
    uuid vendor_relationship_id FK
  }

  TIMESHEETS {
    uuid id PK
    uuid placement_id FK
    uuid client_account_id FK
    numeric hours
    string status
  }

  DOCUMENTS {
    uuid id PK
    uuid organization_id FK
    string doc_type
    string status
    string storage_url
  }

  SUBSCRIPTIONS {
    uuid id PK
    uuid organization_id FK
    string plan_name
    int total_seats
    string billing_cycle
  }

  SUBSCRIPTION_FEATURES {
    uuid id PK
    uuid subscription_id FK
    string feature_text
  }

  PAYMENT_METHODS {
    uuid id PK
    uuid subscription_id FK
    string card_brand
    string last4
  }

  INVOICES {
    uuid id PK
    uuid subscription_id FK
    numeric amount
    string status
  }

  AGENCY_KYC_RECORDS {
    uuid id PK
    uuid organization_id FK
    string ein_number
    string status
    string coi_status
  }

  TRUST_RECORDS {
    uuid id PK
    uuid organization_id FK
    uuid user_id FK
    string type
    string status
    string risk_score
  }

  RTR_DISPUTES {
    uuid id PK
    uuid agency_a_org_id FK
    uuid agency_b_org_id FK
    uuid candidate_id FK
    uuid job_id FK
    string status
  }

  FRAUD_CASES {
    uuid id PK
    uuid organization_id FK
    uuid candidate_id FK
    string type
    string severity
    string status
  }

  MODERATION_DISPUTES {
    uuid id PK
    uuid reporter_user_id FK
    string reason
    string status
  }

  RECRUITER_PERFORMANCE_STATS {
    uuid id PK
    uuid organization_id FK
    uuid user_id FK
    int jobs_filled
    numeric fill_rate_percentage
  }

  BENCH_SALES_PERFORMANCE_STATS {
    uuid id PK
    uuid organization_id FK
    uuid user_id FK
    int placements_closed
  }

  HELP_ARTICLES {
    uuid id PK
    string slug UK
    string title
    bool published
  }

  WORKSPACE_SETTINGS {
    uuid organization_id PK_FK
    jsonb notification_prefs
  }

```
