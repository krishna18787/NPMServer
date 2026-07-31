# Simple Node API

This repo is split into two deployable parts:

- `frontend/` — static browser app for Vercel.
- `backend/` — Express + MongoDB API for Railway.

## Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Set `MONGODB_URI`, `JWT_SECRET`, and Cloudinary credentials in `backend/.env`.
If you deploy to Railway, set `FRONTEND_ORIGIN` to your Vercel URL so the browser can call the API.

Run locally:

```bash
npm run dev
```

## Frontend setup

The frontend calls the API through `frontend/config.js`.

- For local work, leave it pointed at `http://localhost:3000`.
- For Vercel, change `window.API_BASE_URL` in `frontend/config.js` to your Railway URL.

Serve the folder with any static host, or deploy `frontend/` directly on Vercel.

## Routes

Backend endpoints:

- `GET /api/hello`
- `POST /api/echo`
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/profile`
- `GET /api/profile/history`
- `POST /api/profile`
- `POST /api/tasks`
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Deployment

- Railway: set the service root directory to `backend/`.
- Vercel: set the project root directory to `frontend/`.
- Make sure the backend `FRONTEND_ORIGIN` matches the deployed Vercel domain.

## Notes

- The backend no longer serves the HTML frontend.
- The app waits for MongoDB before listening, so connection problems show up immediately.
