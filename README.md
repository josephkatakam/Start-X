# Start X - Full Stack Startup Ecosystem Hub

Start X is a production-ready, full-stack web application designed to connect early-stage startup founders with angel investors, VC syndicates, expert mentors, and active entrepreneurs to secure funding, schedule sessions, exchange resource templates, and collaborate on early validation.

---

## Technical Architecture

The codebase is organized in a professional monorepo layout:

```text
start-x/
├── backend/            # Express.js REST API Server
│   ├── prisma/         # PostgreSQL schema & database migrations
│   └── src/            # TypeScript route controllers & middlewares
└── frontend/           # Next.js 16 Web Client Application
    ├── public/         # Static logos and assets
    └── src/            # App router, components, contexts, and lib APIs
```

- **Frontend Client:** Built using **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** for smooth glassmorphism animations and layouts.
- **Backend API:** Built using **Node.js**, **Express.js**, **TypeScript**, and **Prisma ORM**.
- **Database Engine:** Designed for **PostgreSQL** with relationships representing user profiles, startups, timelines, direct messages, meetings, resources, and moderated reports.
- **Session Layer:** Handled securely via **JSON Web Tokens (JWT)** with refresh token rotation and client-state recovery controls.
- **Asset Storage:** Ready for **Cloudinary** integration for pitch decks and video demos.

---

## Quick Start Guide

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- PostgreSQL database server running locally or hosted (e.g. on Supabase)

### Setup & Run Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install package dependencies:
   ```bash
   npm install
   ```
3. Copy variables template and configure your PostgreSQL database credentials:
   ```bash
   cp .env.example .env
   # Open .env and adjust DATABASE_URL and secrets
   ```
4. Run database migrations:
   ```bash
   npx prisma migrate dev --name init
   ```
5. Seed the database with sample startup profiles, events, resources, and users:
   ```bash
   npm run seed
   ```
6. Start the Express server in development mode:
   ```bash
   npm run dev
   ```
   The API will run at `http://localhost:5000`.

### Setup & Run Frontend

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install client package dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your web browser.

---

## Seed Accounts for Testing

If running the backend seeded database, you can log in using these default credentials (password is `password123` for all):

| Email | Target Role Dashboard |
| :--- | :--- |
| `admin@startx.com` | ADMIN (Platform management & moderation) |
| `founder1@startx.com` | FOUNDER (Sarah Chen - NeuroFlow pitch) |
| `founder2@startx.com` | FOUNDER (Marcus Vance - PayBlock pitch) |
| `founder3@startx.com` | FOUNDER (Elena Rostova - BioVinci pitch) |
| `investor1@startx.com` | INVESTOR (Sofia Martinez - Apex Ventures GP) |
| `mentor1@startx.com` | MENTOR (Dr. Aris Thorne - MIT Research Advisor) |

*Note: If the backend service is offline, the client automatically utilizes simulated fallback login tokens matching these roles for smooth presentation.*

---

## Deployment Strategy

- **Client Hosting:** Recommended for deployment on **Vercel** or Netlify.
- **Backend hosting:** Deploy the Node/Express server on **Railway** or Render.
- **Postgres Database:** Deploy a serverless PostgreSQL instance on **Neon** or Supabase.
- **Storage CDN:** Configure **Cloudinary** credentials inside your environment dashboard for uploading pitch files.
