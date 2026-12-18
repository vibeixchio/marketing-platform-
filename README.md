# Shadow

AI marketing platform for startups, solo founders, and small teams.

## Quick Start

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- pnpm (optional, npm works too)

### Local Development

1. **Clone and install**
```bash
cd shadow
npm install
```

2. **Set up environment**
```bash
cp .env.example .env
# Edit .env with your API keys
```

3. **Start infrastructure**
```bash
docker compose up -d
```

4. **Run migrations**
```bash
npm run db:migrate
```

5. **Seed demo data**
```bash
npm run db:seed
```

6. **Start dev server**
```bash
npm run dev
```

Visit http://localhost:3000

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architecture documentation.

### Tech Stack
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Next.js API routes, tRPC, Drizzle ORM
- **Database**: PostgreSQL
- **Queue**: Redis + BullMQ
- **Auth**: Better Auth
- **AI**: OpenAI/Anthropic (provider-agnostic)
- **Email**: Resend
- **Storage**: Cloudflare R2 (S3-compatible)
- **Payments**: Stripe

### Key Features
- ✅ Auth & workspaces with roles
- ✅ Brand Kit with AI import
- ✅ AI Content Studio with streaming
- ✅ Campaign management
- ✅ Content calendar
- ✅ Email marketing
- ✅ Lead capture forms
- ✅ Link tracking with UTM builder
- ✅ Analytics dashboard
- ✅ Asset library
- ✅ Command palette (Cmd+K)

## Deployment

### Vercel + Neon + Upstash

1. **Database**: Create PostgreSQL on [Neon](https://neon.tech)
2. **Redis**: Create Redis on [Upstash](https://upstash.com)
3. **Storage**: Create R2 bucket on [Cloudflare](https://cloudflare.com)
4. **Deploy**: Push to GitHub and deploy on [Vercel](https://vercel.com)

### Environment Variables for Production

```env
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
OPENAI_API_KEY=sk-...
RESEND_API_KEY=re_...
S3_ENDPOINT=https://...
STRIPE_SECRET_KEY=sk_live_...
BETTER_AUTH_SECRET=<generate-with-openssl-rand-hex-32>
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

## Development

### Project Structure
```
src/
├── app/              # Next.js App Router
├── components/       # React components
│   ├── ui/          # shadcn/ui base components
│   ├── app-shell/   # Sidebar, top bar, cmdk
│   ├── features/    # Feature-specific components
│   └── shared/      # Reusable utilities
├── lib/             # Core libraries
│   ├── db/          # Database schema & queries
│   ├── auth/        # Auth configuration
│   ├── ai/          # AI provider layer
│   ├── queue/       # Job queue setup
│   └── utils/       # Utilities
├── hooks/           # Custom React hooks
├── stores/          # Zustand stores
└── types/           # TypeScript types
```

### Available Scripts
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed demo data
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests: `npm test`
4. Submit a PR

## License

MIT
# marketing-platform-
