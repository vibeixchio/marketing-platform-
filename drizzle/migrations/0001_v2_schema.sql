-- Shadow V2 Migration
-- Adds: analytics_events, contact_activities, agent_runs, agent_approvals,
--        email_campaign_variants, comments, approval_requests, brands,
--        failed_jobs, api_keys, webhook_endpoints, webhook_deliveries

-- ============================================================================
-- EPIC 1: Attribution & Analytics
-- ============================================================================

CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  contact_id uuid REFERENCES contacts(id) ON DELETE SET NULL,
  session_id text,
  event_type varchar(50) NOT NULL,
  event_data jsonb NOT NULL,
  campaign_id uuid REFERENCES campaigns(id) ON DELETE SET NULL,
  post_id uuid REFERENCES posts(id) ON DELETE SET NULL,
  link_id uuid REFERENCES links(id) ON DELETE SET NULL,
  occurred_at timestamp NOT NULL DEFAULT now(),
  ip text,
  user_agent text,
  country text,
  city text
);

CREATE INDEX IF NOT EXISTS analytics_events_workspace_idx ON analytics_events(workspace_id);
CREATE INDEX IF NOT EXISTS analytics_events_contact_idx ON analytics_events(contact_id);
CREATE INDEX IF NOT EXISTS analytics_events_campaign_idx ON analytics_events(campaign_id);
CREATE INDEX IF NOT EXISTS analytics_events_occurred_at_idx ON analytics_events(occurred_at);

CREATE TABLE IF NOT EXISTS contact_activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id uuid NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  event_id uuid NOT NULL REFERENCES analytics_events(id) ON DELETE CASCADE,
  activity_type varchar(50) NOT NULL,
  description text,
  metadata jsonb,
  occurred_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS contact_activities_contact_idx ON contact_activities(contact_id);
CREATE INDEX IF NOT EXISTS contact_activities_occurred_at_idx ON contact_activities(occurred_at);

-- ============================================================================
-- EPIC 2: Agents & Automation
-- ============================================================================

CREATE TABLE IF NOT EXISTS agent_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  agent_type varchar(50) NOT NULL,
  input_context jsonb NOT NULL,
  output_actions jsonb,
  status varchar(20) NOT NULL DEFAULT 'running',
  started_at timestamp NOT NULL DEFAULT now(),
  completed_at timestamp,
  error_message text
);

CREATE INDEX IF NOT EXISTS agent_runs_workspace_idx ON agent_runs(workspace_id);
CREATE INDEX IF NOT EXISTS agent_runs_user_idx ON agent_runs(user_id);
CREATE INDEX IF NOT EXISTS agent_runs_status_idx ON agent_runs(status);

CREATE TABLE IF NOT EXISTS agent_approvals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_run_id uuid NOT NULL REFERENCES agent_runs(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action_type varchar(50) NOT NULL,
  action_data jsonb NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'pending',
  comments text,
  decided_at timestamp,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS agent_approvals_agent_run_idx ON agent_approvals(agent_run_id);
CREATE INDEX IF NOT EXISTS agent_approvals_status_idx ON agent_approvals(status);

-- ============================================================================
-- EPIC 3: Email A/B Testing
-- ============================================================================

CREATE TABLE IF NOT EXISTS email_campaign_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email_campaign_id uuid NOT NULL REFERENCES email_campaigns(id) ON DELETE CASCADE,
  variant_index integer NOT NULL,
  subject text NOT NULL,
  content jsonb NOT NULL,
  sent_count integer DEFAULT 0,
  open_count integer DEFAULT 0,
  click_count integer DEFAULT 0
);

CREATE INDEX IF NOT EXISTS email_variants_campaign_idx ON email_campaign_variants(email_campaign_id);

-- Add A/B test fields to email_campaigns
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS is_ab_test boolean DEFAULT false;
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS variants jsonb;
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS test_size_percent integer;
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS winner_criteria varchar(20);
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS wait_time_hours integer;
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS test_started_at timestamp;
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS winner_variant_id uuid REFERENCES email_campaign_variants(id);
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS winner_selected_at timestamp;

-- ============================================================================
-- EPIC 4: Comments & Approvals
-- ============================================================================

CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  entity_type varchar(50) NOT NULL,
  entity_id uuid NOT NULL,
  parent_comment_id uuid REFERENCES comments(id) ON DELETE CASCADE,
  content text NOT NULL,
  mentions jsonb DEFAULT '[]'::jsonb,
  resolved boolean NOT NULL DEFAULT false,
  resolved_by uuid REFERENCES users(id) ON DELETE SET NULL,
  resolved_at timestamp,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS comments_entity_idx ON comments(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS comments_user_idx ON comments(user_id);
CREATE INDEX IF NOT EXISTS comments_parent_idx ON comments(parent_comment_id);

CREATE TABLE IF NOT EXISTS approval_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  entity_type varchar(50) NOT NULL,
  entity_id uuid NOT NULL,
  requested_by uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  assigned_to jsonb NOT NULL,
  status varchar(30) NOT NULL DEFAULT 'pending',
  comments text,
  requested_at timestamp NOT NULL DEFAULT now(),
  decided_at timestamp,
  sla_deadline timestamp
);

