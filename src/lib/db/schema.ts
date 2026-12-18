import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  uuid,
  decimal,
  varchar,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Users
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false),
  name: text("name"),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Workspaces
export const workspaces = pgTable("workspaces", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  websiteUrl: text("website_url"),
  industry: text("industry"),
  goals: text("goals"),
  plan: varchar("plan", { enum: ["free", "pro", "team"] }).default("free").notNull(),
  aiCredits: integer("ai_credits").default(100).notNull(),
  maxContacts: integer("max_contacts").default(500).notNull(),
  maxScheduledPosts: integer("max_scheduled_posts").default(20).notNull(),
  maxSeats: integer("max_seats").default(1).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Memberships
export const memberships = pgTable("memberships", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  role: varchar("role", { enum: ["owner", "admin", "editor", "viewer"] }).default("viewer").notNull(),
  joinedAt: timestamp("joined_at").defaultNow().notNull(),
});

// Invites
export const invites = pgTable("invites", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  email: text("email").notNull(),
  role: varchar("role", { enum: ["owner", "admin", "editor", "viewer"] }).default("viewer").notNull(),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Brand Kits
export const brandKits = pgTable("brand_kits", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }).unique(),
  logo: text("logo"),
  primaryColor: text("primary_color").default("#6366f1"),
  secondaryColor: text("secondary_color"),
  fonts: jsonb("fonts").$type<string[]>().default(["Inter"]),
  toneOfVoice: text("tone_of_voice"),
  targetAudience: text("target_audience"),
  bannedWords: jsonb("banned_words").$type<string[]>().default([]),
  examplePosts: jsonb("example_posts").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Campaigns
