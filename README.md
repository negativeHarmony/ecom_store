# ShopEasy

A full-stack e-commerce app I built to get more comfortable with Django REST Framework and React. It's got product listings, categories, a cart system, user auth, and a checkout flow that runs through Yoco for payments.

The backend runs on Django with JWT auth, and the frontend is React + Vite. I'm currently hosting the backend on Railway and the frontend on Netlify but the whole thing is set up to run locally with SQLite so you don't need any cloud infra to try it out.

---

## What's in here

```
shopeasy_ecom/
├── real_ecom_backend_deployable-main/   # Django REST API
└── ecom_frontend/
    └── ecom_frontend/                   # React + Vite frontend
```

---

## Running it locally

### Backend

You'll need Python 3.11+ installed.

1. Go into the backend folder and create a virtual environment:

```bash
cd real_ecom_backend_deployable-main
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Set up your environment variables. Copy the example file and edit it:

```bash
cp .env.example .env
```

Open `.env` and at minimum set `DJANGO_DEBUG=True`. The secret key will auto-generate if you leave it blank, and the database defaults to SQLite so you don't need to set `DATABASE_URL` for local dev.

4. Run migrations and start the server:

```bash
python manage.py migrate
python manage.py runserver
```

The API will be at `http://localhost:8000`.

If you want an admin account to add products, run:

```bash
python manage.py auto_admin
```

---

### Frontend

You'll need Node 18+ installed.

1. Go into the frontend folder:

```bash
cd ecom_frontend/ecom_frontend
```

2. Install dependencies:

```bash
npm install
```

3. Set up the environment file:

```bash
cp .env.example .env.local
```

The `.env.local` file should already point at `http://localhost:8000/` which is where the Django dev server runs, so you shouldn't need to change anything for local development.

4. Start the dev server:

```bash
npm run dev
```

The app will be at `http://localhost:5173`.

---

## Environment variables

### Backend (`.env`)

| Variable | Required | Description |
|---|---|---|
| `DJANGO_DEBUG` | No | Set to `True` for local dev. Defaults to `False`. |
| `DJANGO_SECRET_KEY` | No | Auto-generated if not set. Set a real one in production. |
| `DATABASE_URL` | No | Leave blank to use SQLite. PostgreSQL connection string for production. |
| `MEDIA_ROOT` | No | Where uploaded files go. Defaults to `media/` inside the project. |
| `YOCO_SECRET_KEY` | For payments | Your Yoco secret key from the dashboard. |
| `YOCO_WEBHOOK_SECRET` | For payments | Yoco webhook secret for verifying payment events. |
| `YOCO_SUCCESS_URL` | No | Redirect URL after successful payment. Defaults to localhost. |
| `YOCO_CANCEL_URL` | No | Redirect URL after cancelled payment. Defaults to localhost. |

### Frontend (`.env.local`)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_BASE_URL` | No | Base URL of the Django API. Defaults to `http://localhost:8000/`. |

---

## Deploying

The backend is set up for Railway (uses `gunicorn`, `dj-database-url`, and serves media files directly). Set `DJANGO_DEBUG=False` and fill in the rest of the env vars in your Railway project settings.

The frontend deploys to Netlify — there's a `netlify.toml` already configured. Just connect the `ecom_frontend/` folder as your Netlify repo root and it handles the rest. Make sure to set `VITE_API_BASE_URL` to your Railway backend URL in the Netlify environment settings, or update it directly in `netlify.toml`.

If you're changing the CORS allowed origins (e.g. you deploy to a different Netlify URL), update `CORS_ALLOWED_ORIGINS` in `ecom_backend/settings.py`.

---

## Tech stack

- **Backend:** Django 5, Django REST Framework, SimpleJWT, django-cors-headers, Pillow, Gunicorn, PostgreSQL (via psycopg + dj-database-url)
- **Frontend:** React 19, Vite, Axios, React Router, jwt-decode
- **Payments:** Yoco
- **Hosting:** Railway (backend), Netlify (frontend)
