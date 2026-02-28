# ☁️ CloudLaunch

**Deploy and manage AI agents in the cloud — in minutes, not hours.**

CloudLaunch is an open-source platform for hosting, monitoring, and scaling AI agents across multiple cloud providers.

![Dashboard Screenshot](docs/screenshots/dashboard.png)

---

## ✨ Features

- 🤖 **One-click agent deployment** — Deploy OpenClaw agents to Hetzner, DigitalOcean, or Vultr
- 📊 **Real-time monitoring** — CPU, memory, bandwidth dashboards with live updates
- 🔄 **Zero-downtime deploys** — Rolling deployments with automatic rollback
- 🔐 **OAuth login** — Google & GitHub authentication
- 💳 **Stripe billing** — Free, Starter, Pro, and Business plans
- 🎫 **Support tickets** — Built-in help desk
- 🤝 **Teams** — Collaborate with role-based access
- 📡 **API keys** — Programmatic access to your agents
- 💰 **Affiliate program** — Earn by referring users
- 📝 **Blog** — Built-in CMS for announcements
- 🖥️ **Web terminal** — SSH into servers from your browser

---

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 20
- PostgreSQL 16+
- Redis 7+

### Local Development

```bash
# Clone
git clone https://github.com/your-org/cloudlaunch.git
cd cloudlaunch

# Install
npm install

# Environment
cp .env.example .env
# Edit .env with your values

# Database
npx prisma migrate dev
npm run db:seed

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Docker

```bash
cp .env.example .env
docker compose up -d
```

App: `localhost:3000` | PgAdmin: `localhost:5050`

---

## 🔧 Environment Variables

| Variable | Description | Required |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `NEXTAUTH_URL` | App URL for auth callbacks | ✅ |
| `NEXTAUTH_SECRET` | Auth encryption secret | ✅ |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | ✅ |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret | ✅ |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID | ✅ |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth secret | ✅ |
| `RESEND_API_KEY` | Resend email API key | ✅ |
| `STRIPE_SECRET_KEY` | Stripe secret key | ✅ |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | ✅ |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret | ✅ |
| `STRIPE_PRICE_STARTER` | Stripe price ID for Starter | ✅ |
| `STRIPE_PRICE_PRO` | Stripe price ID for Pro | ✅ |
| `STRIPE_PRICE_BUSINESS` | Stripe price ID for Business | ✅ |
| `REDIS_URL` | Redis connection string | ✅ |
| `HETZNER_API_KEY` | Hetzner Cloud API token | ⚡ |
| `DO_API_KEY` | DigitalOcean API token | ⚡ |
| `VULTR_API_KEY` | Vultr API key | ⚡ |
| `PUSHER_APP_ID` | Pusher app ID | ⚡ |
| `PUSHER_KEY` | Pusher key | ⚡ |
| `PUSHER_SECRET` | Pusher secret | ⚡ |
| `NEXT_PUBLIC_APP_URL` | Public-facing app URL | ✅ |

✅ = Required &nbsp; ⚡ = Required for that feature

---

## 🏗️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict)
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** NextAuth.js v5
- **Styling:** Tailwind CSS + shadcn/ui
- **Payments:** Stripe
- **Queue:** BullMQ + Redis
- **Email:** Resend
- **State:** Zustand + React Query

---

## 📦 Deployment

### Production (Docker)

```bash
docker build -t cloudlaunch .
docker run -p 3000:3000 --env-file .env cloudlaunch
```

### CI/CD

Push to `main` triggers automatic build and deployment via GitHub Actions. See `.github/workflows/deploy.yml`.

---

## 🧪 Testing

```bash
npm run test          # Run tests
npm run test:watch    # Watch mode
npm run typecheck     # Type checking
npm run lint          # ESLint
```

---

## 📄 License

MIT