export const campaigns = pgTable("campaigns", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  goal: text("goal"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  channels: jsonb("channels").$type<string[]>().default([]),
  budget: decimal("budget", { precision: 10, scale: 2 }),
  status: varchar("status", { enum: ["draft", "active", "paused", "completed"] }).default("draft").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Posts
export const posts = pgTable("posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  content: text("content").notNull(),
  mediaUrls: jsonb("media_urls").$type<string[]>().default([]),
  status: varchar("status", { enum: ["draft", "in_review", "approved", "scheduled", "published", "failed"] }).default("draft").notNull(),
  scheduledFor: timestamp("scheduled_for"),
  publishedAt: timestamp("published_at"),
  platformData: jsonb("platform_data"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Post Targets (per channel)
export const postTargets = pgTable("post_targets", {
  id: uuid("id").primaryKey().defaultRandom(),
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  channel: text("channel").notNull(),
  channelId: text("channel_id"),
  content: text("content"),
  status: varchar("status", { enum: ["pending", "scheduled", "published", "failed"] }).default("pending").notNull(),
  externalId: text("external_id"),
  error: text("error"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Channel Connections
export const channelConnections = pgTable("channel_connections", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  channel: text("channel").notNull(),
  accountId: text("account_id").notNull(),
  accountName: text("account_name"),
  accessToken: text("access_token").notNull(),
  refreshToken: text("refresh_token"),
  expiresAt: timestamp("expires_at"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Scheduled Jobs
export const scheduledJobs = pgTable("scheduled_jobs", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  jobId: text("job_id").notNull(),
  jobType: varchar("job_type", { enum: ["publish", "email", "analytics_sync"] }).notNull(),
  payload: jsonb("payload").notNull(),
  scheduledFor: timestamp("scheduled_for").notNull(),
  status: varchar("status", { enum: ["pending", "processing", "completed", "failed"] }).default("pending").notNull(),
  attempts: integer("attempts").default(0).notNull(),
  error: text("error"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Contacts
export const contacts = pgTable("contacts", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  email: text("email").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  customFields: jsonb("custom_fields"),
  source: text("source"),
  subscribed: boolean("subscribed").default(true).notNull(),
  unsubscribedAt: timestamp("unsubscribed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Contact Tags
export const contactTags = pgTable("contact_tags", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  color: text("color").default("#6366f1"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Contact-Tag Junction
export const contactsToTags = pgTable("contacts_to_tags", {
  contactId: uuid("contact_id").notNull().references(() => contacts.id, { onDelete: "cascade" }),
  tagId: uuid("tag_id").notNull().references(() => contactTags.id, { onDelete: "cascade" }),
});

// Segments
export const segments = pgTable("segments", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  rules: jsonb("rules").notNull(),
  contactCount: integer("contact_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Email Campaigns
export const emailCampaigns = pgTable("email_campaigns", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  segmentId: uuid("segment_id").references(() => segments.id, { onDelete: "set null" }),
  subject: text("subject").notNull(),
  content: jsonb("content").notNull(),
  fromName: text("from_name"),
  fromEmail: text("from_email"),
  status: varchar("status", { enum: ["draft", "scheduled", "sending", "sent", "failed"] }).default("draft").notNull(),
  scheduledFor: timestamp("scheduled_for"),
  sentAt: timestamp("sent_at"),
  recipientCount: integer("recipient_count").default(0),
  openRate: decimal("open_rate", { precision: 5, scale: 2 }),
  clickRate: decimal("click_rate", { precision: 5, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Email Events
export const emailEvents = pgTable("email_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  emailCampaignId: uuid("email_campaign_id").notNull().references(() => emailCampaigns.id, { onDelete: "cascade" }),
  contactId: uuid("contact_id").references(() => contacts.id, { onDelete: "set null" }),
  type: varchar("type", { enum: ["sent", "delivered", "opened", "clicked", "bounced", "complained", "unsubscribed"] }).notNull(),
  metadata: jsonb("metadata"),
  occurredAt: timestamp("occurred_at").defaultNow().notNull(),
});

// Forms
export const forms = pgTable("forms", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  fields: jsonb("fields").notNull(),
  settings: jsonb("settings"),
  isActive: boolean("is_active").default(true).notNull(),
  embedCode: text("embed_code"),
  hostedUrl: text("hosted_url"),
  submissionCount: integer("submission_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Form Submissions
export const formSubmissions = pgTable("form_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  formId: uuid("form_id").notNull().references(() => forms.id, { onDelete: "cascade" }),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  data: jsonb("data").notNull(),
  source: text("source"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Landing Pages
export const landingPages = pgTable("landing_pages", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  template: text("template").notNull(),
  content: jsonb("content").notNull(),
  slug: text("slug").notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  publishedUrl: text("published_url"),
  viewCount: integer("view_count").default(0).notNull(),
  conversionCount: integer("conversion_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Links
export const links = pgTable("links", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  originalUrl: text("original_url").notNull(),
  shortCode: text("short_code").notNull().unique(),
  shortUrl: text("short_url").notNull(),
  utmSource: text("utm_source"),
  utmMedium: text("utm_medium"),
  utmCampaign: text("utm_campaign"),
  utmTerm: text("utm_term"),
  utmContent: text("utm_content"),
  clickCount: integer("click_count").default(0).notNull(),
  qrCode: text("qr_code"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Link Clicks
export const linkClicks = pgTable("link_clicks", {
  id: uuid("id").primaryKey().defaultRandom(),
  linkId: uuid("link_id").notNull().references(() => links.id, { onDelete: "cascade" }),
  ip: text("ip"),
  userAgent: text("user_agent"),
  referrer: text("referrer"),
  country: text("country"),
  city: text("city"),
  clickedAt: timestamp("clicked_at").defaultNow().notNull(),
});

// Assets
export const assets = pgTable("assets", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  url: text("url").notNull(),
  type: varchar("type", { enum: ["image", "video", "document"] }).notNull(),
  size: integer("size").notNull(),
  mimeType: text("mime_type"),
  folder: text("folder"),
  tags: jsonb("tags").$type<string[]>().default([]),
  width: integer("width"),
  height: integer("height"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// AI Generations
export const aiGenerations = pgTable("ai_generations", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  prompt: text("prompt").notNull(),
  response: text("response"),
  model: text("model"),
  tokensUsed: integer("tokens_used"),
  cost: decimal("cost", { precision: 10, scale: 6 }),
  type: varchar("type", { enum: ["generate", "rewrite", "repurpose", "import_brand"] }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Usage Counters
export const usageCounters = pgTable("usage_counters", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  period: varchar("period", { enum: ["daily", "monthly"] }).notNull(),
  periodStart: timestamp("period_start").notNull(),
  aiTokensUsed: integer("ai_tokens_used").default(0).notNull(),
  emailsSent: integer("emails_sent").default(0).notNull(),
  postsScheduled: integer("posts_scheduled").default(0).notNull(),
  formsSubmitted: integer("forms_submitted").default(0).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Subscriptions
export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }).unique(),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  stripePriceId: text("stripe_price_id"),
  status: varchar("status", { enum: ["active", "canceled", "past_due", "trialing"] }).notNull(),
  currentPeriodEnd: timestamp("current_period_end"),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Notifications
export const notifications = pgTable("notifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  type: varchar("type", { enum: ["post_failed", "approval_needed", "campaign_finished", "invite_accepted", "billing_alert"] }).notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  read: boolean("read").default(false).notNull(),
  link: text("link"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Audit Logs
export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  workspaceId: uuid("workspace_id").notNull().references(() => workspaces.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  action: text("action").notNull(),
  entityType: text("entity_type"),
  entityId: uuid("entity_id"),
  changes: jsonb("changes"),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  memberships: many(memberships),
  notifications: many(notifications),
}));

export const workspacesRelations = relations(workspaces, ({ many, one }) => ({
  memberships: many(memberships),
  brandKit: one(brandKits),
  campaigns: many(campaigns),
  posts: many(posts),
  channelConnections: many(channelConnections),
  contacts: many(contacts),
  contactTags: many(contactTags),
  segments: many(segments),
  emailCampaigns: many(emailCampaigns),
  forms: many(forms),
  landingPages: many(landingPages),
  links: many(links),
  assets: many(assets),
  aiGenerations: many(aiGenerations),
  usageCounters: many(usageCounters),
  subscription: one(subscriptions),
  notifications: many(notifications),
  auditLogs: many(auditLogs),
}));

export const membershipsRelations = relations(memberships, ({ one }) => ({
  user: one(users, {
    fields: [memberships.userId],
    references: [users.id],
  }),
  workspace: one(workspaces, {
    fields: [memberships.workspaceId],
    references: [workspaces.id],
  }),
}));

export const brandKitsRelations = relations(brandKits, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [brandKits.workspaceId],
    references: [workspaces.id],
  }),
}));

export const campaignsRelations = relations(campaigns, ({ one, many }) => ({
  workspace: one(workspaces, {
    fields: [campaigns.workspaceId],
    references: [workspaces.id],
  }),
  posts: many(posts),
}));

export const postsRelations = relations(posts, ({ one, many }) => ({
  workspace: one(workspaces, {
    fields: [posts.workspaceId],
    references: [workspaces.id],
  }),
  campaign: one(campaigns, {
    fields: [posts.campaignId],
    references: [campaigns.id],
  }),
  targets: many(postTargets),
}));

export const postTargetsRelations = relations(postTargets, ({ one }) => ({
  post: one(posts, {
    fields: [postTargets.postId],
    references: [posts.id],
  }),
}));

export const contactsRelations = relations(contacts, ({ one, many }) => ({
  workspace: one(workspaces, {
    fields: [contacts.workspaceId],
    references: [workspaces.id],
  }),
  tags: many(contactsToTags),
}));

export const contactTagsRelations = relations(contactTags, ({ one, many }) => ({
  workspace: one(workspaces, {
    fields: [contactTags.workspaceId],
    references: [workspaces.id],
  }),
  contacts: many(contactsToTags),
}));

export const contactsToTagsRelations = relations(contactsToTags, ({ one }) => ({
  contact: one(contacts, {
    fields: [contactsToTags.contactId],
    references: [contacts.id],
  }),
  tag: one(contactTags, {
    fields: [contactsToTags.tagId],
    references: [contactTags.id],
  }),
}));

// ============================================================================
// V2 SCHEMA ADDITIONS
// ============================================================================

// ============================================================================
// EPIC 1: Attribution & Analytics
// ============================================================================

/**
 * Analytics events - normalized event stream for attribution
 * Tracks: page_view, form_submit, email_open, email_click, post_engagement
 */
export const analyticsEvents = pgTable(
  "analytics_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    contactId: uuid("contact_id").references(() => contacts.id, {
      onDelete: "set null",
    }),
    sessionId: text("session_id"),
    eventType: varchar("event_type", {
      enum: [
        "page_view",
        "form_submit",
        "email_open",
        "email_click",
        "post_engagement",
        "link_click",
        "custom",
      ],
    }).notNull(),
    eventData: jsonb("event_data").notNull(),
    campaignId: uuid("campaign_id").references(() => campaigns.id, {
      onDelete: "set null",
    }),
    postId: uuid("post_id").references(() => posts.id, {
      onDelete: "set null",
    }),
    linkId: uuid("link_id").references(() => links.id, {
      onDelete: "set null",
    }),
    occurredAt: timestamp("occurred_at").defaultNow().notNull(),
    ip: text("ip"),
    userAgent: text("user_agent"),
    country: text("country"),
    city: text("city"),
  }
);

/**
 * Contact activities - denormalized timeline view for fast queries
 */
export const contactActivities = pgTable(
  "contact_activities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    contactId: uuid("contact_id")
      .notNull()
      .references(() => contacts.id, { onDelete: "cascade" }),
    eventId: uuid("event_id")
      .notNull()
      .references(() => analyticsEvents.id, { onDelete: "cascade" }),
    activityType: varchar("activity_type", {
      enum: [
        "page_view",
        "form_submit",
        "email_open",
        "email_click",
        "post_engagement",
        "link_click",
      ],
    }).notNull(),
    description: text("description"),
    metadata: jsonb("metadata"),
    occurredAt: timestamp("occurred_at").defaultNow().notNull(),
  }
);

// ============================================================================
// EPIC 2: Agents & Automation
// ============================================================================

/**
 * Agent runs - track every AI agent execution
 */
export const agentRuns = pgTable(
  "agent_runs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    agentType: varchar("agent_type", {
      enum: [
        "insights_to_actions",
        "campaign_planner",
        "content_generator",
        "approval_suggester",
      ],
    }).notNull(),
    inputContext: jsonb("input_context").notNull(),
    outputActions: jsonb("output_actions"),
    status: varchar("status", {
      enum: ["running", "completed", "failed", "approved", "rejected"],
    })
      .default("running")
      .notNull(),
    startedAt: timestamp("started_at").defaultNow().notNull(),
    completedAt: timestamp("completed_at"),
    errorMessage: text("error_message"),
  }
);

/**
 * Agent approvals - human review of agent outputs
 */
export const agentApprovals = pgTable(
  "agent_approvals",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    agentRunId: uuid("agent_run_id")
      .notNull()
      .references(() => agentRuns.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    actionType: varchar("action_type", {
      enum: ["create_post", "schedule_email", "update_campaign"],
    }).notNull(),
    actionData: jsonb("action_data").notNull(),
    status: varchar("status", {
      enum: ["pending", "approved", "rejected"],
    })
      .default("pending")
      .notNull(),
    comments: text("comments"),
    decidedAt: timestamp("decided_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  }
);

// ============================================================================
// EPIC 3: Email A/B Testing
// ============================================================================

/**
 * Email campaign variants - for A/B testing
 */
export const emailCampaignVariants = pgTable(
  "email_campaign_variants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    emailCampaignId: uuid("email_campaign_id")
      .notNull()
      .references(() => emailCampaigns.id, { onDelete: "cascade" }),
    variantIndex: integer("variant_index").notNull(),
    subject: text("subject").notNull(),
    content: jsonb("content").notNull(),
    sentCount: integer("sent_count").default(0),
    openCount: integer("open_count").default(0),
    clickCount: integer("click_count").default(0),
  }
);

// ============================================================================
// EPIC 4: Comments & Approvals
// ============================================================================

/**
 * Comments - threaded discussions on content
 */
// @ts-ignore - Drizzle self-referencing table type inference
export const comments: any = pgTable(
  "comments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    entityType: varchar("entity_type", {
      enum: ["post", "email_campaign", "landing_page", "campaign"],
    }).notNull(),
    entityId: uuid("entity_id").notNull(),
    parentCommentId: uuid("parent_comment_id").references(() => comments.id, {
      onDelete: "cascade",
    }),
    content: text("content").notNull(),
    mentions: jsonb("mentions").$type<string[]>().default([]),
    resolved: boolean("resolved").default(false).notNull(),
    resolvedBy: uuid("resolved_by").references(() => users.id, {
      onDelete: "set null",
    }),
    resolvedAt: timestamp("resolved_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  }
);

/**
 * Approval requests - workflow for content approval
 */
export const approvalRequests = pgTable(
  "approval_requests",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    entityType: varchar("entity_type", {
      enum: ["post", "email_campaign", "landing_page"],
    }).notNull(),
    entityId: uuid("entity_id").notNull(),
    requestedBy: uuid("requested_by")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    assignedTo: jsonb("assigned_to").$type<string[]>().notNull(),
    status: varchar("status", {
      enum: ["pending", "approved", "rejected", "changes_requested"],
    })
      .default("pending")
      .notNull(),
    comments: text("comments"),
    requestedAt: timestamp("requested_at").defaultNow().notNull(),
    decidedAt: timestamp("decided_at"),
    slaDeadline: timestamp("sla_deadline"),
  }
);

// ============================================================================
// EPIC 5: Multi-Brand Workspaces
// ============================================================================

/**
 * Brands - multiple brands per workspace
 */
export const brands = pgTable(
  "brands",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    logoUrl: text("logo_url"),
    primaryColor: text("primary_color").default("#6366f1"),
    brandKitId: uuid("brand_kit_id").references(() => brandKits.id, {
      onDelete: "set null",
    }),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  }
);

// ============================================================================
// EPIC 6: Publish Reliability
// ============================================================================

/**
 * Failed jobs - dead letter queue for failed publishes
 */
export const failedJobs = pgTable(
  "failed_jobs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    jobType: varchar("job_type", {
      enum: ["publish", "email_send", "analytics_sync"],
    }).notNull(),
    entityType: varchar("entity_type", {
      enum: ["post", "email_campaign"],
    }).notNull(),
    entityId: uuid("entity_id").notNull(),
    errorMessage: text("error_message").notNull(),
    errorStack: text("error_stack"),
    attempts: integer("attempts").default(0).notNull(),
    lastAttemptAt: timestamp("last_attempt_at"),
    status: varchar("status", {
      enum: ["pending_retry", "manual_review", "cancelled"],
    })
      .default("pending_retry")
      .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  }
);

// ============================================================================
// EPIC 7: Public API & Webhooks
// ============================================================================

/**
 * API keys - for programmatic access
 */
export const apiKeys = pgTable(
  "api_keys",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    keyHash: text("key_hash").notNull(),
    permissions: jsonb("permissions").notNull(),
    rateLimit: integer("rate_limit").default(1000).notNull(),
    lastUsedAt: timestamp("last_used_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at"),
  }
);

/**
 * Webhook endpoints - for event notifications
 */
export const webhookEndpoints = pgTable(
  "webhook_endpoints",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    url: text("url").notNull(),
    secret: text("secret").notNull(),
    events: jsonb("events").$type<string[]>().notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  }
);

/**
 * Webhook deliveries - track webhook delivery attempts
 */
export const webhookDeliveries = pgTable(
  "webhook_deliveries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    webhookEndpointId: uuid("webhook_endpoint_id")
      .notNull()
      .references(() => webhookEndpoints.id, { onDelete: "cascade" }),
    eventType: text("event_type").notNull(),
    payload: jsonb("payload").notNull(),
    status: varchar("status", {
      enum: ["pending", "delivered", "failed"],
    })
      .default("pending")
      .notNull(),
    responseCode: integer("response_code"),
    responseBody: text("response_body"),
    attempts: integer("attempts").default(0).notNull(),
    deliveredAt: timestamp("delivered_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  }
);

// ============================================================================
// V2 Relations
// ============================================================================

export const analyticsEventsRelations = relations(analyticsEvents, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [analyticsEvents.workspaceId],
    references: [workspaces.id],
  }),
  contact: one(contacts, {
    fields: [analyticsEvents.contactId],
    references: [contacts.id],
  }),
  campaign: one(campaigns, {
    fields: [analyticsEvents.campaignId],
    references: [campaigns.id],
  }),
  post: one(posts, {
    fields: [analyticsEvents.postId],
    references: [posts.id],
  }),
  link: one(links, {
    fields: [analyticsEvents.linkId],
    references: [links.id],
  }),
}));

export const contactActivitiesRelations = relations(contactActivities, ({ one }) => ({
  contact: one(contacts, {
    fields: [contactActivities.contactId],
    references: [contacts.id],
  }),
  event: one(analyticsEvents, {
    fields: [contactActivities.eventId],
    references: [analyticsEvents.id],
  }),
}));

export const agentRunsRelations = relations(agentRuns, ({ one, many }) => ({
  workspace: one(workspaces, {
    fields: [agentRuns.workspaceId],
    references: [workspaces.id],
  }),
  user: one(users, {
    fields: [agentRuns.userId],
    references: [users.id],
  }),
  approvals: many(agentApprovals),
}));

export const agentApprovalsRelations = relations(agentApprovals, ({ one }) => ({
  agentRun: one(agentRuns, {
    fields: [agentApprovals.agentRunId],
    references: [agentRuns.id],
  }),
  user: one(users, {
    fields: [agentApprovals.userId],
    references: [users.id],
  }),
}));

export const emailCampaignVariantsRelations = relations(emailCampaignVariants, ({ one }) => ({
  emailCampaign: one(emailCampaigns, {
    fields: [emailCampaignVariants.emailCampaignId],
    references: [emailCampaigns.id],
  }),
}));

export const commentsRelations = relations(comments as any, ({ one, many }: any) => ({
  workspace: one(workspaces, {
    fields: [(comments as any).workspaceId],
    references: [workspaces.id],
  }),
  user: one(users, {
    fields: [(comments as any).userId],
    references: [users.id],
  }),
  parentComment: one(comments as any, {
    fields: [(comments as any).parentCommentId],
    references: [(comments as any).id],
    relationName: "parentChild",
  }),
  childComments: many(comments as any, {
    relationName: "parentChild",
  }),
  resolvedByUser: one(users, {
    fields: [(comments as any).resolvedBy],
    references: [users.id],
  }),
}));

export const approvalRequestsRelations = relations(approvalRequests, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [approvalRequests.workspaceId],
    references: [workspaces.id],
  }),
  requestedByUser: one(users, {
    fields: [approvalRequests.requestedBy],
    references: [users.id],
  }),
}));

export const brandsRelations = relations(brands, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [brands.workspaceId],
    references: [workspaces.id],
  }),
  brandKit: one(brandKits, {
    fields: [brands.brandKitId],
    references: [brandKits.id],
  }),
}));

export const failedJobsRelations = relations(failedJobs, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [failedJobs.workspaceId],
    references: [workspaces.id],
  }),
}));

export const apiKeysRelations = relations(apiKeys, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [apiKeys.workspaceId],
    references: [workspaces.id],
  }),
}));

export const webhookEndpointsRelations = relations(webhookEndpoints, ({ one, many }) => ({
  workspace: one(workspaces, {
    fields: [webhookEndpoints.workspaceId],
    references: [workspaces.id],
  }),
  deliveries: many(webhookDeliveries),
}));

export const webhookDeliveriesRelations = relations(webhookDeliveries, ({ one }) => ({
  endpoint: one(webhookEndpoints, {
    fields: [webhookDeliveries.webhookEndpointId],
    references: [webhookEndpoints.id],
  }),
}));

