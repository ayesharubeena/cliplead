# ClipLead

Turn any video into a lead capture tool. Add timed lead forms to YouTube or MP4 videos, collect contact details, and continue the conversation on WhatsApp.

*The demo uses placeholder data and a placeholder WhatsApp number.*

## Screenshots

### Home
![Home page](docs/HomePage.png)

### Create a video
![Create form](docs/FormPage.png)

### Video ready
![Video ready](docs/VideoReadyPage.png)

### Watch page
![Watch page](docs/WatchPage.png)

### Lead form popup
![Watch page with popup](docs/WatchPagewithPopup.png)

### WhatsApp handoff
![Conversation to WhatsApp](docs/ConversationtoWhatsapp.png)

### Dashboard
![Dashboard](docs/Dashboardpage.png)

## Features

- Create an interactive video from any YouTube or MP4 link
- Timed popups that pause the video and show a lead form
- WhatsApp click-to-chat handoff with a prefilled message
- Event tracking: views, popups shown, form submissions
- Dashboard with conversion rate, lead table and CSV export

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, Prisma, PostgreSQL (Neon), Zod, Vercel

## How it works

1. `POST /api/videos` validates input with Zod and stores a video with its hotspots.
2. The player component listens to playback progress and pauses at each hotspot timestamp. A `useRef` set remembers which hotspots have already fired.
3. Form submissions are saved through `POST /api/leads`, and every interaction is logged through `POST /api/events`.
4. `GET /api/dashboard/[slug]` aggregates events with Prisma's `groupBy` to compute views, popups shown and conversion rate.

## Run locally

```bash
git clone https://github.com/ayesharubeena/cliplead.git
cd cliplead
npm install
cp .env.example .env   # then add your own database URL
npx prisma migrate dev
npm run dev
```

## What I'd improve next

- Authentication so only the video owner can see the dashboard
- Rate limiting and view deduplication
- Automated tests for the API routes
- An embeddable iframe snippet