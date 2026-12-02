# InterviewIQ: AI Mock Interview Platform

Upload your resume, pick a role, answer questions out loud, and get an AI-scored report with feedback.

**Live demo:** `https://interviewiq-mu-lime.vercel.app`

## Features

- **Google Sign-In** with server-side token verification and an `httpOnly` cookie session
- **Resume upload**: PDF only (max 5 MB), text extracted on the server
- **AI questions**: 8 questions tailored to your resume, role, and level (4 technical, 2 project, 2 HR)
- **Voice answers**: browser speech-to-text with an editable transcript (typing also works)
- **AI scoring**: every answer scored 1 to 10 on clarity, depth, relevance, confidence, and structure, with feedback and a tip
- **Report**: overall score out of 100, strengths, weaknesses, and a per-question breakdown
- **Dashboard**: average and best score, progress chart, skill breakdown, and recent interviews

## Tech Stack

| Part | Tools |
|---|---|
| Frontend | React (Vite), Tailwind CSS, Motion, React Router, Recharts |
| Backend | Node.js, Express, MongoDB (Mongoose) |
| Auth | Google Identity, `google-auth-library`, JWT cookie |
| AI | Google Gemini (`@google/genai`) |
| Other | `multer`, `pdf-parse`, Web Speech API |
| Hosting | Vercel (frontend), Render (backend), MongoDB Atlas |

## How It Works

```
Sign in with Google -> Upload resume (PDF) -> Choose role and level
-> Gemini writes 8 questions -> Answer by voice or text
-> Gemini scores all answers -> Report and dashboard
```

## Project Structure

```
interviewiq/
├── client/            # React app
│   └── src/ (api, components, context, hooks, pages)
└── server/            # Express API
    ├── index.js
    └── src/ (controllers, middleware, models, routes, services)
```

## Getting Started

**Requirements:** Node.js 20+, a MongoDB database, a Google OAuth Client ID, a Gemini API key, and Chrome or Edge for voice input.

```bash
git clone https://github.com/<your-username>/interviewiq.git
cd interviewiq

cd server && npm install
cd ../client && npm install
```

Create the env files (see below), then run in two terminals:

```bash
cd server && npm run dev     # http://localhost:5000
cd client && npm run dev     # http://localhost:5173
```

**Google OAuth setup:** in Google Cloud Console, create an OAuth client (Web application) and add `http://localhost:5173` under *Authorized JavaScript origins*. No redirect URI or client secret is needed.

## Environment Variables

**`server/.env`**

```env
PORT=5000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=a-long-random-string
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your-gemini-key
GEMINI_MODEL=gemini-3.5-flash
GEMINI_FALLBACK_MODEL=gemini-3.5-flash-lite
NODE_ENV=development
```

**`client/.env`**

```env
VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
VITE_API_URL=http://localhost:5000/api
```

Never commit `.env` files. Gemini model names change often, so check the current names if you get a `404 model not found` error.

## API

All routes need the login cookie except `POST /auth/google`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/google` | Sign in with a Google token |
| GET | `/api/auth/me` | Current user |
| POST | `/api/auth/logout` | Sign out |
| POST | `/api/resumes` | Upload resume PDF (form field `resume`) |
| GET | `/api/resumes/latest` | Latest resume |
| POST | `/api/interviews` | Create interview `{ role, level }` |
| GET | `/api/interviews` | List interviews |
| GET | `/api/interviews/stats` | Dashboard stats |
| GET | `/api/interviews/:id` | Interview with answers |
| POST | `/api/interviews/:id/answers` | Save an answer |
| POST | `/api/interviews/:id/score` | Score the interview with AI |

## Security Notes

- The Google token is verified on the server. The user id never comes from the client.
- Every database query is filtered by the logged-in user, so nobody can read another user's data.
- Uploads are limited to PDFs under 5 MB and are kept in memory, not on disk.
- Resume and answer text is treated as untrusted input in the AI prompts.

## Deployment

- **Backend (Render):** root `server`, build `npm install`, start `npm start`. Set all server env vars and `NODE_ENV=production`. `CLIENT_URL` must be the exact Vercel URL, with no trailing slash.
- **Frontend (Vercel):** root `client`, framework Vite. Set `VITE_GOOGLE_CLIENT_ID` and `VITE_API_URL` (your Render URL plus `/api`), then redeploy.
- **Google Console:** add your Vercel URL under *Authorized JavaScript origins*.
- **Vercel routing:** add `client/vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`.
- **MongoDB Atlas:** allow network access from Render.

## Known Limitations

- Voice input works only in Chrome and Edge and needs internet. Typing works everywhere.
- Scanned (image-only) PDFs cannot be read.
- Confidence is judged from the words, not the tone of voice.
- Scores are AI estimates. Rate limiting is not added yet.

## Author

Built by **Mayank Gupta** ([GitHub](https://github.com/<your-username>) · [LinkedIn](https://linkedin.com/in/<your-handle>))
