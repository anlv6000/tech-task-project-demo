TPMS Backend (MongoDB + Express)

Setup

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:

```bash
cd backend
npm install
```

3. Run development server:

```bash
npm run dev
```

Seeding sample data

```bash
npm run seed
```

Notes

- The seed script hashes plaintext passwords from `backend/data/users.json` before inserting.
- The frontend should set `VITE_API_BASE` (e.g. `http://localhost:4000`) so `AuthContext` uses the backend endpoints.
