# LMS · Online Course Platform (Frontend)

A modern online learning platform where **teachers** create courses with sections and lessons, **students** enroll, learn lesson by lesson and track their progress, and **admins** manage users and categories.

This repository contains the **React frontend**. The REST API lives in a separate repository: [lms-backend](https://github.com/YagmurOrujova/lms-backend).

## Live demo

| | Link |
|---|---|
| Website | https://lms-frontend-iota-rose.vercel.app |
| Backend API | https://lms-backend-hpls.onrender.com |
| API documentation (Swagger) | https://lms-backend-hpls.onrender.com/swagger-ui.html |

> The backend runs on Render's free plan. If the site has not been used for a while, the first request can take up to a minute while the server wakes up.

## Features

### Guests
- Browse the course catalog with a hero section and live statistics
- Search by title and filter by category, level, price and minimum rating
- Open a course page with its description, curriculum and student reviews

### Students
- Register and log in (JWT authentication)
- Enroll in courses
- Learn in a lesson player with a sidebar, YouTube videos and previous / next navigation
- Mark lessons as complete and follow the progress bar; a celebration screen appears at 100%
- "My Courses" page with progress for every enrolled course
- Rate and review courses they are enrolled in

### Teachers
- Teacher panel with personal statistics and a list of their courses
- Create courses with a live preview of the course card
- Add sections and lessons (text content and optional YouTube video)

### Admins
- Dashboard with platform statistics and users by role
- Users table with search, role filter, role change and delete (with confirmation)
- Create categories

## Tech stack

| Area | Technology |
|---|---|
| Framework | React 19, TypeScript, Vite |
| Styling | Tailwind CSS 4, daisyUI 5 (custom dark lilac theme) |
| State management | Redux Toolkit |
| API integration | RTK Query (caching, tags and automatic refetching) |
| Routing | React Router (protected and role-based routes) |
| Icons and font | lucide-react, Plus Jakarta Sans |
| Deployment | Vercel |

## Project structure

```
src/
  app/            Redux store, typed hooks, useDebounce
  components/     Layout, Navbar, Logo, ProgressBar, RatingStars, dialogs, 403 / 404 pages
  features/
    api/          apiSlice: all RTK Query endpoints
    auth/         authSlice, login and register pages, ProtectedRoute, GuestRoute
    courses/      catalog, filters, course page, curriculum, enrollment, reviews
    learning/     My Courses, lesson player, lesson completion
    teacher/      teacher panel, create course, manage sections and lessons
    admin/        admin dashboard, users table, categories
  types/          TypeScript types that match the backend DTOs
  utils/          API error helpers, formatting, video helpers
```

## Getting started

### Requirements
- Node.js 22 or newer
- The [backend](https://github.com/YagmurOrujova/lms-backend) running locally or a deployed backend URL

### Installation

```bash
git clone https://github.com/YagmurOrujova/lms-frontend.git
cd lms-frontend
npm install
```

Create a `.env` file in the project root (see `.env.example`):

```
VITE_API_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

The app opens at http://localhost:5173.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Environment variables

| Name | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API, without a trailing slash |

`.env` is not committed to Git. On Vercel the variable is set in **Project Settings → Environment Variables**.

## Deployment

The frontend is deployed on **Vercel** and redeploys automatically on every push to `main`. `vercel.json` rewrites all routes to `index.html` so that React Router pages also work after a page refresh.

## Security notes

- The JWT token is attached to every request by RTK Query (`Authorization: Bearer ...`).
- Role checks in the frontend only improve the user experience. **All permissions are enforced by the backend** (roles, course ownership, enrollment checks).
- When the backend returns `401`, the user is logged out automatically.

## Author

**Yagmur Orujova**: diploma project, 2026