# Shadow Architecture

## File Tree

```
shadow/
├── docker/
│   ├── docker-compose.yml          # Postgres + Redis
│   └── init.sql                    # DB initialization
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── sign-in/
│   │   │   │   └── page.tsx
│   │   │   ├── sign-up/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (app)/
│   │   │   ├── workspace/[workspaceId]/
│   │   │   │   ├── dashboard/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── campaigns/
│   │   │   │   │   ├── [campaignId]/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── content-studio/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── calendar/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── email/
│   │   │   │   │   ├── contacts/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── segments/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── campaigns/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── editor/[emailId]/
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── forms/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── landing-pages/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── links/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── analytics/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── assets/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── brand-kit/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── settings/
│   │   │   │   │   ├── general/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── team/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── billing/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── integrations/
│   │   │   │   │       └── page.tsx
│   │   │   │   └── page.tsx        # Redirect to dashboard
│   │   │   ├── onboarding/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── api/
│   │   │   ├── auth/[...all]/
│   │   │   │   └── route.ts
│   │   │   ├── ai/
│   │   │   │   ├── generate/
│   │   │   │   │   └── route.ts
│   │   │   │   └── rewrite/
│   │   │   │       └── route.ts
│   │   │   ├── webhooks/
│   │   │   │   ├── stripe/
│   │   │   │   │   └── route.ts
│   │   │   │   ├── resend/
│   │   │   │   │   └── route.ts
│   │   │   │   └── social/
│   │   │   │       └── route.ts
│   │   │   ├── trpc/
│   │   │   │   └── [trpc]/
│   │   │   │       └── route.ts
│   │   │   └── upload/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                  # Landing page
│   ├── components/
│   │   ├── ui/                       # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── command.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── card.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── select.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── switch.tsx
│   │   │   ├── slider.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── tooltip.tsx
│   │   │   ├── popover.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   ├── calendar.tsx
│   │   │   └── ...
│   │   ├── app-shell/
│   │   │   ├── sidebar.tsx
│   │   │   ├── top-bar.tsx
│   │   │   ├── workspace-switcher.tsx
│   │   │   └── cmdk.tsx
│   │   ├── features/
│   │   │   ├── brand-kit/
│   │   │   │   ├── brand-form.tsx
│   │   │   │   └── website-importer.tsx
│   │   │   ├── content-studio/
│   │   │   │   ├── generator.tsx
│   │   │   │   ├── variations-panel.tsx
│   │   │   │   ├── tone-slider.tsx
│   │   │   │   └── chat-refinement.tsx
│   │   │   ├── campaigns/
│   │   │   │   ├── campaign-list.tsx
│   │   │   │   ├── campaign-form.tsx
│   │   │   │   └── campaign-overview.tsx
│   │   │   ├── calendar/
│   │   │   │   ├── calendar-view.tsx
│   │   │   │   ├── post-composer.tsx
│   │   │   │   └── channel-preview.tsx
│   │   │   ├── email/
│   │   │   │   ├── contact-list.tsx
│   │   │   │   ├── segment-builder.tsx
│   │   │   │   ├── email-editor.tsx
│   │   │   │   └── block-types/
│   │   │   │       ├── heading.tsx
│   │   │   │       ├── text.tsx
│   │   │   │       ├── image.tsx
│   │   │   │       ├── button.tsx
│   │   │   │       └── divider.tsx
│   │   │   ├── forms/
│   │   │   │   ├── form-builder.tsx
│   │   │   │   └── embed-code.tsx
│   │   │   ├── landing-pages/
│   │   │   │   ├── template-selector.tsx
│   │   │   │   └── page-editor.tsx
│   │   │   ├── links/
│   │   │   │   ├── link-builder.tsx
│   │   │   │   └── qr-generator.tsx
│   │   │   ├── analytics/
│   │   │   │   ├── overview-charts.tsx
│   │   │   │   ├── ai-insights.tsx
│   │   │   │   └── date-range-picker.tsx
│   │   │   ├── assets/
│   │   │   │   ├── asset-grid.tsx
│   │   │   │   └── upload-zone.tsx
│   │   │   └── settings/
│   │   │       ├── team-invite.tsx
│   │   │       ├── usage-meter.tsx
│   │   │       └── audit-log.tsx
│   │   └── shared/
│   │       ├── empty-state.tsx
│   │       ├── loading-skeleton.tsx
│   │       └── error-boundary.tsx
│   ├── lib/
│   │   ├── db/
│   │   │   ├── index.ts              # Drizzle setup
│   │   │   ├── schema.ts             # All tables
│   │   │   └── queries/              # Typed queries per feature
│   │   │       ├── workspaces.ts
│   │   │       ├── campaigns.ts
│   │   │       ├── posts.ts
│   │   │       ├── contacts.ts
│   │   │       └── ...
│   │   ├── auth/
│   │   │   ├── config.ts             # Better Auth config
│   │   │   └── middleware.ts
│   │   ├── ai/
│   │   │   ├── provider.ts           # Provider abstraction
│   │   │   ├── prompts.ts            # Prompt templates
│   │   │   └── streaming.ts
│   │   ├── queue/
│   │   │   ├── bullmq.ts             # Queue setup
│   │   │   └── workers/
│   │   │       ├── publish-worker.ts
│   │   │       ├── email-worker.ts
│   │   │       ├── analytics-worker.ts
│   │   │       └── ai-batch-worker.ts
│   │   ├── storage/
│   │   │   └── s3.ts                 # R2/S3 client
│   │   ├── email/
│   │   │   └── resend.ts             # Resend client
│   │   ├── payments/
│   │   │   └── stripe.ts             # Stripe client
│   │   ├── channels/
│   │   │   ├── adapter.ts            # Channel adapter interface
│   │   │   ├── twitter.ts
│   │   │   ├── linkedin.ts
│   │   │   └── meta.ts
│   │   ├── utils/
│   │   │   ├── cn.ts
│   │   │   ├── rate-limit.ts
│   │   │   └── encryption.ts
│   │   └── constants.ts
│   ├── hooks/
│   │   ├── use-workspace.ts
│   │   ├── use-brand-kit.ts
│   │   ├── use-ai-generate.ts
│   │   └── use-toast.ts
│   ├── stores/
│   │   ├── workspace-store.ts
│   │   └── cmdk-store.ts
│   ├── types/
│   │   ├── index.ts
│   │   └── api.ts
│   └── instrumentation.ts            # Sentry setup
├── drizzle/
│   ├── meta/
│   └── migrations/
├── scripts/
│   ├── seed.ts                       # Demo data
│   └── migrate.ts
├── .env.example
├── DECISIONS.md
├── docker-compose.yml
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Database Schema

See `src/lib/db/schema.ts` for full Drizzle schema.

Key tables:
- users, workspaces, memberships, invites
- brand_kits
- campaigns, posts, post_targets
- channel_connections
- scheduled_jobs
- contacts, contact_tags, segments
- email_campaigns, email_events
- forms, form_submissions
- landing_pages
- links, link_clicks
- assets
- ai_generations
- usage_counters
- subscriptions
- notifications
- audit_logs

## API Routes

### Auth
- POST `/api/auth/sign-in`
- POST `/api/auth/sign-up`
- POST `/api/auth/magic-link`
- GET `/api/auth/callback/:provider`

### AI
- POST `/api/ai/generate` - Generate content with streaming
- POST `/api/ai/rewrite` - Rewrite existing content
- POST `/api/ai/import-brand` - Import brand from URL

### Webhooks
- POST `/api/webhooks/stripe` - Subscription events
- POST `/api/webhooks/resend` - Email events (open, click, bounce)
- POST `/api/webhooks/social` - Social platform callbacks

### Upload
- POST `/api/upload` - Signed upload URL for assets

### tRPC Router
All app logic goes through typed tRPC:
- workspaces.router
- campaigns.router
- posts.router
- contacts.router
- email.router
- analytics.router
- brandKit.router
- settings.router

## Page Map

### Public
- `/` - Landing page
- `/sign-in` - Sign in
- `/sign-up` - Sign up

### App (requires auth)
- `/onboarding` - First-time setup
- `/workspace/:id/dashboard` - Main dashboard
- `/workspace/:id/campaigns` - Campaign list
- `/workspace/:id/campaigns/:id` - Campaign detail
- `/workspace/:id/content-studio` - AI content generation
- `/workspace/:id/calendar` - Content calendar
- `/workspace/:id/email/contacts` - Contact management
- `/workspace/:id/email/segments` - Audience segments
- `/workspace/:id/email/campaigns` - Email campaigns
- `/workspace/:id/email/editor/:id` - Email editor
- `/workspace/:id/forms` - Form builder
- `/workspace/:id/landing-pages` - Landing pages
- `/workspace/:id/links` - Link management
- `/workspace/:id/analytics` - Analytics dashboard
- `/workspace/:id/assets` - Asset library
- `/workspace/:id/brand-kit` - Brand settings
- `/workspace/:id/settings/general` - Workspace settings
- `/workspace/:id/settings/team` - Team management
- `/workspace/:id/settings/billing` - Billing
- `/workspace/:id/settings/integrations` - Channel connections

## Key Decisions

1. **tRPC over REST**: Full type safety end-to-end, better DX for complex mutations
2. **Better Auth over Clerk**: Self-hosted, more control, lower cost at scale
3. **Drizzle over Prisma**: Better performance, lighter bundle, SQL-like syntax
4. **BullMQ + Redis**: Reliable job processing with retries, delays, priorities
5. **Resend over SES**: Better DX, built-in tracking, easier webhook handling
6. **Cloudflare R2 over S3**: Lower egress costs, S3-compatible API
7. **Provider-agnostic AI layer**: Easy to swap providers, fallback support
8. **Channel adapter pattern**: Clean abstraction for adding new social platforms
9. **Feature-based folder structure**: Easier to maintain as codebase grows
10. **Dark mode first**: Matches premium aesthetic, easier on eyes for power users