CREATE INDEX IF NOT EXISTS approval_requests_entity_idx ON approval_requests(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS approval_requests_status_idx ON approval_requests(status);
CREATE INDEX IF NOT EXISTS approval_requests_requested_by_idx ON approval_requests(requested_by);

-- ============================================================================
-- EPIC 5: Multi-Brand Workspaces
-- ============================================================================

CREATE TABLE IF NOT EXISTS brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text NOT NULL,
  logo_url text,
  primary_color text DEFAULT '#6366f1',
  brand_kit_id uuid REFERENCES brand_kits(id) ON DELETE SET NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now(),
  UNIQUE(workspace_id, slug)
);

CREATE INDEX IF NOT EXISTS brands_workspace_idx ON brands(workspace_id);

-- Add brand_id to content tables for multi-brand filtering
ALTER TABLE posts ADD COLUMN IF NOT EXISTS brand_id uuid REFERENCES brands(id) ON DELETE SET NULL;
ALTER TABLE campaigns ADD COLUMN IF NOT EXISTS brand_id uuid REFERENCES brands(id) ON DELETE SET NULL;
ALTER TABLE contacts ADD COLUMN IF NOT EXISTS brand_id uuid REFERENCES brands(id) ON DELETE SET NULL;
ALTER TABLE email_campaigns ADD COLUMN IF NOT EXISTS brand_id uuid REFERENCES brands(id) ON DELETE SET NULL;
ALTER TABLE forms ADD COLUMN IF NOT EXISTS brand_id uuid REFERENCES brands(id) ON DELETE SET NULL;
ALTER TABLE landing_pages ADD COLUMN IF NOT EXISTS brand_id uuid REFERENCES brands(id) ON DELETE SET NULL;
ALTER TABLE links ADD COLUMN IF NOT EXISTS brand_id uuid REFERENCES brands(id) ON DELETE SET NULL;

-- ============================================================================
-- EPIC 6: Publish Reliability
-- ============================================================================

CREATE TABLE IF NOT EXISTS failed_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  job_type varchar(50) NOT NULL,
  entity_type varchar(50) NOT NULL,
  entity_id uuid NOT NULL,
  error_message text NOT NULL,
  error_stack text,
  attempts integer NOT NULL DEFAULT 0,
  last_attempt_at timestamp,
  status varchar(30) NOT NULL DEFAULT 'pending_retry',
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS failed_jobs_workspace_idx ON failed_jobs(workspace_id);
CREATE INDEX IF NOT EXISTS failed_jobs_status_idx ON failed_jobs(status);
CREATE INDEX IF NOT EXISTS failed_jobs_entity_idx ON failed_jobs(entity_type, entity_id);

-- Add publish reliability fields to posts
ALTER TABLE posts ADD COLUMN IF NOT EXISTS scheduled_snapshot jsonb;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS publish_attempts integer DEFAULT 0;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS last_error text;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS last_attempt_at timestamp;

-- ============================================================================
-- EPIC 7: Public API & Webhooks
-- ============================================================================

CREATE TABLE IF NOT EXISTS api_keys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  key_hash text NOT NULL UNIQUE,
  permissions jsonb NOT NULL,
  rate_limit integer NOT NULL DEFAULT 1000,
  last_used_at timestamp,
  created_at timestamp NOT NULL DEFAULT now(),
  expires_at timestamp
);

CREATE INDEX IF NOT EXISTS api_keys_workspace_idx ON api_keys(workspace_id);
CREATE INDEX IF NOT EXISTS api_keys_key_hash_idx ON api_keys(key_hash);

CREATE TABLE IF NOT EXISTS webhook_endpoints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  url text NOT NULL,
  secret text NOT NULL,
  events jsonb NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS webhook_endpoints_workspace_idx ON webhook_endpoints(workspace_id);

CREATE TABLE IF NOT EXISTS webhook_deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  webhook_endpoint_id uuid NOT NULL REFERENCES webhook_endpoints(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  payload jsonb NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'pending',
  response_code integer,
  response_body text,
  attempts integer NOT NULL DEFAULT 0,
  delivered_at timestamp,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS webhook_deliveries_endpoint_idx ON webhook_deliveries(webhook_endpoint_id);
CREATE INDEX IF NOT EXISTS webhook_deliveries_status_idx ON webhook_deliveries(status);
