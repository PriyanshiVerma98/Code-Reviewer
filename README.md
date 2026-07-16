# AI Code Reviewer (MERN Stack)

Paste or upload code, get instant AI feedback (summary, issues, suggestions, score), and browse past reviews.

**Tech Stack:** React (Vite) · Node.js · Express.js · MongoDB · Groq API

---

## 1. Prerequisites

Install these first if you don't have them installed in your PC:
- **Node.js** (v18+): https://nodejs.org
- **MongoDB**: either install locally (https://www.mongodb.com/try/download/community) or create a free cloud database at https://www.mongodb.com/cloud/atlas
- **Groq API key**: sign up to Groq and create a key under "API Keys"

---

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/code-reviewer   # or your Atlas connection string
GROQ_API_KEY=xxxxxxxx
```

Start the backend:
```bash
npm run dev
```
You should see `MongoDB connected` and `Server running on http://localhost:5000`.

---

## 3. Frontend setup

Open a **new terminal** (keep the backend running):

```bash
cd frontend
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

---

## 4. Try it out

1. Paste some code (or upload a `.js`/`.py`/etc. file)
2. Pick the language
3. Click "Review Code"
4. Read the AI's feedback on the right — summary, issues, suggestions, and a score out of 10
5. Click any entry in "History" to revisit a past review



