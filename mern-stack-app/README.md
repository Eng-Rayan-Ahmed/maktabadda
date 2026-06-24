# Maktabadda — Library Catalog (MERN)

Full-stack app: the existing Express/MongoDB backend (`backend/`) plus a new
React + Vite + Tailwind frontend (`frontend/`) that talks to it.

## 1. Backend

```bash
cd backend
cp .env.example .env      # fill in MONGO_URL and JWT_SECRET
npm install
npm run seed               # creates admin@example.com / password123
npm run dev                # http://localhost:5000
```

CORS has been enabled (`cors` package + `app.use(cors())` in `src/index.js`)
so the frontend can call the API from a different port.

## 2. Frontend

```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api/v1
npm install
npm run dev                 # http://localhost:5173
```

Login with the seeded account:

- **Email:** admin@example.com
- **Password:** password123

## What's inside the frontend

- Auth (JWT stored in localStorage, axios interceptor, auto-logout on 401)
- Sidebar + responsive layout, "card catalog" visual theme
- Full CRUD screens for every backend resource: Locations, Libraries,
  Cabinets, Shelves, Categories, Books, Volumes, Book Placements, Users
  (Users is admin-only)
- Search, pagination, cascading dropdowns (e.g. picking a Book filters
  the Volume dropdown; picking a Library filters the Cabinet dropdown in
  Placements)
- A single generic `ResourcePage` + `src/config/resources.js` registry
  drives every CRUD screen, so adding a new resource is just adding a
  config entry.
