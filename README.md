# SkillBridge

**SkillBridge** is a campus intelligence platform for engineering students and faculty, bringing together AI-powered learning roadmaps, project architecture, mentor discovery, lab & resource booking, campus events, and library reservations in one unified workspace.

- **Live App (Frontend):** [skillbridge-seven-rust.vercel.app](https://skillbridge-seven-rust.vercel.app/)
- **Backend API:** `https://skillbridge-1-zoie.onrender.com`

---

## Screenshots

### Authentication (Student & Faculty)
![SkillBridge Login](docs/screenshots/login.png)

### Dashboard Overview
![SkillBridge Dashboard](docs/screenshots/dashboard.png)

### Adaptive AI Skill Path
![Adaptive AI Skill Path](docs/screenshots/skill-path.png)

### Events Hub
![Events Hub](docs/screenshots/events.png)

### Mentor Matching
![Mentor Matching](docs/screenshots/mentors.png)

### Project Architect
![Project Architect](docs/screenshots/planner.png)

### Campus Resource & Lab Booking
![Resource Booking](docs/screenshots/resources.png)

### RMKCET Library
![RMKCET Library](docs/screenshots/library.png)

---

## Features

- **Role-Based Auth & JWT Sessions:** Student & Faculty login/registration backed by `bcrypt` password hashing and `PyJWT`.
- **Dashboard:** Unified live overview of upcoming events, active projects, recommended mentors, and resource bookings.
- **Adaptive AI Skill Path:** Generates multi-week personalized learning roadmaps via Gemini AI with interactive task tracking and adaptive difficulty recalibration.
- **Project Architect (Planner):** Converts project ideas into structured execution phases, suggested campus mentors, required labs, risk warnings, and a resume pitch.
- **Mentor Matching:** Filter faculty mentors, research guides, and senior student mentors by domain and submit mentorship requests.
- **Events Hub:** Discover and filter hackathons, workshops, and networking events.
- **Resource Booking:** Check availability and book campus labs, halls, and equipment.
- **RMKCET Library:** Search books by title/author/subject, reserve available copies for 24 hours, request availability notifications, and view soft copies.
- **Student Portfolio & AI Campus Assistant:** Track showcase projects/saved skill paths and chat with the built-in campus assistant.
- **Dark & Light Themes:** Responsive interface supporting both dark and light modes.

---

## Tech Stack

- **Frontend:** React 19, Vite, React Router, Lucide Icons
- **Backend:** Python, Flask, Flask-CORS, Gunicorn
- **Auth & Security:** PyJWT, bcrypt
- **AI:** Google Gemini API (`google-generativeai`)
- **Database:** SQLite (`backend/database.db`)
- **Hosting:** Vercel (Frontend) & Render (Backend)

---

## Local Development

### 1. Backend (Flask)
```bash
cd backend
python -m venv .venv
# Activate venv, then install dependencies:
pip install -r requirements.txt
```

Create `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key
```

Run the server:
```bash
python app.py
```
The API runs at `http://127.0.0.1:5000`.

### 2. Frontend (React + Vite)
```bash
cd skillbridge
npm install
```

Create `skillbridge/.env` (optional, defaults to `http://127.0.0.1:5000`):
```env
VITE_API_BASE_URL=http://127.0.0.1:5000
```

Start the dev server:
```bash
npm run dev
```

---

## Deployment

- **Backend (Render):** Root Directory `backend`, Build Command `pip install -r requirements.txt`, Start Command `gunicorn --bind 0.0.0.0:$PORT app:app`, with `GEMINI_API_KEY` configured in Environment Variables.
- **Frontend (Vercel):** Set `VITE_API_BASE_URL` in Project Settings → Environments to your Render backend URL (no trailing slash) and redeploy.
