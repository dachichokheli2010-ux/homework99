# Homework 9 — Posts (one-to-many)

## Backend (`backend/`)
Express + MongoDB (mongoose), same structure as Lec5.

- `users` — one user has many `posts` and many `products`
- `posts` — each post has exactly one `author` (ref `users`)
- Only the author can update / delete a post (otherwise `403`)

| Method | Route | Auth |
| --- | --- | --- |
| POST | `/auth/sign-up` | – |
| POST | `/auth/sign-in` → `{ data: token }` | – |
| GET | `/auth/current-user` | ✔ |
| GET | `/posts` (everyone's) · `/posts/my` (yours) | ✔ |
| POST | `/posts` | ✔ |
| PUT / DELETE | `/posts/:id` (author only) | ✔ |
| GET / POST | `/products` · PUT / DELETE `/products/:id` (owner only) | ✔ |

```bash
cd backend
cp .env.example .env   # set MONGO_URL and JWT_SECRET
npm install
npm run dev            # http://localhost:3000
```

## Frontend (`frontend/`)
React + Vite + Tailwind. Sign up / sign in, dashboard with **All posts / My posts**,
write a post, edit or delete only your own posts. The JWT from sign-in is stored in a **cookie** (`js-cookie`).

```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:3000
npm install
npm run dev            # http://localhost:5173
```
