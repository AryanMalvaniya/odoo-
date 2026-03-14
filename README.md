# CoreInventory

A production-ready **Inventory Management System** built with a modern full-stack architecture.

| Layer      | Stack                                  |
|------------|----------------------------------------|
| Frontend   | React 18 · Vite · Tailwind CSS         |
| Backend    | Node.js · Express · Prisma ORM         |
| Database   | PostgreSQL                             |
| AI         | Gemini API (smart inventory queries)   |
| Auth       | JWT + bcrypt + OTP via email           |

---

## 🗂 Folder Structure

```
coreinventory/
├── frontend/          ← React + Vite + Tailwind CSS
├── backend/           ← Node.js + Express + Prisma
├── .gitignore
└── README.md
```

---

## 🚀 Local Setup

### Prerequisites

- Node.js 18+
- PostgreSQL running locally (or use a cloud instance)
- npm or yarn

### 1. Clone the repo

```bash
git clone https://github.com/your-username/coreinventory.git
cd coreinventory
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/coreinventory"
JWT_SECRET="your-super-secret-key-64-chars-long"
JWT_EXPIRES_IN="7d"
GEMINI_API_KEY="your-gemini-api-key"
GMAIL_USER="youremail@gmail.com"
GMAIL_PASS="your-gmail-app-password"
PORT=5000
NODE_ENV=development
```

Run migrations and seed:

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

Start the server:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`

### 3. Frontend setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the dev server:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## 🔑 Demo Credentials

| Role    | Email             | Password   |
|---------|-------------------|------------|
| Manager | admin@core.com    | Demo@1234  |
| Staff   | staff@core.com    | Demo@1234  |

---

## 🌐 Environment Variables

### Backend (`backend/.env`)

| Variable          | Description                          | Required |
|-------------------|--------------------------------------|----------|
| `DATABASE_URL`    | PostgreSQL connection string         | ✅       |
| `JWT_SECRET`      | Secret key for signing JWTs          | ✅       |
| `JWT_EXPIRES_IN`  | Token expiry (e.g. `7d`)            | ✅       |
| `GEMINI_API_KEY`  | Gemini API key for AI queries        | ✅       |
| `GMAIL_USER`      | Gmail address for sending OTP emails | ✅       |
| `GMAIL_PASS`      | Gmail App Password (16-char)         | ✅       |
| `PORT`            | Server port (default: 5000)          | ❌       |
| `NODE_ENV`        | `development` or `production`        | ❌       |

### Frontend (`frontend/.env`)

| Variable              | Description               | Required |
|-----------------------|---------------------------|----------|
| `VITE_API_BASE_URL`   | Backend API base URL      | ✅       |

---

## 🌍 Live Demo

| Service   | URL                                              |
|-----------|--------------------------------------------------|
| Frontend  | [https://coreinventory.vercel.app](https://coreinventory.vercel.app)  |
| Backend   | [https://coreinventory-api.up.railway.app](https://coreinventory-api.up.railway.app) |

---

## 📦 Deployment

| Component  | Platform | Tier  |
|------------|----------|-------|
| Frontend   | Vercel   | Free  |
| Backend    | Railway  | Free  |
| Database   | Railway  | Free  |

See the deployment guide for step-by-step instructions.

---

## 📄 License

MIT
