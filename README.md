# Workspace Reservation System

A Single Page Application (SPA) for managing shared workspace reservations. Built with Vanilla JavaScript, Vite, TailwindCSS and JSON Server.

## Tech Stack

| Tool | Purpose |
|---|---|
| Vite | Bundler + dev server |
| TailwindCSS v4 | Styling |
| JSON Server | Mock REST API |
| Concurrently | Run both servers together |

## Project Structure

```
src/
├── api/
│   └── http.js              Fetch wrapper (GET, POST, PATCH, DELETE)
├── components/
│   ├── Sidebar.js           Navigation + logout
│   └── ReservationCard.js   Reservation display + action buttons
├── controllers/
│   ├── home.controller.js   Reservations CRUD logic
│   └── login.controller.js  Authentication logic
├── router/
│   └── router.js            SPA routing + auth guards
├── services/
│   └── reservation.service.js  API calls for reservations & workspaces
├── views/
│   ├── homeView.js          Home page template
│   ├── loginView.js         Login page template
│   └── notFound.js          404 page
├── main.js                  Entry point
├── style.css                Global styles
└── utils.js                 Session helpers (localStorage)

db.json                      JSON Server database
```

## Getting Started

```bash
npm install
npm run dev
```

This starts both Vite (port 5173) and JSON Server (port 3001) at the same time.

## Test Accounts

| Role  | Email           | Password |
|-------|-----------------|----------|
| Admin | admin@test.com  | A123456  |
| User  | user@test.com   | A123456  |
| User  | user2@test.com  | A123456  |

## Features

**Authentication**
- Login form with credential validation against JSON Server
- Session saved in `localStorage` — persists on page refresh
- Full session cleanup on logout

**Role-based Access**
- `admin` — sees and manages all reservations
- `user` — sees only their own reservations

**Reservations (CRUD)**
- Admin: approve, reject, delete any reservation
- User: create new reservations, edit pending ones, cancel pending or approved ones
- Duplicate check: blocks reservations on the same space with overlapping times

**Routing**
- History API — no page reloads
- Auth guard: unauthenticated users are redirected to login
- 404 page for unknown routes
