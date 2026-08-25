<div align="center">

<img src="https://img.shields.io/badge/TalentPath-AI%20Powered%20Recruiting-6366f1?style=for-the-badge&logo=target&logoColor=white" alt="TalentPath" height="60"/>

# 🚀 TalentPath

**The AI-Native Talent Intelligence Platform**

> End-to-end recruitment automation for modern hiring teams — from sourcing to hiring, powered by LLMs.

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://prisma.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16%20%2B%20pgvector-336791?style=flat-square&logo=postgresql&logoColor=white)](https://postgresql.org)
[![Redis](https://img.shields.io/badge/Redis-7-DC382D?style=flat-square&logo=redis&logoColor=white)](https://redis.io)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Live Demo](#) · [Product Proposal](./TalentPath_Product_Proposal.pdf) · [Report Bug](https://github.com/mayankgarg00/TALENTPATH/issues) · [Request Feature](https://github.com/mayankgarg00/TALENTPATH/issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Database Schema](#-database-schema)
- [Project Structure](#-project-structure)
- [Getting Started (Local)](#-getting-started-local)
- [Environment Variables](#-environment-variables)
- [AI Provider Configuration](#-ai-provider-configuration)
- [Storage Configuration](#-storage-configuration)
- [Email Configuration](#-email-configuration)
- [Deploy on Vercel](#-deploy-on-vercel)
- [Docker Setup](#-docker-setup)
- [API Routes](#-api-routes)
- [Roles & Permissions](#-roles--permissions)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**TalentPath** is a full-stack, AI-powered recruiting platform built with Next.js 16 and TypeScript. It unifies every step of the talent acquisition lifecycle — job posting, candidate sourcing, AI resume parsing, skills assessments, interview scheduling, cohort-based training, and outreach campaigns — into a single, beautiful platform.

Whether you're a startup scaling quickly or an enterprise managing thousands of candidates, TalentPath's pluggable AI backend (OpenAI, Anthropic, Ollama, or a mock provider for testing) and flexible storage (S3 or local) mean it adapts to your stack.

---

## ✨ Key Features

### 🏢 For Companies / Recruiters
| Feature | Description |
|---|---|
| **Job Management** | Create/publish jobs with skills, salary bands, seniority levels, and interview processes |
| **AI Candidate Search** | Semantic vector search powered by pgvector to find best-fit candidates |
| **Resume Parsing** | Upload PDF/DOCX resumes; AI extracts skills, experience, and education automatically |
| **AI Match Scoring** | LLM evaluates candidate-job fit and returns a 0–100 score with reasoning |
| **Assessments** | Create multiple-choice, coding, behavioral, and case-study assessments |
| **Interview Scheduling** | Schedule phone, technical, behavioral, and panel interviews with scorecards |
| **Outreach Campaigns** | Email / LinkedIn / DM campaigns with AI-generated personalised messages |
| **Cohort Training** | Group candidates into training cohorts with learning modules and progress tracking |
| **Analytics & Insights** | Hiring funnel, pipeline velocity, and recruiter performance dashboards |
| **AI Copilot** | Chat interface connected to your organization's hiring data |

### 🙋 For Candidates
| Feature | Description |
|---|---|
| **Candidate Dashboard** | View all active applications and their pipeline stages |
| **Assessments** | Take assigned assessments with a timer and instant feedback |
| **Learning Paths** | Access curated learning content tailored to skill gaps |
| **Interview Schedule** | See upcoming interviews with meeting links and details |
| **Opportunities Feed** | Browse open positions from the company |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, React Server Components) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) |
| **ORM** | [Prisma 5.22](https://prisma.io) |
| **Database** | [PostgreSQL 16](https://postgresql.org) with [pgvector](https://github.com/pgvector/pgvector) extension |
| **Cache / Queue** | [Redis 7](https://redis.io) |
| **Auth** | [NextAuth.js v4](https://next-auth.js.org) with Prisma Adapter |
| **AI (LLM)** | OpenAI GPT-4o / Anthropic Claude / Ollama / Mock |
| **Embeddings** | OpenAI `text-embedding-3-small` / Ollama / Mock |
| **File Storage** | AWS S3 / Local filesystem |
| **Email** | Resend / SMTP / Console (dev) |
| **Charts** | [Recharts 3](https://recharts.org) |
| **Forms** | [React Hook Form](https://react-hook-form.com) + [Zod 4](https://zod.dev) |
| **Containerisation** | Docker + Docker Compose |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser / Client                      │
│          Next.js App Router  ·  React 19  ·  TanStack Query  │
└────────────────────────────┬────────────────────────────────┘
                             │ HTTP / RSC
┌────────────────────────────▼────────────────────────────────┐
│                      Next.js Server                          │
│  ┌──────────────┐  ┌────────────────┐  ┌─────────────────┐  │
│  │  App Routes  │  │  API Routes    │  │  NextAuth.js    │  │
│  │  (RSC/SSR)   │  │  /api/auth/**  │  │  Session Mgmt   │  │
│  └──────────────┘  └────────────────┘  └─────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │                   Service Layer                       │    │
│  │  AI Provider  ·  Storage Provider  ·  Email Provider │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌──────────────────┐        ┌──────────────────────────┐   │
│  │   Prisma ORM     │        │      Redis Cache          │   │
│  └────────┬─────────┘        └──────────────────────────┘   │
└───────────┼──────────────────────────────────────────────────┘
            │
┌───────────▼──────────────────────────────────────────────────┐
│            PostgreSQL 16 + pgvector extension                 │
│         (Candidates · Jobs · Assessments · Embeddings)        │
└──────────────────────────────────────────────────────────────┘
```

---

## 🗄 Database Schema

TalentPath has a rich, production-grade schema with **20+ models**:

```
Core                  Recruitment            Engagement
────────────────────  ─────────────────────  ─────────────────────
User                  Job                    AssessmentAttempt
Organization          JobSkill               AssessmentAnswer
OrganizationMember    JobAssessment          Interview
                      Application            InterviewFeedback
Candidate             Candidate              OutreachCampaign
CandidateSkill        CandidateEmbedding     OutreachMessage
CandidateExperience   Resume                 Cohort
CandidateEducation                           CohortMember
                                             LearningItem
                                             CandidateLearningProgress
                                             Project / ProjectSubmission
                                             HiringDecision
                                             Notification
                                             AuditLog
                                             AIConversation
```

Key design choices:
- **Vector search** via `CandidateEmbedding` (compatible with pgvector)
- **Multi-tenant** — every entity is scoped to an `Organization`
- **Full audit trail** — `AuditLog` on every mutation
- **Soft deletes** — `deletedAt` on `Candidate`
- **Enum-driven** state machines for applications, interviews, and outreach

---

## 📁 Project Structure

```
talentpath/
├── prisma/
│   ├── schema.prisma          # Full database schema (20+ models)
│   └── seed.ts                # Database seeder with demo data
│
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/            # Login / Register pages
│   │   ├── api/auth/          # NextAuth.js handlers
│   │   ├── candidate/         # Candidate-facing portal
│   │   │   ├── dashboard/
│   │   │   ├── assessments/
│   │   │   ├── learning/
│   │   │   ├── opportunities/
│   │   │   ├── schedule/
│   │   │   └── copilot/
│   │   └── company/           # Company/recruiter portal
│   │       ├── dashboard/
│   │       ├── jobs/
│   │       ├── candidates/
│   │       ├── assessments/
│   │       ├── interviews/
│   │       ├── outreach/
│   │       ├── cohorts/
│   │       ├── search/        # AI-powered candidate search
│   │       └── insights/      # Analytics dashboard
│   │
│   ├── components/
│   │   ├── ui/                # Reusable UI primitives (Badge, Card, …)
│   │   ├── layout/            # Sidebars, navbars, shells
│   │   ├── copilot/           # AI chat components
│   │   └── providers.tsx      # React Query + session providers
│   │
│   └── lib/
│       ├── ai/
│       │   └── provider.ts    # Pluggable AI provider (OpenAI/Anthropic/Mock)
│       ├── auth/              # NextAuth config & helpers
│       ├── db/                # Prisma client singleton
│       ├── documents/         # PDF & DOCX parsing (mammoth, pdf-parse)
│       └── storage/
│           └── provider.ts    # Pluggable storage (S3 / local)
│
├── docker-compose.yml         # PostgreSQL 16 + pgvector + Redis
├── .env.example               # All required environment variables
└── next.config.ts
```

---

## 🚀 Getting Started (Local)

### Prerequisites

| Tool | Minimum Version |
|---|---|
| Node.js | 18.x |
| npm | 9.x |
| Docker & Docker Compose | latest |
| Git | any |

### 1. Clone the repository

```bash
git clone https://github.com/mayankgarg00/TALENTPATH.git
cd TALENTPATH
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env with your values — see Environment Variables section below
```

### 4. Start infrastructure (PostgreSQL + Redis)

```bash
docker-compose up -d
```

> This starts:
> - **PostgreSQL 16 + pgvector** on port `5434`
> - **Redis 7** on port `6380`

### 5. Push the database schema

```bash
npm run db:push
```

### 6. Seed with demo data

```bash
npm run db:seed
```

### 7. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. 🎉

---

## 🔑 Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

### Database

```env
DATABASE_URL="postgresql://talentpath:talentpath@localhost:5434/talentpath?schema=public"
DIRECT_DATABASE_URL="postgresql://talentpath:talentpath@localhost:5434/talentpath?schema=public"
```

> **Vercel / PlanetScale / Neon users:** Set `DATABASE_URL` to your connection-pooled URL and `DIRECT_DATABASE_URL` to the direct URL (required by Prisma Migrate).

### Redis

```env
REDIS_URL="redis://localhost:6380"
```

> Use [Upstash Redis](https://upstash.com) for serverless deployments.

### Authentication (Required)

```env
NEXTAUTH_SECRET="your-super-secret-random-string"   # generate: openssl rand -base64 32
NEXTAUTH_URL="https://your-domain.com"               # or http://localhost:3000 for local
```

### Application

```env
NEXT_PUBLIC_APP_URL="https://your-domain.com"
NEXT_PUBLIC_APP_NAME="TalentPath"
DEMO_MODE="false"   # set true to bypass auth for demos
```

---

## 🤖 AI Provider Configuration

TalentPath supports four AI backends — switch via `AI_PROVIDER` env var:

### Mock (default — no API key needed)
```env
AI_PROVIDER="mock"
EMBEDDING_PROVIDER="mock"
```

### OpenAI
```env
AI_PROVIDER="openai"
OPENAI_API_KEY="sk-..."
OPENAI_MODEL="gpt-4o"

EMBEDDING_PROVIDER="openai"
EMBEDDING_MODEL="text-embedding-3-small"
```

### Anthropic (Claude)
```env
AI_PROVIDER="anthropic"
ANTHROPIC_API_KEY="sk-ant-..."
ANTHROPIC_MODEL="claude-sonnet-4-20250514"
```

### Ollama (self-hosted)
```env
AI_PROVIDER="ollama"
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="llama3"

EMBEDDING_PROVIDER="ollama"
```

---

## 📦 Storage Configuration

### Local (default)
```env
STORAGE_PROVIDER="local"
STORAGE_LOCAL_PATH="./uploads"
```

### AWS S3 (or S3-compatible — Cloudflare R2, MinIO)
```env
STORAGE_PROVIDER="s3"
S3_ENDPOINT="https://s3.amazonaws.com"     # or Cloudflare R2 endpoint
S3_ACCESS_KEY="AKIA..."
S3_SECRET_KEY="..."
S3_BUCKET="talentpath-uploads"
S3_REGION="us-east-1"
```

---

## 📧 Email Configuration

### Console (default — prints to terminal)
```env
EMAIL_PROVIDER="console"
EMAIL_FROM="noreply@talentpath.dev"
```

### Resend
```env
EMAIL_PROVIDER="resend"
RESEND_API_KEY="re_..."
EMAIL_FROM="noreply@yourdomain.com"
```

### SMTP (Gmail, SendGrid, etc.)
```env
EMAIL_PROVIDER="smtp"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="you@gmail.com"
SMTP_PASSWORD="your-app-password"
EMAIL_FROM="you@gmail.com"
```

---

## ▲ Deploy on Vercel

> **Recommended for quick deployments.** Vercel handles Next.js natively with zero configuration.

### Step 1: Push to GitHub

Make sure your code is pushed to `https://github.com/mayankgarg00/TALENTPATH`.

### Step 2: Import the project on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select `mayankgarg00/TALENTPATH` from your GitHub account
4. Vercel will auto-detect **Next.js** — leave build settings as-is
5. Click **"Deploy"** — Vercel will attempt a first build

### Step 3: Provision a managed PostgreSQL database

TalentPath requires PostgreSQL with the **pgvector** extension.

**Option A — Neon (recommended, free tier)**
1. Create a project at [neon.tech](https://neon.tech)
2. Enable the pgvector extension: `CREATE EXTENSION IF NOT EXISTS vector;`
3. Copy the **pooled connection string** → `DATABASE_URL`
4. Copy the **direct connection string** → `DIRECT_DATABASE_URL`

**Option B — Supabase**
1. Create a project at [supabase.com](https://supabase.com)
2. Enable pgvector in the SQL editor: `CREATE EXTENSION vector;`
3. Use the **pooler** URL for `DATABASE_URL` and the **direct** URL for `DIRECT_DATABASE_URL`

**Option C — Vercel Postgres (powered by Neon)**
1. In your Vercel project → Storage → **Create Database → Postgres**
2. Vercel auto-injects `POSTGRES_*` env vars
3. Map them: `DATABASE_URL = $POSTGRES_PRISMA_URL`, `DIRECT_DATABASE_URL = $POSTGRES_URL_NON_POOLING`

### Step 4: Provision Redis

**Option A — Upstash (recommended, free tier)**
1. Create a Redis database at [upstash.com](https://upstash.com)
2. Copy the **Redis URL** → set `REDIS_URL` in Vercel

**Option B — Vercel KV (powered by Upstash)**
1. In Vercel → Storage → **Create Database → KV**
2. Copy `KV_URL` → set `REDIS_URL`

### Step 5: Add environment variables on Vercel

In your Vercel project → **Settings → Environment Variables**, add:

| Variable | Value |
|---|---|
| `DATABASE_URL` | Your Neon/Supabase pooled URL |
| `DIRECT_DATABASE_URL` | Your Neon/Supabase direct URL |
| `REDIS_URL` | Your Upstash Redis URL |
| `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` and paste the output |
| `NEXTAUTH_URL` | `https://your-vercel-domain.vercel.app` |
| `NEXT_PUBLIC_APP_URL` | `https://your-vercel-domain.vercel.app` |
| `NEXT_PUBLIC_APP_NAME` | `TalentPath` |
| `AI_PROVIDER` | `mock` (or `openai` / `anthropic`) |
| `OPENAI_API_KEY` | *(if using OpenAI)* |
| `ANTHROPIC_API_KEY` | *(if using Anthropic)* |
| `STORAGE_PROVIDER` | `s3` (recommended for production) |
| `S3_*` | S3 / R2 credentials |
| `EMAIL_PROVIDER` | `resend` (or `smtp`) |
| `RESEND_API_KEY` | *(if using Resend)* |
| `DEMO_MODE` | `false` |

### Step 6: Run database migrations

After the first deployment, run migrations via Vercel's **"Run Command"** feature or your local machine pointed at the production DB:

```bash
# From your local machine (with DIRECT_DATABASE_URL set to production)
DATABASE_URL="<direct-url>" npm run db:push
npm run db:seed   # optional: load demo data
```

Or add a **Post-Build Command** in Vercel project settings:
```
prisma db push
```

### Step 7: Redeploy

Go to your Vercel project → **Deployments** → click **"Redeploy"** on the latest deployment.

Your TalentPath instance is now live! 🚀

---

## 🐳 Docker Setup

The included `docker-compose.yml` spins up all infrastructure dependencies:

```yaml
services:
  postgres:   # PostgreSQL 16 with pgvector — port 5434
  redis:      # Redis 7 Alpine — port 6380
```

```bash
# Start
docker-compose up -d

# Stop
docker-compose down

# Reset (wipes data)
docker-compose down -v
```

---

## 🌐 API Routes

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/[...nextauth]` | `GET/POST` | NextAuth.js authentication |

All business logic is implemented as **React Server Components** and **Server Actions** within the App Router. The API surface is intentionally minimal, leveraging RSC for data fetching.

---

## 👥 Roles & Permissions

| Role | Access |
|---|---|
| `SUPER_ADMIN` | Full platform access across all organizations |
| `COMPANY_ADMIN` | Manage organization, members, settings |
| `RECRUITER` | Manage jobs, candidates, outreach, assessments |
| `HIRING_MANAGER` | View pipeline, scorecards, hiring decisions |
| `INTERVIEWER` | View assigned interviews, submit feedback |
| `CANDIDATE` | Candidate portal — dashboard, assessments, learning |

---

## 🧑‍💻 Development Scripts

```bash
npm run dev          # Start Next.js dev server (with Turbopack)
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint
npm run typecheck    # TypeScript type check (tsc --noEmit)

npm run db:push      # Push schema to database (dev)
npm run db:seed      # Seed database with demo data
npm run db:studio    # Open Prisma Studio (visual DB browser)
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to the branch: `git push origin feat/my-feature`
5. Open a Pull Request

Please make sure your PR passes linting and type-checking:
```bash
npm run lint && npm run typecheck
```

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ❤️ by [Mayank Garg](https://github.com/mayankgarg00)

⭐ Star this repo if you found it useful!

</div>
