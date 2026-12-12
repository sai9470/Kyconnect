-- KyConnect schema for DBeaver review
-- PostgreSQL DDL generated from UI-derived ER model
-- Import: DBeaver → SQL Editor → Execute, then right-click schema → View Diagram

CREATE SCHEMA IF NOT EXISTS kyconnect;
SET search_path TO kyconnect;

CREATE TABLE IF NOT EXISTS organizations (
  id UUID NOT NULL,
  name VARCHAR(255),
  legal_entity VARCHAR(255),
  org_type VARCHAR(255),
  logo_text VARCHAR(255),
  logo_bg VARCHAR(255),
  domain VARCHAR(255),
  location VARCHAR(255),
  ein_number VARCHAR(255),
  tier VARCHAR(255),
  verification_status VARCHAR(255),
  directory_status VARCHAR(255),
  trust_score INTEGER,
  dispute_count INTEGER,
  max_seats INTEGER,
  active_recruiter_count INTEGER,
  bench_count INTEGER,
  monthly_volume VARCHAR(255),
  team_count INTEGER,
  jobs_count INTEGER,
  hotlist_count INTEGER,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS users (
  id UUID NOT NULL,
  email VARCHAR(255) UNIQUE,
  password_hash VARCHAR(255),
  full_name VARCHAR(255),
  status VARCHAR(255),
  avatar_url VARCHAR(255),
  avatar_color VARCHAR(255),
  initials VARCHAR(255),
  email_verified BOOLEAN,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS memberships (
  id UUID NOT NULL,
  organization_id UUID,
  user_id UUID,
  role VARCHAR(255),
  department VARCHAR(255),
  status VARCHAR(255),
  is_admin BOOLEAN,
  seat_allocated BOOLEAN,
  invited_at TIMESTAMPTZ,
  joined_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS team_permissions (
  membership_id UUID NOT NULL,
  can_approve_jobs BOOLEAN,
  can_view_rates BOOLEAN,
  can_chat_candidates BOOLEAN,
  can_export_eeo BOOLEAN,
  PRIMARY KEY (membership_id)
);

CREATE TABLE IF NOT EXISTS user_profiles (
  user_id UUID NOT NULL,
  display_role VARCHAR(255),
  company_name VARCHAR(255),
  phone VARCHAR(255),
  bio VARCHAR(255),
  location VARCHAR(255),
  country VARCHAR(255),
  state VARCHAR(255),
  city VARCHAR(255),
  zipcode VARCHAR(255),
  linkedin_url VARCHAR(255),
  experience_years INTEGER,
  hotlist_visibility VARCHAR(255),
  instant_notifications BOOLEAN,
  auto_share_hotlist BOOLEAN,
  seeker_signup_type VARCHAR(255),
  seeker_verification_status VARCHAR(255),
  agency_verification_status VARCHAR(255),
  selected_visa_status VARCHAR(255),
  currency_preference VARCHAR(255),
  theme_preference VARCHAR(255),
  specialties JSONB,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (user_id)
);

CREATE TABLE IF NOT EXISTS organization_branding (
  organization_id UUID NOT NULL,
  logo_url VARCHAR(255),
  primary_color VARCHAR(255),
  secondary_color VARCHAR(255),
  PRIMARY KEY (organization_id)
);

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id UUID NOT NULL,
  user_id UUID,
  token_hash VARCHAR(255),
  expires_at TIMESTAMPTZ,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth_sessions (
  id UUID NOT NULL,
  user_id UUID,
  refresh_token_hash VARCHAR(255),
  ip_address VARCHAR(255),
  user_agent VARCHAR(255),
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS organization_saves (
  id UUID NOT NULL,
  user_id UUID,
  organization_id UUID,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS countries (
  code VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  flag VARCHAR(255),
  currency_symbol VARCHAR(255),
  currency_code VARCHAR(255),
  requires_work_visa BOOLEAN,
  default_comp_example VARCHAR(255),
  visa_badge_text VARCHAR(255),
  visa_prompt_text VARCHAR(255),
  PRIMARY KEY (code)
);

CREATE TABLE IF NOT EXISTS states (
  id UUID NOT NULL,
  country_code VARCHAR(255),
  name VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS cities (
  id UUID NOT NULL,
  state_id UUID,
  name VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS visa_types (
  id UUID NOT NULL,
  country_code VARCHAR(255),
  code VARCHAR(255),
  label VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS skills (
  id UUID NOT NULL,
  name VARCHAR(255) UNIQUE,
  category VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS candidates (
  id UUID NOT NULL,
  organization_id UUID,
  posted_by_user_id UUID,
  linked_seeker_user_id UUID,
  first_name VARCHAR(255),
  last_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(255),
  visa_status VARCHAR(255),
  job_title VARCHAR(255),
  education VARCHAR(255),
  location VARCHAR(255),
  country VARCHAR(255),
  state VARCHAR(255),
  city VARCHAR(255),
  zipcode VARCHAR(255),
  experience_years INTEGER,
  primary_skills_text VARCHAR(255),
  secondary_skills_text VARCHAR(255),
  resume_url VARCHAR(255),
  resume_snippet VARCHAR(255),
  is_hotlisted BOOLEAN,
  profile_status VARCHAR(255),
  assessment_score NUMERIC(12,2),
  profile_strengths JSONB,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS candidate_skills (
  candidate_id UUID NOT NULL,
  skill_id UUID NOT NULL,
  skill_level VARCHAR(255),
  PRIMARY KEY (candidate_id, skill_id)
);

CREATE TABLE IF NOT EXISTS hotlist_posts (
  id UUID NOT NULL,
  candidate_id UUID,
  posted_by_user_id UUID,
  organization_id UUID,
  posted_by_name VARCHAR(255),
  posted_by_initials VARCHAR(255),
  company_name VARCHAR(255),
  company_initials VARCHAR(255),
  is_image_post BOOLEAN,
  post_image_url VARCHAR(255),
  feed_timestamp_label VARCHAR(255),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS saved_candidates (
  id UUID NOT NULL,
  user_id UUID,
  candidate_id UUID,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS candidate_likes (
  id UUID NOT NULL,
  user_id UUID,
  candidate_id UUID,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS candidate_notes (
  id UUID NOT NULL,
  candidate_id UUID,
  author_user_id UUID,
  notes TEXT,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id UUID NOT NULL,
  candidate_id UUID,
  title VARCHAR(255),
  description TEXT,
  role VARCHAR(255),
  impact VARCHAR(255),
  stars_count INTEGER,
  github_url VARCHAR(255),
  demo_url VARCHAR(255),
  architecture_type VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS portfolio_project_features (
  id UUID NOT NULL,
  portfolio_project_id UUID,
  feature_text VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS portfolio_project_tech (
  id UUID NOT NULL,
  portfolio_project_id UUID,
  tech_name VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS candidate_approvals (
  id UUID NOT NULL,
  candidate_id UUID,
  organization_id UUID,
  submitted_by_user_id UUID,
  assigned_bench_user_id UUID,
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(255),
  job_title VARCHAR(255),
  experience_years INTEGER,
  visa_status VARCHAR(255),
  location VARCHAR(255),
  education VARCHAR(255),
  skills JSONB,
  source VARCHAR(255),
  submitted_by_label VARCHAR(255),
  submitted_date DATE,
  status VARCHAR(255),
  admin_assessment_notes TEXT,
  interview_call_notes TEXT,
  gaps_identified TEXT,
  gaps_filled_notes TEXT,
  bill_rate NUMERIC(12,2),
  bill_rate_currency VARCHAR(255),
  pay_rate NUMERIC(12,2),
  pay_rate_currency VARCHAR(255),
  resume_snippet TEXT,
  communication_rating INTEGER,
  technical_rating INTEGER,
  onboarding_assessment_score NUMERIC(12,2),
  onboarding_assessment_status VARCHAR(255),
  onboarding_assessment_mode VARCHAR(255),
  activation_destination VARCHAR(255),
  last_updated TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS approved_bench_candidates (
  id UUID NOT NULL,
  candidate_id UUID,
  organization_id UUID,
  account_manager_user_id UUID,
  first_name VARCHAR(255),
  last_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(255),
  job_title VARCHAR(255),
  experience_years INTEGER,
  visa_status VARCHAR(255),
  state VARCHAR(255),
  city VARCHAR(255),
  primary_skills VARCHAR(255),
  secondary_skills VARCHAR(255),
  education VARCHAR(255),
  approved_date DATE,
  assessment_score NUMERIC(12,2),
  account_manager_name VARCHAR(255),
  profile_strengths JSONB,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS jobs (
  id UUID NOT NULL,
  organization_id UUID,
  created_by_user_id UUID,
  client_account_id UUID,
  hiring_manager_user_id UUID,
  title VARCHAR(255),
  company_name VARCHAR(255),
  location VARCHAR(255),
  country VARCHAR(255),
  state VARCHAR(255),
  city VARCHAR(255),
  zipcode VARCHAR(255),
  job_description TEXT,
  status VARCHAR(255),
  work_type VARCHAR(255),
  employment_type VARCHAR(255),
  pay_type VARCHAR(255),
  min_rate NUMERIC(12,2),
  max_rate NUMERIC(12,2),
  currency VARCHAR(255),
  rate_display VARCHAR(255),
  min_exp INTEGER,
  max_exp INTEGER,
  experience_years INTEGER,
  openings INTEGER,
  visa_status_allowed VARCHAR(255),
  views_count INTEGER,
  applications_count INTEGER,
  match_score_cache INTEGER,
  recruiter_name VARCHAR(255),
  recruiter_company VARCHAR(255),
  recruiter_verified BOOLEAN,
  is_filled BOOLEAN,
  date_posted DATE,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS job_skills (
  job_id UUID NOT NULL,
  skill_id UUID NOT NULL,
  PRIMARY KEY (job_id, skill_id)
);

CREATE TABLE IF NOT EXISTS job_cycle_events (
  id UUID NOT NULL,
  job_id UUID,
  stage VARCHAR(255),
  title VARCHAR(255),
  event_at TIMESTAMPTZ,
  completed BOOLEAN,
  notes TEXT,
  actor_name VARCHAR(255),
  actor_user_id UUID,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS job_fill_details (
  job_id UUID NOT NULL,
  filled_candidate_id UUID,
  filled_candidate_name VARCHAR(255),
  rate VARCHAR(255),
  filled_date DATE,
  role VARCHAR(255),
  time_to_fill_days INTEGER,
  notes TEXT,
  PRIMARY KEY (job_id)
);

CREATE TABLE IF NOT EXISTS job_tagged_assessments (
  job_id UUID NOT NULL,
  assessment_template_id UUID,
  title VARCHAR(255),
  category VARCHAR(255),
  duration_minutes INTEGER,
  questions_count INTEGER,
  passing_score INTEGER,
  skills JSONB,
  auto_invite_on_apply BOOLEAN,
  PRIMARY KEY (job_id)
);

CREATE TABLE IF NOT EXISTS job_applicants (
  id UUID NOT NULL,
  job_id UUID,
  candidate_id UUID,
  seeker_user_id UUID,
  name VARCHAR(255),
  avatar_url VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(255),
  location VARCHAR(255),
  experience_years INTEGER,
  current_role VARCHAR(255),
  match_score INTEGER,
  stage VARCHAR(255),
  assessment_score NUMERIC(12,2),
  assessment_status VARCHAR(255),
  screening_notes TEXT,
  applied_date DATE,
  resume_url VARCHAR(255),
  seeker_status VARCHAR(255),
  client_name VARCHAR(255),
  submitting_agency VARCHAR(255),
  recruiter_note VARCHAR(255),
  interview_round VARCHAR(255),
  chat_thread_id UUID,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS job_views (
  id UUID NOT NULL,
  job_id UUID,
  viewer_user_id UUID,
  viewed_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS saved_jobs (
  id UUID NOT NULL,
  user_id UUID,
  job_id UUID,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS requisition_approvals (
  id UUID NOT NULL,
  job_id UUID,
  organization_id UUID,
  submitter_user_id UUID,
  hiring_manager_user_id UUID,
  title VARCHAR(255),
  department VARCHAR(255),
  submitter_label VARCHAR(255),
  hiring_manager_label VARCHAR(255),
  employment_type VARCHAR(255),
  location VARCHAR(255),
  proposed_rate NUMERIC(12,2),
  cap_rate NUMERIC(12,2),
  currency VARCHAR(255),
  rate_cap_status VARCHAR(255),
  status VARCHAR(255),
  submitted_date DATE,
  open_seats INTEGER,
  skills JSONB,
  description TEXT,
  rejection_reason TEXT,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS submittals (
  id UUID NOT NULL,
  job_id UUID,
  candidate_id UUID,
  recruiter_user_id UUID,
  hiring_manager_user_id UUID,
  organization_id UUID,
  job_title VARCHAR(255),
  client_company VARCHAR(255),
  location VARCHAR(255),
  candidate_name VARCHAR(255),
  candidate_role VARCHAR(255),
  candidate_experience_years INTEGER,
  candidate_skills JSONB,
  candidate_email VARCHAR(255),
  candidate_phone VARCHAR(255),
  candidate_visa VARCHAR(255),
  recruiter_name VARCHAR(255),
  recruiter_email VARCHAR(255),
  hiring_manager_name VARCHAR(255),
  hiring_manager_email VARCHAR(255),
  current_stage_index INTEGER,
  stage VARCHAR(255),
  status VARCHAR(255),
  submittal_date DATE,
  bill_rate NUMERIC(12,2),
  pay_rate NUMERIC(12,2),
  margin NUMERIC(12,2),
  currency VARCHAR(255),
  assessment_score NUMERIC(12,2),
  assessment_status VARCHAR(255),
  screening_notes TEXT,
  rtr_agreed BOOLEAN,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS submittal_stage_events (
  id UUID NOT NULL,
  submittal_id UUID,
  stage VARCHAR(255),
  title VARCHAR(255),
  status VARCHAR(255),
  notes TEXT,
  actor_user_id UUID,
  actor_name VARCHAR(255),
  event_at TIMESTAMPTZ,
  completed BOOLEAN,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS interviews (
  id UUID NOT NULL,
  submittal_id UUID,
  job_id UUID,
  candidate_id UUID,
  stage_name VARCHAR(255),
  scheduled_at TIMESTAMPTZ,
  interview_date DATE,
  interview_time_label VARCHAR(255),
  duration_minutes INTEGER,
  interviewer_name VARCHAR(255),
  interviewer_email VARCHAR(255),
  interviewer_user_id UUID,
  candidate_email VARCHAR(255),
  meeting_url VARCHAR(255),
  status VARCHAR(255),
  interview_type VARCHAR(255),
  feedback_notes TEXT,
  rating INTEGER,
  email_sent BOOLEAN,
  chat_dispatched BOOLEAN,
  agenda TEXT,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS scorecards (
  id UUID NOT NULL,
  interview_id UUID,
  submittal_id UUID,
  job_id UUID,
  candidate_id UUID,
  evaluator_user_id UUID,
  candidate_name VARCHAR(255),
  candidate_initials VARCHAR(255),
  avatar_bg VARCHAR(255),
  role_title VARCHAR(255),
  req_id_label VARCHAR(255),
  interview_date_label VARCHAR(255),
  interview_type VARCHAR(255),
  status VARCHAR(255),
  score_technical INTEGER,
  score_architecture INTEGER,
  score_communication INTEGER,
  score_problem_solving INTEGER,
  overall_recommendation VARCHAR(255),
  strengths TEXT,
  concerns TEXT,
  submitted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS placements (
  id UUID NOT NULL,
  submittal_id UUID,
  job_id UUID,
  candidate_id UUID,
  client_account_id UUID,
  client_manager_user_id UUID,
  placed_date DATE,
  start_date DATE,
  tenure VARCHAR(255),
  client_manager_name VARCHAR(255),
  margin NUMERIC(12,2),
  currency VARCHAR(255),
  work_model VARCHAR(255),
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS onboarding_phases (
  id UUID NOT NULL,
  placement_id UUID,
  phase_number INTEGER,
  title VARCHAR(255),
  responsible_role VARCHAR(255),
  description TEXT,
  completed BOOLEAN,
  completed_at DATE,
  completed_by VARCHAR(255),
  completed_by_user_id UUID,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS hm_shortlists (
  id UUID NOT NULL,
  job_id UUID,
  candidate_id UUID,
  reviewer_user_id UUID,
  name VARCHAR(255),
  initials VARCHAR(255),
  avatar_bg VARCHAR(255),
  req_id_label VARCHAR(255),
  req_title VARCHAR(255),
  match_score INTEGER,
  assessment_score NUMERIC(12,2),
  exp_years INTEGER,
  visa_status VARCHAR(255),
  location VARCHAR(255),
  rate_display VARCHAR(255),
  skills JSONB,
  recruiter_notes TEXT,
  status VARCHAR(255),
  scheduled_time VARCHAR(255),
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS hm_action_items (
  id UUID NOT NULL,
  job_id UUID,
  candidate_id UUID,
  assigned_user_id UUID,
  candidate_name VARCHAR(255),
  candidate_initials VARCHAR(255),
  avatar_bg VARCHAR(255),
  role_title VARCHAR(255),
  req_id_label VARCHAR(255),
  match_score INTEGER,
  exp_years INTEGER,
  location VARCHAR(255),
  status VARCHAR(255),
  submitted_by_label VARCHAR(255),
  time_ago VARCHAR(255),
  skills JSONB,
  screening_notes TEXT,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS rtr_agreements (
  id UUID NOT NULL,
  submittal_id UUID,
  candidate_id UUID,
  job_id UUID,
  agency_org_id UUID,
  agreed BOOLEAN,
  agreed_at TIMESTAMPTZ,
  agreed_by_user_id UUID,
  document_url VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS assessment_templates (
  id UUID NOT NULL,
  title VARCHAR(255),
  category VARCHAR(255),
  passing_score INTEGER,
  duration_minutes INTEGER,
  questions_count INTEGER,
  portal_name VARCHAR(255),
  description TEXT,
  tier VARCHAR(255),
  skills_covered JSONB,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS assessment_template_skills (
  assessment_template_id UUID NOT NULL,
  skill_id UUID NOT NULL,
  PRIMARY KEY (assessment_template_id, skill_id)
);

CREATE TABLE IF NOT EXISTS assessment_attempts (
  id UUID NOT NULL,
  assessment_template_id UUID,
  user_id UUID,
  job_id UUID,
  candidate_id UUID,
  title VARCHAR(255),
  category VARCHAR(255),
  passing_score INTEGER,
  duration_minutes INTEGER,
  portal_name VARCHAR(255),
  status VARCHAR(255),
  score NUMERIC(12,2),
  attempts INTEGER,
  description TEXT,
  tier VARCHAR(255),
  initiated_by_role VARCHAR(255),
  initiated_by_name VARCHAR(255),
  cosign_hr_manager VARCHAR(255),
  job_title_context VARCHAR(255),
  company_context VARCHAR(255),
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS assessment_invites (
  id UUID NOT NULL,
  assessment_template_id UUID,
  invitee_user_id UUID,
  initiated_by_user_id UUID,
  job_id UUID,
  tier VARCHAR(255),
  status VARCHAR(255),
  sent_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS connections (
  id UUID NOT NULL,
  requester_user_id UUID,
  addressee_user_id UUID,
  name_snapshot VARCHAR(255),
  company_snapshot VARCHAR(255),
  role_snapshot VARCHAR(255),
  connections_count_snapshot INTEGER,
  active_hotlist_count INTEGER,
  avatar_color VARCHAR(255),
  status VARCHAR(255),
  requested_at TIMESTAMPTZ,
  connected_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS partner_requests (
  id UUID NOT NULL,
  sender_user_id UUID,
  sender_org_id UUID,
  candidate_id UUID,
  job_id UUID,
  target_user_id UUID,
  sender_name VARCHAR(255),
  company_name VARCHAR(255),
  type VARCHAR(255),
  candidate_title VARCHAR(255),
  candidate_name VARCHAR(255),
  target_job VARCHAR(255),
  details TEXT,
  status VARCHAR(255),
  created_at TIMESTAMPTZ,
  resolved_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS chat_threads (
  id UUID NOT NULL,
  job_id UUID,
  candidate_id UUID,
  thread_type VARCHAR(255),
  status VARCHAR(255),
  status_tag VARCHAR(255),
  initiated_by VARCHAR(255),
  is_pending_request BOOLEAN,
  is_confirmed_by_recruiter BOOLEAN,
  recruiter_name VARCHAR(255),
  recruiter_title VARCHAR(255),
  recruiter_company VARCHAR(255),
  recruiter_avatar_url VARCHAR(255),
  recruiter_verified BOOLEAN,
  candidate_name VARCHAR(255),
  job_title_ref VARCHAR(255),
  job_rate_ref VARCHAR(255),
  job_location_ref VARCHAR(255),
  message_preview VARCHAR(255),
  unread BOOLEAN,
  initialized_at TIMESTAMPTZ,
  last_message_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS chat_thread_participants (
  id UUID NOT NULL,
  chat_thread_id UUID,
  user_id UUID,
  participant_role VARCHAR(255),
  is_online BOOLEAN,
  last_read_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID NOT NULL,
  chat_thread_id UUID,
  sender_user_id UUID,
  sender_side VARCHAR(255),
  text TEXT,
  is_initial_inquiry BOOLEAN,
  is_table BOOLEAN,
  table_data JSONB,
  sent_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS notifications (
  id UUID NOT NULL,
  user_id UUID,
  kind VARCHAR(255),
  title VARCHAR(255),
  body TEXT,
  time_label VARCHAR(255),
  unread BOOLEAN,
  link_entity_type VARCHAR(255),
  link_entity_id UUID,
  created_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS client_accounts (
  id UUID NOT NULL,
  organization_id UUID,
  account_admin_user_id UUID,
  company_name VARCHAR(255),
  logo_text VARCHAR(255),
  logo_bg VARCHAR(255),
  type VARCHAR(255),
  account_admin_name VARCHAR(255),
  status VARCHAR(255),
  active_requisitions_count INTEGER,
  active_bench_placements_count INTEGER,
  payment_terms VARCHAR(255),
  primary_contact_name VARCHAR(255),
  primary_contact_email VARCHAR(255),
  primary_contact_phone VARCHAR(255),
  primary_contact_role VARCHAR(255),
  contract_expiry DATE,
  notes TEXT,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS client_requisitions (
  id UUID NOT NULL,
  client_account_id UUID,
  created_by_user_id UUID,
  linked_job_id UUID,
  title VARCHAR(255),
  status VARCHAR(255),
  vendors_count INTEGER,
  submittals_count INTEGER,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS vendor_relationships (
  id UUID NOT NULL,
  client_account_id UUID,
  vendor_organization_id UUID,
  vendor_name VARCHAR(255),
  tier VARCHAR(255),
  status VARCHAR(255),
  active_consultants INTEGER,
  rating NUMERIC(12,2),
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS client_req_vendor_distributions (
  id UUID NOT NULL,
  client_requisition_id UUID,
  vendor_relationship_id UUID,
  distributed_at TIMESTAMPTZ,
  status VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS timesheets (
  id UUID NOT NULL,
  placement_id UUID,
  client_account_id UUID,
  vendor_organization_id UUID,
  consultant_user_id UUID,
  candidate_id UUID,
  consultant_name VARCHAR(255),
  vendor_name VARCHAR(255),
  period_label VARCHAR(255),
  period_start DATE,
  period_end DATE,
  hours NUMERIC(12,2),
  status VARCHAR(255),
  approved_by_user_id UUID,
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS documents (
  id UUID NOT NULL,
  organization_id UUID,
  uploaded_by_user_id UUID,
  candidate_id UUID,
  job_id UUID,
  client_account_id UUID,
  submittal_id UUID,
  name VARCHAR(255),
  doc_type VARCHAR(255),
  status VARCHAR(255),
  storage_url VARCHAR(255),
  mime_type VARCHAR(255),
  file_size_bytes BIGINT,
  updated_label DATE,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID NOT NULL,
  organization_id UUID,
  plan_name VARCHAR(255),
  billing_cycle VARCHAR(255),
  billing_cycle_label VARCHAR(255),
  price NUMERIC(12,2),
  currency VARCHAR(255),
  total_seats INTEGER,
  allocated_seats INTEGER,
  available_seats INTEGER,
  additional_seat_price NUMERIC(12,2),
  renewal_date DATE,
  status VARCHAR(255),
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS subscription_features (
  id UUID NOT NULL,
  subscription_id UUID,
  feature_text VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS payment_methods (
  id UUID NOT NULL,
  subscription_id UUID,
  card_brand VARCHAR(255),
  last4 VARCHAR(255),
  exp_date VARCHAR(255),
  cardholder VARCHAR(255),
  is_default BOOLEAN,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS invoices (
  id UUID NOT NULL,
  subscription_id UUID,
  organization_id UUID,
  invoice_number VARCHAR(255),
  invoice_date DATE,
  amount NUMERIC(12,2),
  currency VARCHAR(255),
  status VARCHAR(255),
  period_label VARCHAR(255),
  period_start DATE,
  period_end DATE,
  pdf_url VARCHAR(255),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS agency_kyc_records (
  id UUID NOT NULL,
  organization_id UUID,
  agency_name VARCHAR(255),
  ein_number VARCHAR(255),
  contact_name VARCHAR(255),
  contact_email VARCHAR(255),
  domain VARCHAR(255),
  location VARCHAR(255),
  coi_status VARCHAR(255),
  coi_expiry VARCHAR(255),
  recruiter_seats_requested INTEGER,
  status VARCHAR(255),
  notes TEXT,
  submitted_at TIMESTAMPTZ,
  decided_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS trust_records (
  id UUID NOT NULL,
  organization_id UUID,
  user_id UUID,
  entity_name VARCHAR(255),
  type VARCHAR(255),
  status VARCHAR(255),
  risk_score VARCHAR(255),
  submitted_label VARCHAR(255),
  submitted_at TIMESTAMPTZ,
  decided_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS rtr_disputes (
  id UUID NOT NULL,
  agency_a_org_id UUID,
  agency_b_org_id UUID,
  candidate_id UUID,
  job_id UUID,
  agency_a_recruiter_user_id UUID,
  agency_b_recruiter_user_id UUID,
  candidate_name VARCHAR(255),
  job_role VARCHAR(255),
  client_target VARCHAR(255),
  agency_a_name VARCHAR(255),
  agency_a_recruiter_name VARCHAR(255),
  agency_a_submittal_time TIMESTAMPTZ,
  agency_a_rate_proposed VARCHAR(255),
  agency_a_signed_rtr BOOLEAN,
  agency_b_name VARCHAR(255),
  agency_b_recruiter_name VARCHAR(255),
  agency_b_submittal_time TIMESTAMPTZ,
  agency_b_rate_proposed VARCHAR(255),
  agency_b_signed_rtr BOOLEAN,
  client_recruiter_feedback TEXT,
  status VARCHAR(255),
  resolution_notes TEXT,
  created_at TIMESTAMPTZ,
  resolved_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS fraud_cases (
  id UUID NOT NULL,
  organization_id UUID,
  candidate_id UUID,
  reported_by_user_id UUID,
  type VARCHAR(255),
  target_candidate_name VARCHAR(255),
  reported_by_label VARCHAR(255),
  agency_associated_name VARCHAR(255),
  severity VARCHAR(255),
  status VARCHAR(255),
  details TEXT,
  evidence_provided TEXT,
  reported_at TIMESTAMPTZ,
  resolved_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS moderation_disputes (
  id UUID NOT NULL,
  reporter_user_id UUID,
  against_user_id UUID,
  against_org_id UUID,
  reporter_label VARCHAR(255),
  against_label VARCHAR(255),
  reason VARCHAR(255),
  status VARCHAR(255),
  date_label VARCHAR(255),
  created_at TIMESTAMPTZ,
  resolved_at TIMESTAMPTZ,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS recruiter_performance_stats (
  id UUID NOT NULL,
  organization_id UUID,
  user_id UUID,
  name VARCHAR(255),
  avatar_color VARCHAR(255),
  initials VARCHAR(255),
  role VARCHAR(255),
  assigned_jobs INTEGER,
  submittals_made INTEGER,
  interviews_scheduled INTEGER,
  jobs_filled INTEGER,
  fill_rate_percentage NUMERIC(12,2),
  avg_time_to_fill_days NUMERIC(12,2),
  period_start DATE,
  period_end DATE,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS bench_sales_performance_stats (
  id UUID NOT NULL,
  organization_id UUID,
  user_id UUID,
  name VARCHAR(255),
  avatar_color VARCHAR(255),
  initials VARCHAR(255),
  role VARCHAR(255),
  candidates_added INTEGER,
  sent_for_approval INTEGER,
  approved_on_bench INTEGER,
  client_submittals INTEGER,
  interviews_won INTEGER,
  placements_closed INTEGER,
  period_start DATE,
  period_end DATE,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS help_articles (
  id UUID NOT NULL,
  slug VARCHAR(255) UNIQUE,
  title VARCHAR(255),
  body TEXT,
  category VARCHAR(255),
  sort_order INTEGER,
  published BOOLEAN,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS workspace_settings (
  organization_id UUID NOT NULL,
  notification_prefs JSONB,
  privacy_prefs JSONB,
  billing_alert_prefs JSONB,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY (organization_id)
);

-- Foreign keys
ALTER TABLE memberships ADD CONSTRAINT fk_memberships_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE memberships ADD CONSTRAINT fk_memberships_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE team_permissions ADD CONSTRAINT fk_team_permissions_membership_id FOREIGN KEY (membership_id) REFERENCES memberships(id);
ALTER TABLE user_profiles ADD CONSTRAINT fk_user_profiles_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE organization_branding ADD CONSTRAINT fk_organization_branding_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE password_reset_tokens ADD CONSTRAINT fk_password_reset_tokens_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE auth_sessions ADD CONSTRAINT fk_auth_sessions_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE organization_saves ADD CONSTRAINT fk_organization_saves_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE organization_saves ADD CONSTRAINT fk_organization_saves_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE states ADD CONSTRAINT fk_states_country_code FOREIGN KEY (country_code) REFERENCES countries(code);
ALTER TABLE cities ADD CONSTRAINT fk_cities_state_id FOREIGN KEY (state_id) REFERENCES states(id);
ALTER TABLE visa_types ADD CONSTRAINT fk_visa_types_country_code FOREIGN KEY (country_code) REFERENCES countries(code);
ALTER TABLE candidates ADD CONSTRAINT fk_candidates_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE candidates ADD CONSTRAINT fk_candidates_posted_by_user_id FOREIGN KEY (posted_by_user_id) REFERENCES users(id);
ALTER TABLE candidates ADD CONSTRAINT fk_candidates_linked_seeker_user_id FOREIGN KEY (linked_seeker_user_id) REFERENCES users(id);
ALTER TABLE candidate_skills ADD CONSTRAINT fk_candidate_skills_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE candidate_skills ADD CONSTRAINT fk_candidate_skills_skill_id FOREIGN KEY (skill_id) REFERENCES skills(id);
ALTER TABLE hotlist_posts ADD CONSTRAINT fk_hotlist_posts_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE hotlist_posts ADD CONSTRAINT fk_hotlist_posts_posted_by_user_id FOREIGN KEY (posted_by_user_id) REFERENCES users(id);
ALTER TABLE hotlist_posts ADD CONSTRAINT fk_hotlist_posts_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE saved_candidates ADD CONSTRAINT fk_saved_candidates_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE saved_candidates ADD CONSTRAINT fk_saved_candidates_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE candidate_likes ADD CONSTRAINT fk_candidate_likes_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE candidate_likes ADD CONSTRAINT fk_candidate_likes_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE candidate_notes ADD CONSTRAINT fk_candidate_notes_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE candidate_notes ADD CONSTRAINT fk_candidate_notes_author_user_id FOREIGN KEY (author_user_id) REFERENCES users(id);
ALTER TABLE portfolio_projects ADD CONSTRAINT fk_portfolio_projects_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE portfolio_project_features ADD CONSTRAINT fk_portfolio_project_features_portfolio_project_id FOREIGN KEY (portfolio_project_id) REFERENCES portfolio_projects(id);
ALTER TABLE portfolio_project_tech ADD CONSTRAINT fk_portfolio_project_tech_portfolio_project_id FOREIGN KEY (portfolio_project_id) REFERENCES portfolio_projects(id);
ALTER TABLE candidate_approvals ADD CONSTRAINT fk_candidate_approvals_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE candidate_approvals ADD CONSTRAINT fk_candidate_approvals_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE candidate_approvals ADD CONSTRAINT fk_candidate_approvals_submitted_by_user_id FOREIGN KEY (submitted_by_user_id) REFERENCES users(id);
ALTER TABLE candidate_approvals ADD CONSTRAINT fk_candidate_approvals_assigned_bench_user_id FOREIGN KEY (assigned_bench_user_id) REFERENCES users(id);
ALTER TABLE approved_bench_candidates ADD CONSTRAINT fk_approved_bench_candidates_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE approved_bench_candidates ADD CONSTRAINT fk_approved_bench_candidates_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE approved_bench_candidates ADD CONSTRAINT fk_approved_bench_candidates_account_manager_user_id FOREIGN KEY (account_manager_user_id) REFERENCES users(id);
ALTER TABLE jobs ADD CONSTRAINT fk_jobs_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE jobs ADD CONSTRAINT fk_jobs_created_by_user_id FOREIGN KEY (created_by_user_id) REFERENCES users(id);
ALTER TABLE jobs ADD CONSTRAINT fk_jobs_client_account_id FOREIGN KEY (client_account_id) REFERENCES client_accounts(id);
ALTER TABLE jobs ADD CONSTRAINT fk_jobs_hiring_manager_user_id FOREIGN KEY (hiring_manager_user_id) REFERENCES users(id);
ALTER TABLE job_skills ADD CONSTRAINT fk_job_skills_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE job_skills ADD CONSTRAINT fk_job_skills_skill_id FOREIGN KEY (skill_id) REFERENCES skills(id);
ALTER TABLE job_cycle_events ADD CONSTRAINT fk_job_cycle_events_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE job_cycle_events ADD CONSTRAINT fk_job_cycle_events_actor_user_id FOREIGN KEY (actor_user_id) REFERENCES users(id);
ALTER TABLE job_fill_details ADD CONSTRAINT fk_job_fill_details_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE job_fill_details ADD CONSTRAINT fk_job_fill_details_filled_candidate_id FOREIGN KEY (filled_candidate_id) REFERENCES candidates(id);
ALTER TABLE job_tagged_assessments ADD CONSTRAINT fk_job_tagged_assessments_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE job_tagged_assessments ADD CONSTRAINT fk_job_tagged_assessments_assessment_template_id FOREIGN KEY (assessment_template_id) REFERENCES assessment_templates(id);
ALTER TABLE job_applicants ADD CONSTRAINT fk_job_applicants_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE job_applicants ADD CONSTRAINT fk_job_applicants_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE job_applicants ADD CONSTRAINT fk_job_applicants_seeker_user_id FOREIGN KEY (seeker_user_id) REFERENCES users(id);
ALTER TABLE job_applicants ADD CONSTRAINT fk_job_applicants_chat_thread_id FOREIGN KEY (chat_thread_id) REFERENCES chat_threads(id);
ALTER TABLE job_views ADD CONSTRAINT fk_job_views_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE job_views ADD CONSTRAINT fk_job_views_viewer_user_id FOREIGN KEY (viewer_user_id) REFERENCES users(id);
ALTER TABLE saved_jobs ADD CONSTRAINT fk_saved_jobs_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE saved_jobs ADD CONSTRAINT fk_saved_jobs_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE requisition_approvals ADD CONSTRAINT fk_requisition_approvals_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE requisition_approvals ADD CONSTRAINT fk_requisition_approvals_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE requisition_approvals ADD CONSTRAINT fk_requisition_approvals_submitter_user_id FOREIGN KEY (submitter_user_id) REFERENCES users(id);
ALTER TABLE requisition_approvals ADD CONSTRAINT fk_requisition_approvals_hiring_manager_user_id FOREIGN KEY (hiring_manager_user_id) REFERENCES users(id);
ALTER TABLE submittals ADD CONSTRAINT fk_submittals_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE submittals ADD CONSTRAINT fk_submittals_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE submittals ADD CONSTRAINT fk_submittals_recruiter_user_id FOREIGN KEY (recruiter_user_id) REFERENCES users(id);
ALTER TABLE submittals ADD CONSTRAINT fk_submittals_hiring_manager_user_id FOREIGN KEY (hiring_manager_user_id) REFERENCES users(id);
ALTER TABLE submittals ADD CONSTRAINT fk_submittals_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE submittal_stage_events ADD CONSTRAINT fk_submittal_stage_events_submittal_id FOREIGN KEY (submittal_id) REFERENCES submittals(id);
ALTER TABLE submittal_stage_events ADD CONSTRAINT fk_submittal_stage_events_actor_user_id FOREIGN KEY (actor_user_id) REFERENCES users(id);
ALTER TABLE interviews ADD CONSTRAINT fk_interviews_submittal_id FOREIGN KEY (submittal_id) REFERENCES submittals(id);
ALTER TABLE interviews ADD CONSTRAINT fk_interviews_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE interviews ADD CONSTRAINT fk_interviews_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE interviews ADD CONSTRAINT fk_interviews_interviewer_user_id FOREIGN KEY (interviewer_user_id) REFERENCES users(id);
ALTER TABLE scorecards ADD CONSTRAINT fk_scorecards_interview_id FOREIGN KEY (interview_id) REFERENCES interviews(id);
ALTER TABLE scorecards ADD CONSTRAINT fk_scorecards_submittal_id FOREIGN KEY (submittal_id) REFERENCES submittals(id);
ALTER TABLE scorecards ADD CONSTRAINT fk_scorecards_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE scorecards ADD CONSTRAINT fk_scorecards_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE scorecards ADD CONSTRAINT fk_scorecards_evaluator_user_id FOREIGN KEY (evaluator_user_id) REFERENCES users(id);
ALTER TABLE placements ADD CONSTRAINT fk_placements_submittal_id FOREIGN KEY (submittal_id) REFERENCES submittals(id);
ALTER TABLE placements ADD CONSTRAINT fk_placements_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE placements ADD CONSTRAINT fk_placements_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE placements ADD CONSTRAINT fk_placements_client_account_id FOREIGN KEY (client_account_id) REFERENCES client_accounts(id);
ALTER TABLE placements ADD CONSTRAINT fk_placements_client_manager_user_id FOREIGN KEY (client_manager_user_id) REFERENCES users(id);
ALTER TABLE onboarding_phases ADD CONSTRAINT fk_onboarding_phases_placement_id FOREIGN KEY (placement_id) REFERENCES placements(id);
ALTER TABLE onboarding_phases ADD CONSTRAINT fk_onboarding_phases_completed_by_user_id FOREIGN KEY (completed_by_user_id) REFERENCES users(id);
ALTER TABLE hm_shortlists ADD CONSTRAINT fk_hm_shortlists_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE hm_shortlists ADD CONSTRAINT fk_hm_shortlists_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE hm_shortlists ADD CONSTRAINT fk_hm_shortlists_reviewer_user_id FOREIGN KEY (reviewer_user_id) REFERENCES users(id);
ALTER TABLE hm_action_items ADD CONSTRAINT fk_hm_action_items_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE hm_action_items ADD CONSTRAINT fk_hm_action_items_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE hm_action_items ADD CONSTRAINT fk_hm_action_items_assigned_user_id FOREIGN KEY (assigned_user_id) REFERENCES users(id);
ALTER TABLE rtr_agreements ADD CONSTRAINT fk_rtr_agreements_submittal_id FOREIGN KEY (submittal_id) REFERENCES submittals(id);
ALTER TABLE rtr_agreements ADD CONSTRAINT fk_rtr_agreements_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE rtr_agreements ADD CONSTRAINT fk_rtr_agreements_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE rtr_agreements ADD CONSTRAINT fk_rtr_agreements_agency_org_id FOREIGN KEY (agency_org_id) REFERENCES organizations(id);
ALTER TABLE rtr_agreements ADD CONSTRAINT fk_rtr_agreements_agreed_by_user_id FOREIGN KEY (agreed_by_user_id) REFERENCES users(id);
ALTER TABLE assessment_template_skills ADD CONSTRAINT fk_assessment_template_skills_assessment_template_id FOREIGN KEY (assessment_template_id) REFERENCES assessment_templates(id);
ALTER TABLE assessment_template_skills ADD CONSTRAINT fk_assessment_template_skills_skill_id FOREIGN KEY (skill_id) REFERENCES skills(id);
ALTER TABLE assessment_attempts ADD CONSTRAINT fk_assessment_attempts_assessment_template_id FOREIGN KEY (assessment_template_id) REFERENCES assessment_templates(id);
ALTER TABLE assessment_attempts ADD CONSTRAINT fk_assessment_attempts_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE assessment_attempts ADD CONSTRAINT fk_assessment_attempts_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE assessment_attempts ADD CONSTRAINT fk_assessment_attempts_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE assessment_invites ADD CONSTRAINT fk_assessment_invites_assessment_template_id FOREIGN KEY (assessment_template_id) REFERENCES assessment_templates(id);
ALTER TABLE assessment_invites ADD CONSTRAINT fk_assessment_invites_invitee_user_id FOREIGN KEY (invitee_user_id) REFERENCES users(id);
ALTER TABLE assessment_invites ADD CONSTRAINT fk_assessment_invites_initiated_by_user_id FOREIGN KEY (initiated_by_user_id) REFERENCES users(id);
ALTER TABLE assessment_invites ADD CONSTRAINT fk_assessment_invites_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE connections ADD CONSTRAINT fk_connections_requester_user_id FOREIGN KEY (requester_user_id) REFERENCES users(id);
ALTER TABLE connections ADD CONSTRAINT fk_connections_addressee_user_id FOREIGN KEY (addressee_user_id) REFERENCES users(id);
ALTER TABLE partner_requests ADD CONSTRAINT fk_partner_requests_sender_user_id FOREIGN KEY (sender_user_id) REFERENCES users(id);
ALTER TABLE partner_requests ADD CONSTRAINT fk_partner_requests_sender_org_id FOREIGN KEY (sender_org_id) REFERENCES organizations(id);
ALTER TABLE partner_requests ADD CONSTRAINT fk_partner_requests_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE partner_requests ADD CONSTRAINT fk_partner_requests_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE partner_requests ADD CONSTRAINT fk_partner_requests_target_user_id FOREIGN KEY (target_user_id) REFERENCES users(id);
ALTER TABLE chat_threads ADD CONSTRAINT fk_chat_threads_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE chat_threads ADD CONSTRAINT fk_chat_threads_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE chat_thread_participants ADD CONSTRAINT fk_chat_thread_participants_chat_thread_id FOREIGN KEY (chat_thread_id) REFERENCES chat_threads(id);
ALTER TABLE chat_thread_participants ADD CONSTRAINT fk_chat_thread_participants_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE chat_messages ADD CONSTRAINT fk_chat_messages_chat_thread_id FOREIGN KEY (chat_thread_id) REFERENCES chat_threads(id);
ALTER TABLE chat_messages ADD CONSTRAINT fk_chat_messages_sender_user_id FOREIGN KEY (sender_user_id) REFERENCES users(id);
ALTER TABLE notifications ADD CONSTRAINT fk_notifications_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE client_accounts ADD CONSTRAINT fk_client_accounts_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE client_accounts ADD CONSTRAINT fk_client_accounts_account_admin_user_id FOREIGN KEY (account_admin_user_id) REFERENCES users(id);
ALTER TABLE client_requisitions ADD CONSTRAINT fk_client_requisitions_client_account_id FOREIGN KEY (client_account_id) REFERENCES client_accounts(id);
ALTER TABLE client_requisitions ADD CONSTRAINT fk_client_requisitions_created_by_user_id FOREIGN KEY (created_by_user_id) REFERENCES users(id);
ALTER TABLE client_requisitions ADD CONSTRAINT fk_client_requisitions_linked_job_id FOREIGN KEY (linked_job_id) REFERENCES jobs(id);
ALTER TABLE vendor_relationships ADD CONSTRAINT fk_vendor_relationships_client_account_id FOREIGN KEY (client_account_id) REFERENCES client_accounts(id);
ALTER TABLE vendor_relationships ADD CONSTRAINT fk_vendor_relationships_vendor_organization_id FOREIGN KEY (vendor_organization_id) REFERENCES organizations(id);
ALTER TABLE client_req_vendor_distributions ADD CONSTRAINT fk_client_req_vendor_distributions_client_requisition_id FOREIGN KEY (client_requisition_id) REFERENCES client_requisitions(id);
ALTER TABLE client_req_vendor_distributions ADD CONSTRAINT fk_client_req_vendor_distributions_vendor_relationship_id FOREIGN KEY (vendor_relationship_id) REFERENCES vendor_relationships(id);
ALTER TABLE timesheets ADD CONSTRAINT fk_timesheets_placement_id FOREIGN KEY (placement_id) REFERENCES placements(id);
ALTER TABLE timesheets ADD CONSTRAINT fk_timesheets_client_account_id FOREIGN KEY (client_account_id) REFERENCES client_accounts(id);
ALTER TABLE timesheets ADD CONSTRAINT fk_timesheets_vendor_organization_id FOREIGN KEY (vendor_organization_id) REFERENCES organizations(id);
ALTER TABLE timesheets ADD CONSTRAINT fk_timesheets_consultant_user_id FOREIGN KEY (consultant_user_id) REFERENCES users(id);
ALTER TABLE timesheets ADD CONSTRAINT fk_timesheets_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE timesheets ADD CONSTRAINT fk_timesheets_approved_by_user_id FOREIGN KEY (approved_by_user_id) REFERENCES users(id);
ALTER TABLE documents ADD CONSTRAINT fk_documents_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE documents ADD CONSTRAINT fk_documents_uploaded_by_user_id FOREIGN KEY (uploaded_by_user_id) REFERENCES users(id);
ALTER TABLE documents ADD CONSTRAINT fk_documents_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE documents ADD CONSTRAINT fk_documents_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE documents ADD CONSTRAINT fk_documents_client_account_id FOREIGN KEY (client_account_id) REFERENCES client_accounts(id);
ALTER TABLE documents ADD CONSTRAINT fk_documents_submittal_id FOREIGN KEY (submittal_id) REFERENCES submittals(id);
ALTER TABLE subscriptions ADD CONSTRAINT fk_subscriptions_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE subscription_features ADD CONSTRAINT fk_subscription_features_subscription_id FOREIGN KEY (subscription_id) REFERENCES subscriptions(id);
ALTER TABLE payment_methods ADD CONSTRAINT fk_payment_methods_subscription_id FOREIGN KEY (subscription_id) REFERENCES subscriptions(id);
ALTER TABLE invoices ADD CONSTRAINT fk_invoices_subscription_id FOREIGN KEY (subscription_id) REFERENCES subscriptions(id);
ALTER TABLE invoices ADD CONSTRAINT fk_invoices_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE agency_kyc_records ADD CONSTRAINT fk_agency_kyc_records_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE trust_records ADD CONSTRAINT fk_trust_records_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE trust_records ADD CONSTRAINT fk_trust_records_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE rtr_disputes ADD CONSTRAINT fk_rtr_disputes_agency_a_org_id FOREIGN KEY (agency_a_org_id) REFERENCES organizations(id);
ALTER TABLE rtr_disputes ADD CONSTRAINT fk_rtr_disputes_agency_b_org_id FOREIGN KEY (agency_b_org_id) REFERENCES organizations(id);
ALTER TABLE rtr_disputes ADD CONSTRAINT fk_rtr_disputes_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE rtr_disputes ADD CONSTRAINT fk_rtr_disputes_job_id FOREIGN KEY (job_id) REFERENCES jobs(id);
ALTER TABLE rtr_disputes ADD CONSTRAINT fk_rtr_disputes_agency_a_recruiter_user_id FOREIGN KEY (agency_a_recruiter_user_id) REFERENCES users(id);
ALTER TABLE rtr_disputes ADD CONSTRAINT fk_rtr_disputes_agency_b_recruiter_user_id FOREIGN KEY (agency_b_recruiter_user_id) REFERENCES users(id);
ALTER TABLE fraud_cases ADD CONSTRAINT fk_fraud_cases_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE fraud_cases ADD CONSTRAINT fk_fraud_cases_candidate_id FOREIGN KEY (candidate_id) REFERENCES candidates(id);
ALTER TABLE fraud_cases ADD CONSTRAINT fk_fraud_cases_reported_by_user_id FOREIGN KEY (reported_by_user_id) REFERENCES users(id);
ALTER TABLE moderation_disputes ADD CONSTRAINT fk_moderation_disputes_against_user_id FOREIGN KEY (against_user_id) REFERENCES users(id);
ALTER TABLE moderation_disputes ADD CONSTRAINT fk_moderation_disputes_against_org_id FOREIGN KEY (against_org_id) REFERENCES organizations(id);
ALTER TABLE recruiter_performance_stats ADD CONSTRAINT fk_recruiter_performance_stats_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE recruiter_performance_stats ADD CONSTRAINT fk_recruiter_performance_stats_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE bench_sales_performance_stats ADD CONSTRAINT fk_bench_sales_performance_stats_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);
ALTER TABLE bench_sales_performance_stats ADD CONSTRAINT fk_bench_sales_performance_stats_user_id FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE workspace_settings ADD CONSTRAINT fk_workspace_settings_organization_id FOREIGN KEY (organization_id) REFERENCES organizations(id);

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_candidates_organization_id ON candidates(organization_id);
CREATE INDEX IF NOT EXISTS idx_jobs_organization_id ON jobs(organization_id);
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_submittals_job_id ON submittals(job_id);
CREATE INDEX IF NOT EXISTS idx_submittals_candidate_id ON submittals(candidate_id);
CREATE INDEX IF NOT EXISTS idx_submittals_status ON submittals(status);
CREATE INDEX IF NOT EXISTS idx_job_applicants_job_id ON job_applicants(job_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_chat_thread_id ON chat_messages(chat_thread_id);
CREATE INDEX IF NOT EXISTS idx_documents_organization_id ON documents(organization_id);
CREATE INDEX IF NOT EXISTS idx_memberships_user_id ON memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_memberships_organization_id ON memberships(organization_id);

-- Done. In DBeaver: right-click schema kyconnect → View Diagram