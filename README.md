# Zero to Hero Type Speed

Bangla and English typing speed tests built with Next.js, React, Node.js API routes and MongoDB.

## Features

- Bangla (বাংলা) and English typing tests
- 1, 2, 3 and 5 minute tests
- Easy, medium and hard levels
- Live WPM, CPM and accuracy
- User sign-up and log-in
- Personal test history
- Filterable leaderboard
- Admin dashboard for users and results
- Footer credit: Abu Bin Naser

## Environment variables

```text
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/typing?retryWrites=true&w=majority
MONGODB_DB=typing
ADMIN_EMAIL=abunaser50032@gmail.com
AUTH_SECRET=<a long random secret>
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Import this repository into Vercel, add the environment variables above, and deploy. The account that signs up with `ADMIN_EMAIL` receives admin access.
