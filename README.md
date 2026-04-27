# Astrolabe — Waitlist

> AI-powered international relocation platform. One place for visas, housing, trusted experts, and your move timeline.

---

## What is Astrolabe?

Astrolabe simplifies every stage of moving abroad. People planning a relocation can search 63 verified visa programs across 21 countries, find vetted service providers (immigration lawyers, real estate agents, consultants), and track their move with a personalised checklist — all in one platform.

The app currently runs as a **waitlist landing page** that captures interest from two audiences:

| Audience | What they sign up for |
|---|---|
| **Relocators** | People moving internationally who want early access |
| **Providers** | Service professionals who want to list on the marketplace |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Tailwind CSS, Three.js (globe) |
| Backend | FastAPI (Python 3.11+), Motor (async MongoDB driver) |
| Database | MongoDB Atlas |
| Package manager | Yarn (frontend), pip (backend) |

---

## Project Structure

```
astrolabe_waitlist/
├── backend/
│   ├── server.py          # FastAPI app — all routes and models
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/landing/   # All landing-page sections
│   │   ├── pages/                # LandingPage, PrivacyPolicy, TermsOfService
│   │   └── App.js
│   ├── public/
│   └── package.json
└── README.md
```

---

## Local Development

### Prerequisites

- Python 3.11+
- Node.js 18+ and Yarn
- A MongoDB Atlas cluster (free tier is fine)

---

### 1. Backend

```bash
cd backend

# Create a virtual environment
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create the environment file
cp .env.example .env          # or create it manually (see below)
```

**`backend/.env`**

```env
MONGO_URL=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
DB_NAME=astrolabe
CORS_ORIGINS=http://localhost:3000
```

**Run the server**

```bash
uvicorn server:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.

---

### 2. Frontend

```bash
cd frontend

# Install dependencies
yarn install

# Create the environment file
echo "REACT_APP_BACKEND_URL=http://localhost:8000" > .env
```

**Start the dev server**

```bash
yarn start
```

The app will open at `http://localhost:3000`.

---

## Environment Variables

### Backend

| Variable | Required | Description |
|---|---|---|
| `MONGO_URL` | ✅ | MongoDB connection string |
| `DB_NAME` | ✅ | Database name (e.g. `astrolabe`) |
| `CORS_ORIGINS` | optional | Comma-separated allowed origins. Defaults to the production preview URL. |

### Frontend

| Variable | Required | Description |
|---|---|---|
| `REACT_APP_BACKEND_URL` | ✅ | Full URL of the backend (no trailing slash) |

---

## API Endpoints

All routes are prefixed with `/api`.

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/` | Health check |
| `POST` | `/api/waitlist/relocator` | Submit relocator waitlist entry |
| `POST` | `/api/waitlist/provider` | Submit service-provider application |

### POST `/api/waitlist/relocator`

```json
{
  "full_name": "Jane Smith",
  "email": "jane@example.com",
  "moving_from": "London, UK",
  "moving_to": "Lisbon, Portugal",
  "timeline": "3-6 months",
  "biggest_challenge": "Finding a visa that fits my freelance work"
}
```

`timeline` must be one of: `ASAP`, `3-6 months`, `6-12 months`, `1+ year`

### POST `/api/waitlist/provider`

```json
{
  "full_name": "Carlos Mendes",
  "company": "Mendes Legal",
  "service_type": "Immigration Lawyer",
  "countries_covered": "Portugal, Spain",
  "email": "carlos@mendeslegal.com",
  "phone": "+351 910 000 000",
  "message": "Specialising in D8 visas for remote workers"
}
```

`service_type` must be one of: `Immigration Lawyer`, `Paralegal`, `Real Estate Agent`, `Relocation Consultant`, `Tax Advisor`, `Other`

Both endpoints return duplicate-email responses gracefully (HTTP 200, not an error).

---

## Running Tests

```bash
# From the repository root
python backend_test.py
```

---

## Deployment Notes

- The backend is a standard ASGI app and can be deployed on Railway, Render, Fly.io, or any Docker host.
- Set `CORS_ORIGINS` in your backend environment to the exact domain your frontend is served from.
- MongoDB unique indexes on `email` are created automatically on startup — no manual migration needed.
