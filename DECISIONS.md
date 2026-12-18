# Technical Decisions

## Architecture

### Why tRPC over REST?
- Full type safety end-to-end eliminates a whole class of bugs
- Better DX for complex mutations with nested data
- Automatic request deduplication and caching with TanStack Query
- Easier to maintain as the codebase grows

### Why Better Auth over Clerk?
- Self-hosted gives us full control over auth flow
- Lower cost at scale (Clerk charges per MAU)
- Can customize every aspect of the auth experience
- Direct database access for user data

### Why Drizzle over Prisma?
- Better runtime performance (no heavy ORM overhead)
- Lighter bundle size
- SQL-like syntax feels natural for developers who know SQL
- Better TypeScript inference
- Easier to write complex queries

## Infrastructure

### Why BullMQ + Redis?
- Reliable job processing with automatic retries
- Support for delayed jobs (critical for scheduling)
- Priority queues for important tasks
- Dead letter queue for failed jobs
- Battle-tested in production environments

### Why Resend over AWS SES?
- Much better developer experience
- Built-in email tracking (opens, clicks, bounces)
- Easy webhook handling
- Better deliverability out of the box
- Transparent pricing

### Why Cloudflare R2 over S3?
- Zero egress fees (major cost saver for asset-heavy apps)
- S3-compatible API means no vendor lock-in
- Global CDN included
- Simpler pricing model

## AI Layer

### Why provider-agnostic AI layer?
- Avoid vendor lock-in
- Can fallback to alternative providers if one goes down
- Easy to test different models for cost/performance
- Can offer customers choice of provider in future

### Why store AI generations?
- Audit trail for compliance
- Can show users their generation history
- Track costs per workspace
- Enable "regenerate" feature without re-prompting

## Design System

### Why dark mode first?
- Premium aesthetic matches Linear/Vercel/Raycast
- Easier on eyes for power users spending hours in the app
- Colors pop more on dark backgrounds
- Industry standard for productivity tools

### Why shadcn/ui + Radix?
- Not opinionated about styling (unlike MUI, Chakra)
- Accessible by default (Radix primitives)
- Easy to customize to match our design system
- Copy-paste components means no black box
- Active community and regular updates

### Why Framer Motion?
- Declarative animation API
- Great performance (uses transforms/opacity)
- Layout animations for smooth transitions
- Gesture support for drag-and-drop
- Works well with React Server Components

## Data Model

### Why workspace-scoped everything?
- True multi-tenancy from day one
- Easier to add team features later
- Clean data isolation
- Simplifies permission checks

### Why separate post_targets table?
- One post can go to multiple channels
- Each channel may need different content/formatting
- Track status per channel independently
- Handle partial failures gracefully

## Security

### Why encrypt OAuth tokens?
- Tokens provide full account access
- Database breach protection
- Compliance requirement for many enterprises
- Simple AES-256 encryption at rest

### Why rate limiting?
- Prevent abuse of AI endpoints (cost control)
- Protect social media APIs from hitting limits
- Fair usage across workspaces
- Redis-based for distributed deployments
