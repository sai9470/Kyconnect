# KyConnect — Complete Field-Level ER Diagram

Derived from every UI type and role screen (`types.ts`, approvals, scorecards, KYC, RTR, fraud, timesheets, subscription, chat, assessments, portfolio, etc.).

| Metric | Count |
|---|---:|
| Entities / tables | 72 |
| Relationships | 130 |
| Source | Full UI prototype |

> Open this file in VS Code / Cursor with Mermaid preview, or paste the block below into [mermaid.live](https://mermaid.live).

```mermaid
erDiagram
  ORGANIZATIONS ||--o{ MEMBERSHIPS : employs
  USERS ||--o{ MEMBERSHIPS : joins
  USERS ||--|| USER_PROFILES : has
  MEMBERSHIPS ||--|| TEAM_PERMISSIONS : grants
  ORGANIZATIONS ||--o| ORGANIZATION_BRANDING : branded_as
  USERS ||--o{ PASSWORD_RESET_TOKENS : requests
  USERS ||--o{ AUTH_SESSIONS : opens
  ORGANIZATIONS ||--o{ ORGANIZATION_SAVES : saved_as
  USERS ||--o{ ORGANIZATION_SAVES : bookmarks

  ORGANIZATIONS {
    uuid id PK
    string name
    string legal_entity
    string org_type "staffing_agency|employer|msp|end_client"
    string logo_text
    string logo_bg
    string domain
    string location
    string ein_number
    string tier "Tier-1 Elite|Verified Partner|Standard Agency|Probation"
    string verification_status "Verified|Pending Verification"
    string directory_status "Active|Suspended|Billing Hold"
    int trust_score
    int dispute_count
    int max_seats
    int active_recruiter_count
    int bench_count
    string monthly_volume
    int team_count
    int jobs_count
    int hotlist_count
    timestamptz created_at
    timestamptz updated_at
    timestamptz deleted_at
  }

  USERS {
    uuid id PK
    string email UK
    string password_hash
    string full_name
    string status "active|invited|suspended|deleted"
    string avatar_url
    string avatar_color
    string initials
    bool email_verified
    timestamptz last_login_at
    timestamptz created_at
    timestamptz updated_at
    timestamptz deleted_at
  }

  MEMBERSHIPS {
    uuid id PK
    uuid organization_id FK
    uuid user_id FK
    string role "Recruiter|Bench Sales|Job Seeker|Employer Admin|Hiring Manager|End Client|Platform Admin|Bench Sales Recruiter|Account Admin"
    string department
    string status "Active|Pending"
    bool is_admin
    bool seat_allocated
    timestamptz invited_at
    timestamptz joined_at
    timestamptz created_at
    timestamptz updated_at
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
    string display_role
    string company_name
    string phone
    string bio
    string location
    string country
    string state
    string city
    string zipcode
    string linkedin_url
    int experience_years
    string hotlist_visibility "Public|Verified Network Only|Private"
    bool instant_notifications
    bool auto_share_hotlist
    string seeker_signup_type "own|bench-sales"
    string seeker_verification_status "Submitted|Under Review|Complete|Incomplete"
    string agency_verification_status "Verified|Pending Verification"
    string selected_visa_status
    string currency_preference "INR|USD"
    string theme_preference "light|dark"
    jsonb specialties
    timestamptz updated_at
  }

  ORGANIZATION_BRANDING {
    uuid organization_id PK_FK
    string logo_url
    string primary_color
    string secondary_color
  }

  PASSWORD_RESET_TOKENS {
    uuid id PK
    uuid user_id FK
    string token_hash
    timestamptz expires_at
    timestamptz used_at
    timestamptz created_at
  }

  AUTH_SESSIONS {
    uuid id PK
    uuid user_id FK
    string refresh_token_hash
    string ip_address
    string user_agent
    timestamptz expires_at
    timestamptz created_at
  }

  ORGANIZATION_SAVES {
    uuid id PK
    uuid user_id FK
    uuid organization_id FK
    timestamptz created_at
  }

  COUNTRIES ||--o{ STATES : contains
  STATES ||--o{ CITIES : contains
  COUNTRIES ||--o{ VISA_TYPES : offers
  SKILLS ||--o{ CANDIDATE_SKILLS : tagged
  SKILLS ||--o{ JOB_SKILLS : required
  SKILLS ||--o{ ASSESSMENT_TEMPLATE_SKILLS : covers

  COUNTRIES {
    string code PK
    string name
    string flag
    string currency_symbol
    string currency_code
    bool requires_work_visa
    string default_comp_example
    string visa_badge_text
    string visa_prompt_text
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
  USERS ||--o{ CANDIDATE_APPROVALS : assigned_bench
  CANDIDATES ||--o| APPROVED_BENCH_CANDIDATES : becomes
  USERS ||--o{ APPROVED_BENCH_CANDIDATES : account_manager

  CANDIDATES {
    uuid id PK
    uuid organization_id FK
    uuid posted_by_user_id FK
    uuid linked_seeker_user_id FK
    string first_name
    string last_name
    string email
    string phone
    string visa_status
    string job_title
    string education
    string location
    string country
    string state
    string city
    string zipcode
    int experience_years
    string primary_skills_text
    string secondary_skills_text
    string resume_url
    string resume_snippet
    bool is_hotlisted
    string profile_status "draft|onboarded|hotlisted|placed|inactive"
    numeric assessment_score
    jsonb profile_strengths
    timestamptz created_at
    timestamptz updated_at
    timestamptz deleted_at
  }

  CANDIDATE_SKILLS {
    uuid candidate_id PK_FK
    uuid skill_id PK_FK
    string skill_level
  }

  HOTLIST_POSTS {
    uuid id PK
    uuid candidate_id FK
    uuid posted_by_user_id FK
    uuid organization_id FK
    string posted_by_name
    string posted_by_initials
    string company_name
    string company_initials
    bool is_image_post
    string post_image_url
    string feed_timestamp_label
    timestamptz published_at
    timestamptz created_at
  }

  SAVED_CANDIDATES {
    uuid id PK
    uuid user_id FK
    uuid candidate_id FK
    timestamptz created_at
  }

  CANDIDATE_LIKES {
    uuid id PK
    uuid user_id FK
    uuid candidate_id FK
    timestamptz created_at
  }

  CANDIDATE_NOTES {
    uuid id PK
    uuid candidate_id FK
    uuid author_user_id FK
    text notes
    timestamptz updated_at
  }

  PORTFOLIO_PROJECTS {
    uuid id PK
    uuid candidate_id FK
    string title
    text description
    string role
    string impact
    int stars_count
    string github_url
    string demo_url
    string architecture_type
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
    uuid submitted_by_user_id FK
    uuid assigned_bench_user_id FK
    string name
    string email
    string phone
    string job_title
    int experience_years
    string visa_status
    string location
    string education
    jsonb skills
    string source "Bench Sales|Employer Admin"
    string submitted_by_label
    date submitted_date
    string status "Pending Approval|In Review|Approved|Revision Requested"
    text admin_assessment_notes
    text interview_call_notes
    text gaps_identified
    text gaps_filled_notes
    numeric bill_rate
    string bill_rate_currency
    numeric pay_rate
    string pay_rate_currency
    text resume_snippet
    int communication_rating
    int technical_rating
    numeric onboarding_assessment_score
    string onboarding_assessment_status "Not Initiated|Assessment Pending|Passed|Failed"
    string onboarding_assessment_mode "automatic|manual"
    string activation_destination "hotlist|onboarded"
    timestamptz last_updated
    timestamptz created_at
  }

  APPROVED_BENCH_CANDIDATES {
    uuid id PK
    uuid candidate_id FK
    uuid organization_id FK
    uuid account_manager_user_id FK
    string first_name
    string last_name
    string email
    string phone
    string job_title
    int experience_years
    string visa_status
    string state
    string city
    string primary_skills
    string secondary_skills
    string education
    date approved_date
    numeric assessment_score
    string account_manager_name
    jsonb profile_strengths
  }

  ORGANIZATIONS ||--o{ JOBS : posts
  USERS ||--o{ JOBS : created_by
  CLIENT_ACCOUNTS ||--o{ JOBS : for_client
  USERS ||--o{ JOBS : hiring_manager
  JOBS ||--o{ JOB_SKILLS : requires
  JOBS ||--o{ JOB_CYCLE_EVENTS : timeline
  JOBS ||--o| JOB_FILL_DETAILS : filled_as
  JOBS ||--o| JOB_TAGGED_ASSESSMENTS : tagged
  ASSESSMENT_TEMPLATES ||--o{ JOB_TAGGED_ASSESSMENTS : template
  JOBS ||--o{ JOB_APPLICANTS : receives
  CANDIDATES ||--o{ JOB_APPLICANTS : applicant
  USERS ||--o{ JOB_APPLICANTS : seeker_user
  JOBS ||--o{ JOB_VIEWS : tracked
  USERS ||--o{ SAVED_JOBS : saves
  JOBS ||--o{ SAVED_JOBS : saved
  JOBS ||--o{ REQUISITION_APPROVALS : approval_of
  USERS ||--o{ REQUISITION_APPROVALS : submitter
  USERS ||--o{ REQUISITION_APPROVALS : hiring_mgr
  CLIENT_REQUISITIONS ||--o{ CLIENT_REQ_VENDOR_DISTRIBUTIONS : distributed_to
  VENDOR_RELATIONSHIPS ||--o{ CLIENT_REQ_VENDOR_DISTRIBUTIONS : receives

  JOBS {
    uuid id PK
    uuid organization_id FK
    uuid created_by_user_id FK
    uuid client_account_id FK
    uuid hiring_manager_user_id FK
    string title
    string company_name
    string location
    string country
    string state
    string city
    string zipcode
    text job_description
    string status "Active|Draft|Closed|On Hold|Filled"
    string work_type "Remote|Hybrid|On-site"
    string employment_type
    string pay_type "Hourly|Annual|Monthly"
    numeric min_rate
    numeric max_rate
    string currency
    string rate_display
    int min_exp
    int max_exp
    int experience_years
    int openings
    string visa_status_allowed
    int views_count
    int applications_count
    int match_score_cache
    string recruiter_name
    string recruiter_company
    bool recruiter_verified
    bool is_filled
    date date_posted
    timestamptz created_at
    timestamptz updated_at
    timestamptz deleted_at
  }

  JOB_SKILLS {
    uuid job_id PK_FK
    uuid skill_id PK_FK
  }

  JOB_CYCLE_EVENTS {
    uuid id PK
    uuid job_id FK
    string stage
    string title
    timestamptz event_at
    bool completed
    text notes
    string actor_name
    uuid actor_user_id FK
  }

  JOB_FILL_DETAILS {
    uuid job_id PK_FK
    uuid filled_candidate_id FK
    string filled_candidate_name
    string rate
    date filled_date
    string role
    int time_to_fill_days
    text notes
  }

  JOB_TAGGED_ASSESSMENTS {
    uuid job_id PK_FK
    uuid assessment_template_id FK
    string title
    string category
    int duration_minutes
    int questions_count
    int passing_score
    jsonb skills
    bool auto_invite_on_apply
  }

  JOB_APPLICANTS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    uuid seeker_user_id FK
    string name
    string avatar_url
    string email
    string phone
    string location
    int experience_years
    string current_role
    int match_score
    string stage "Applied|Screening|Assessment|Round 1|Round 2|Offer|Placed|Rejected"
    numeric assessment_score
    string assessment_status "Pending|Passed|Failed"
    text screening_notes
    date applied_date
    string resume_url
    string seeker_status "In Review|Interviewing|Screener Completed|Offer Extended|Declined"
    string client_name
    string submitting_agency
    string recruiter_note
    string interview_round
    uuid chat_thread_id FK
    timestamptz created_at
    timestamptz updated_at
  }

  JOB_VIEWS {
    uuid id PK
    uuid job_id FK
    uuid viewer_user_id FK
    timestamptz viewed_at
  }

  SAVED_JOBS {
    uuid id PK
    uuid user_id FK
    uuid job_id FK
    timestamptz created_at
  }

  REQUISITION_APPROVALS {
    uuid id PK
    uuid job_id FK
    uuid organization_id FK
    uuid submitter_user_id FK
    uuid hiring_manager_user_id FK
    string title
    string department
    string submitter_label
    string hiring_manager_label
    string employment_type
    string location
    numeric proposed_rate
    numeric cap_rate
    string currency
    string rate_cap_status "Within Band|Exceeds Cap"
    string status "Pending Approval|Approved|Revision Requested"
    date submitted_date
    int open_seats
    jsonb skills
    text description
    text rejection_reason
    timestamptz created_at
    timestamptz updated_at
  }

  JOBS ||--o{ SUBMITTALS : pipeline
  CANDIDATES ||--o{ SUBMITTALS : submitted
  USERS ||--o{ SUBMITTALS : recruiter
  USERS ||--o{ SUBMITTALS : hiring_manager
  ORGANIZATIONS ||--o{ SUBMITTALS : agency
  SUBMITTALS ||--o{ SUBMITTAL_STAGE_EVENTS : history
  SUBMITTALS ||--o{ INTERVIEWS : schedules
  SUBMITTALS ||--o| PLACEMENTS : results_in
  PLACEMENTS ||--o{ ONBOARDING_PHASES : checklist
  INTERVIEWS ||--o| SCORECARDS : scored
  USERS ||--o{ SCORECARDS : evaluator
  JOBS ||--o{ HM_SHORTLISTS : shortlist_for
  CANDIDATES ||--o{ HM_SHORTLISTS : shortlisted
  USERS ||--o{ HM_SHORTLISTS : reviewer
  JOBS ||--o{ HM_ACTION_ITEMS : action_for
  CANDIDATES ||--o{ HM_ACTION_ITEMS : about
  SUBMITTALS ||--o{ RTR_AGREEMENTS : rtr

  SUBMITTALS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    uuid recruiter_user_id FK
    uuid hiring_manager_user_id FK
    uuid organization_id FK
    string job_title
    string client_company
    string location
    string candidate_name
    string candidate_role
    int candidate_experience_years
    jsonb candidate_skills
    string candidate_email
    string candidate_phone
    string candidate_visa
    string recruiter_name
    string recruiter_email
    string hiring_manager_name
    string hiring_manager_email
    int current_stage_index
    string stage "Submittal Screening|Technical Round 1|Client Manager Round 2|Offer Extended|Placed Onboarding"
    string status "In Progress|Scheduled|Action Needed|Offer Extended|Placed|Rejected"
    date submittal_date
    numeric bill_rate
    numeric pay_rate
    numeric margin
    string currency
    numeric assessment_score
    string assessment_status "Passed|Pending|Failed"
    text screening_notes
    bool rtr_agreed
    timestamptz created_at
    timestamptz updated_at
  }

  SUBMITTAL_STAGE_EVENTS {
    uuid id PK
    uuid submittal_id FK
    string stage
    string title
    string status
    text notes
    uuid actor_user_id FK
    string actor_name
    timestamptz event_at
    bool completed
  }

  INTERVIEWS {
    uuid id PK
    uuid submittal_id FK
    uuid job_id FK
    uuid candidate_id FK
    string stage_name
    timestamptz scheduled_at
    date interview_date
    string interview_time_label
    int duration_minutes
    string interviewer_name
    string interviewer_email
    uuid interviewer_user_id FK
    string candidate_email
    string meeting_url
    string status "Scheduled|Completed|Rescheduled|Cancelled|Confirmed|Today"
    string interview_type
    text feedback_notes
    int rating
    bool email_sent
    bool chat_dispatched
    text agenda
    timestamptz created_at
    timestamptz updated_at
  }

  SCORECARDS {
    uuid id PK
    uuid interview_id FK
    uuid submittal_id FK
    uuid job_id FK
    uuid candidate_id FK
    uuid evaluator_user_id FK
    string candidate_name
    string candidate_initials
    string avatar_bg
    string role_title
    string req_id_label
    string interview_date_label
    string interview_type
    string status "Pending Evaluation|Completed"
    int score_technical
    int score_architecture
    int score_communication
    int score_problem_solving
    string overall_recommendation "Strong Hire|Hire|Hold|No Hire"
    text strengths
    text concerns
    timestamptz submitted_at
    timestamptz created_at
  }

  PLACEMENTS {
    uuid id PK
    uuid submittal_id FK
    uuid job_id FK
    uuid candidate_id FK
    uuid client_account_id FK
    uuid client_manager_user_id FK
    date placed_date
    date start_date
    string tenure
    string client_manager_name
    numeric margin
    string currency
    string work_model "Remote|Hybrid|On-site"
    timestamptz created_at
  }

  ONBOARDING_PHASES {
    uuid id PK
    uuid placement_id FK
    int phase_number
    string title
    string responsible_role
    text description
    bool completed
    date completed_at
    string completed_by
    uuid completed_by_user_id FK
  }

  HM_SHORTLISTS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    uuid reviewer_user_id FK
    string name
    string initials
    string avatar_bg
    string req_id_label
    string req_title
    int match_score
    numeric assessment_score
    int exp_years
    string visa_status
    string location
    string rate_display
    jsonb skills
    text recruiter_notes
    string status "Pending Review|Interview Scheduled|Passed"
    string scheduled_time
    timestamptz created_at
  }

  HM_ACTION_ITEMS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    uuid assigned_user_id FK
    string candidate_name
    string candidate_initials
    string avatar_bg
    string role_title
    string req_id_label
    int match_score
    int exp_years
    string location
    string status "Shortlisted|Scorecard Due|Review Request"
    string submitted_by_label
    string time_ago
    jsonb skills
    text screening_notes
    timestamptz created_at
  }

  RTR_AGREEMENTS {
    uuid id PK
    uuid submittal_id FK
    uuid candidate_id FK
    uuid job_id FK
    uuid agency_org_id FK
    bool agreed
    timestamptz agreed_at
    uuid agreed_by_user_id FK
    string document_url
  }

  ASSESSMENT_TEMPLATES ||--o{ ASSESSMENT_TEMPLATE_SKILLS : covers
  ASSESSMENT_TEMPLATES ||--o{ ASSESSMENT_ATTEMPTS : attempted
  USERS ||--o{ ASSESSMENT_ATTEMPTS : taker
  JOBS ||--o{ ASSESSMENT_ATTEMPTS : job_context
  USERS ||--o{ ASSESSMENT_INVITES : initiated_by
  ASSESSMENT_TEMPLATES ||--o{ ASSESSMENT_INVITES : invite
  USERS ||--o{ ASSESSMENT_INVITES : invitee

  ASSESSMENT_TEMPLATES {
    uuid id PK
    string title
    string category
    int passing_score
    int duration_minutes
    int questions_count
    string portal_name
    text description
    string tier "onboarding_profile|job_requisition"
    jsonb skills_covered
    timestamptz created_at
  }

  ASSESSMENT_TEMPLATE_SKILLS {
    uuid assessment_template_id PK_FK
    uuid skill_id PK_FK
  }

  ASSESSMENT_ATTEMPTS {
    uuid id PK
    uuid assessment_template_id FK
    uuid user_id FK
    uuid job_id FK
    uuid candidate_id FK
    string title
    string category
    int passing_score
    int duration_minutes
    string portal_name
    string status "pending|passed|failed"
    numeric score
    int attempts
    text description
    string tier
    string initiated_by_role "Employer Admin|Recruiter"
    string initiated_by_name
    string cosign_hr_manager
    string job_title_context
    string company_context
    timestamptz completed_at
    timestamptz created_at
    timestamptz updated_at
  }

  ASSESSMENT_INVITES {
    uuid id PK
    uuid assessment_template_id FK
    uuid invitee_user_id FK
    uuid initiated_by_user_id FK
    uuid job_id FK
    string tier
    string status "sent|started|completed|expired"
    timestamptz sent_at
    timestamptz expires_at
  }

  USERS ||--o{ CONNECTIONS : requester
  USERS ||--o{ CONNECTIONS : addressee
  USERS ||--o{ PARTNER_REQUESTS : sender
  CANDIDATES ||--o{ PARTNER_REQUESTS : about_candidate
  JOBS ||--o{ PARTNER_REQUESTS : about_job
  ORGANIZATIONS ||--o{ PARTNER_REQUESTS : sender_company
  CHAT_THREADS ||--o{ CHAT_THREAD_PARTICIPANTS : has
  USERS ||--o{ CHAT_THREAD_PARTICIPANTS : in
  CHAT_THREADS ||--o{ CHAT_MESSAGES : contains
  USERS ||--o{ CHAT_MESSAGES : sender
  JOBS ||--o{ CHAT_THREADS : job_context
  CANDIDATES ||--o{ CHAT_THREADS : candidate_context
  USERS ||--o{ NOTIFICATIONS : receives

  CONNECTIONS {
    uuid id PK
    uuid requester_user_id FK
    uuid addressee_user_id FK
    string name_snapshot
    string company_snapshot
    string role_snapshot
    int connections_count_snapshot
    int active_hotlist_count
    string avatar_color
    string status "Connect|Pending|Connected"
    timestamptz requested_at
    timestamptz connected_at
  }

  PARTNER_REQUESTS {
    uuid id PK
    uuid sender_user_id FK
    uuid sender_org_id FK
    uuid candidate_id FK
    uuid job_id FK
    uuid target_user_id FK
    string sender_name
    string company_name
    string type "Submittal Proposal|Interview Query|Bench Partnership"
    string candidate_title
    string candidate_name
    string target_job
    text details
    string status "Pending|Accepted|Declined"
    timestamptz created_at
    timestamptz resolved_at
  }

  CHAT_THREADS {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    string thread_type "recruiter_seeker|b2b"
    string status "active|archived"
    string status_tag
    string initiated_by "recruiter|seeker"
    bool is_pending_request
    bool is_confirmed_by_recruiter
    string recruiter_name
    string recruiter_title
    string recruiter_company
    string recruiter_avatar_url
    bool recruiter_verified
    string candidate_name
    string job_title_ref
    string job_rate_ref
    string job_location_ref
    string message_preview
    bool unread
    timestamptz initialized_at
    timestamptz last_message_at
  }

  CHAT_THREAD_PARTICIPANTS {
    uuid id PK
    uuid chat_thread_id FK
    uuid user_id FK
    string participant_role
    bool is_online
    timestamptz last_read_at
  }

  CHAT_MESSAGES {
    uuid id PK
    uuid chat_thread_id FK
    uuid sender_user_id FK
    string sender_side "recruiter|seeker|You|Them"
    text text
    bool is_initial_inquiry
    bool is_table
    jsonb table_data
    timestamptz sent_at
  }

  NOTIFICATIONS {
    uuid id PK
    uuid user_id FK
    string kind "match|connection|message|job"
    string title
    text body
    string time_label
    bool unread
    string link_entity_type
    uuid link_entity_id
    timestamptz created_at
    timestamptz read_at
  }

  ORGANIZATIONS ||--o{ CLIENT_ACCOUNTS : manages
  USERS ||--o{ CLIENT_ACCOUNTS : account_admin
  CLIENT_ACCOUNTS ||--o{ CLIENT_REQUISITIONS : opens
  USERS ||--o{ CLIENT_REQUISITIONS : created_by
  CLIENT_ACCOUNTS ||--o{ VENDOR_RELATIONSHIPS : client_side
  ORGANIZATIONS ||--o{ VENDOR_RELATIONSHIPS : vendor_side
  PLACEMENTS ||--o{ TIMESHEETS : for_placement
  CLIENT_ACCOUNTS ||--o{ TIMESHEETS : approves
  ORGANIZATIONS ||--o{ TIMESHEETS : vendor_org
  USERS ||--o{ TIMESHEETS : consultant
  ORGANIZATIONS ||--o{ DOCUMENTS : owns
  CANDIDATES ||--o{ DOCUMENTS : related_candidate
  JOBS ||--o{ DOCUMENTS : related_job
  CLIENT_ACCOUNTS ||--o{ DOCUMENTS : related_client
  SUBMITTALS ||--o{ DOCUMENTS : related_submittal
  USERS ||--o{ DOCUMENTS : uploaded_by

  CLIENT_ACCOUNTS {
    uuid id PK
    uuid organization_id FK
    uuid account_admin_user_id FK
    string company_name
    string logo_text
    string logo_bg
    string type "Direct End Client|MSP Partner|Tier-1 Vendor|Implementation Partner"
    string account_admin_name
    string status "Active MSA|Preferred Tier-1|Pending Renewal|Under Review"
    int active_requisitions_count
    int active_bench_placements_count
    string payment_terms
    string primary_contact_name
    string primary_contact_email
    string primary_contact_phone
    string primary_contact_role
    date contract_expiry
    text notes
    timestamptz created_at
    timestamptz updated_at
  }

  CLIENT_REQUISITIONS {
    uuid id PK
    uuid client_account_id FK
    uuid created_by_user_id FK
    uuid linked_job_id FK
    string title
    string status "Active|On Hold|Closed"
    int vendors_count
    int submittals_count
    timestamptz created_at
    timestamptz updated_at
  }

  VENDOR_RELATIONSHIPS {
    uuid id PK
    uuid client_account_id FK
    uuid vendor_organization_id FK
    string vendor_name
    string tier "Tier 1|Tier 2|Tier 3"
    string status "Approved|Review|Suspended"
    int active_consultants
    numeric rating
    timestamptz created_at
    timestamptz updated_at
  }

  CLIENT_REQ_VENDOR_DISTRIBUTIONS {
    uuid id PK
    uuid client_requisition_id FK
    uuid vendor_relationship_id FK
    timestamptz distributed_at
    string status
  }

  TIMESHEETS {
    uuid id PK
    uuid placement_id FK
    uuid client_account_id FK
    uuid vendor_organization_id FK
    uuid consultant_user_id FK
    uuid candidate_id FK
    string consultant_name
    string vendor_name
    string period_label
    date period_start
    date period_end
    numeric hours
    string status "Pending Approval|Approved|Rejected"
    uuid approved_by_user_id FK
    timestamptz decided_at
    timestamptz created_at
  }

  DOCUMENTS {
    uuid id PK
    uuid organization_id FK
    uuid uploaded_by_user_id FK
    uuid candidate_id FK
    uuid job_id FK
    uuid client_account_id FK
    uuid submittal_id FK
    string name
    string doc_type "MSA|RTR|Offer|NDA|Resume|I-9|W-9|W-4|COI|Other"
    string status "Signed|Pending|Active|Expired"
    string storage_url
    string mime_type
    bigint file_size_bytes
    date updated_label
    timestamptz created_at
    timestamptz updated_at
  }

  ORGANIZATIONS ||--|| SUBSCRIPTIONS : has
  SUBSCRIPTIONS ||--o{ SUBSCRIPTION_FEATURES : includes
  SUBSCRIPTIONS ||--o{ INVOICES : billed
  SUBSCRIPTIONS ||--o| PAYMENT_METHODS : pays_with

  SUBSCRIPTIONS {
    uuid id PK
    uuid organization_id FK
    string plan_name
    string billing_cycle "monthly|quarterly|half_yearly|yearly"
    string billing_cycle_label
    numeric price
    string currency
    int total_seats
    int allocated_seats
    int available_seats
    numeric additional_seat_price
    date renewal_date
    string status "active|past_due|cancelled"
    timestamptz created_at
    timestamptz updated_at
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
    string exp_date
    string cardholder
    bool is_default
  }

  INVOICES {
    uuid id PK
    uuid subscription_id FK
    uuid organization_id FK
    string invoice_number
    date invoice_date
    numeric amount
    string currency
    string status "Paid|Pending|Failed|Refunded"
    string period_label
    date period_start
    date period_end
    string pdf_url
  }

  ORGANIZATIONS ||--o{ AGENCY_KYC_RECORDS : kyc
  ORGANIZATIONS ||--o{ TRUST_RECORDS : trust_entity
  USERS ||--o{ TRUST_RECORDS : trust_person
  ORGANIZATIONS ||--o{ RTR_DISPUTES : agency_a
  ORGANIZATIONS ||--o{ RTR_DISPUTES : agency_b
  CANDIDATES ||--o{ RTR_DISPUTES : contested_candidate
  JOBS ||--o{ RTR_DISPUTES : contested_job
  USERS ||--o{ RTR_DISPUTES : agency_a_recruiter
  USERS ||--o{ RTR_DISPUTES : agency_b_recruiter
  ORGANIZATIONS ||--o{ FRAUD_CASES : agency
  CANDIDATES ||--o{ FRAUD_CASES : target
  USERS ||--o{ FRAUD_CASES : reporter
  ORGANIZATIONS ||--o{ MODERATION_DISPUTES : party
  USERS ||--o{ MODERATION_DISPUTES : reporter_user

  AGENCY_KYC_RECORDS {
    uuid id PK
    uuid organization_id FK
    string agency_name
    string ein_number
    string contact_name
    string contact_email
    string domain
    string location
    string coi_status "Uploaded Valid|Missing Policy|Pending Re-upload"
    string coi_expiry
    int recruiter_seats_requested
    string status "Pending Verification|Approved|Rejected|Needs Clarification"
    text notes
    timestamptz submitted_at
    timestamptz decided_at
  }

  TRUST_RECORDS {
    uuid id PK
    uuid organization_id FK
    uuid user_id FK
    string entity_name
    string type "Company KYC|Identity Check SSN Visa"
    string status "Pending Review|Verified|Rejected"
    string risk_score "Low|Medium|High"
    string submitted_label
    timestamptz submitted_at
    timestamptz decided_at
  }

  RTR_DISPUTES {
    uuid id PK
    uuid agency_a_org_id FK
    uuid agency_b_org_id FK
    uuid candidate_id FK
    uuid job_id FK
    uuid agency_a_recruiter_user_id FK
    uuid agency_b_recruiter_user_id FK
    string candidate_name
    string job_role
    string client_target
    string agency_a_name
    string agency_a_recruiter_name
    timestamptz agency_a_submittal_time
    string agency_a_rate_proposed
    bool agency_a_signed_rtr
    string agency_b_name
    string agency_b_recruiter_name
    timestamptz agency_b_submittal_time
    string agency_b_rate_proposed
    bool agency_b_signed_rtr
    text client_recruiter_feedback
    string status "Pending Arbitration|Resolved Agency A|Resolved Agency B|Voided Both Penalized"
    text resolution_notes
    timestamptz created_at
    timestamptz resolved_at
  }

  FRAUD_CASES {
    uuid id PK
    uuid organization_id FK
    uuid candidate_id FK
    uuid reported_by_user_id FK
    string type "Proxy Interview|Fabricated Experience|Identity Misrepresentation|Rate Poaching"
    string target_candidate_name
    string reported_by_label
    string agency_associated_name
    string severity "Critical|High|Medium"
    string status "Investigation Pending|Account Suspended|Candidate Blacklisted|Cleared False Alarm"
    text details
    text evidence_provided
    timestamptz reported_at
    timestamptz resolved_at
  }

  MODERATION_DISPUTES {
    uuid id PK
    uuid reporter_user_id FK
    uuid against_user_id FK
    uuid against_org_id FK
    string reporter_label
    string against_label
    string reason
    string status "Open|Investigating|Resolved"
    string date_label
    timestamptz created_at
    timestamptz resolved_at
  }

  ORGANIZATIONS ||--o{ RECRUITER_PERFORMANCE_STATS : tracks
  USERS ||--o{ RECRUITER_PERFORMANCE_STATS : recruiter
  ORGANIZATIONS ||--o{ BENCH_SALES_PERFORMANCE_STATS : tracks
  USERS ||--o{ BENCH_SALES_PERFORMANCE_STATS : bench_user

  RECRUITER_PERFORMANCE_STATS {
    uuid id PK
    uuid organization_id FK
    uuid user_id FK
    string name
    string avatar_color
    string initials
    string role
    int assigned_jobs
    int submittals_made
    int interviews_scheduled
    int jobs_filled
    numeric fill_rate_percentage
    numeric avg_time_to_fill_days
    date period_start
    date period_end
  }

  BENCH_SALES_PERFORMANCE_STATS {
    uuid id PK
    uuid organization_id FK
    uuid user_id FK
    string name
    string avatar_color
    string initials
    string role
    int candidates_added
    int sent_for_approval
    int approved_on_bench
    int client_submittals
    int interviews_won
    int placements_closed
    date period_start
    date period_end
  }

  HELP_ARTICLES {
    uuid id PK
    string slug UK
    string title
    text body
    string category
    int sort_order
    bool published
  }

  WORKSPACE_SETTINGS {
    uuid organization_id PK_FK
    jsonb notification_prefs
    jsonb privacy_prefs
    jsonb billing_alert_prefs
    timestamptz updated_at
  }

```
