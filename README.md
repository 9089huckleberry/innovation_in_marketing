# NPTEL Quiz – Innovation in Marketing

Weekly quiz app for the NPTEL course **"Innovation in Marketing and Marketing of Innovation"** by Prof. Vinay Sharma, IIT Roorkee.

## Features
- 12 weekly quizzes (Weeks 1–12)
- Single-select and multi-select questions
- Instant answer feedback (correct ✓ / wrong ✗ / missed answer highlighted)
- Score out of 10 per week
- Results breakdown per question
- Retry option

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
cd nptel-quiz
npm install
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import your repo
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

## Run Locally
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Scoring
- Each correct answer = **1 mark**
- Wrong or unanswered = **0 marks**
- Multi-select: ALL correct options must be selected for 1 mark
