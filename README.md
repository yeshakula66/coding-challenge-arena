# 🏟️ Coding Challenge Arena

A React + Vite coding practice platform where users can browse challenges,
view problem statements, submit answers, reveal solutions, track solved
problems, and view a leaderboard.

## ✨ Features

- 15 coding challenges across Arrays, Strings, Searching, Sorting, and DP
- Controlled forms (Login, Submission) with validation
- Uncontrolled quick-search bar using `useRef`
- Container / Presenter component architecture
- Global Error Boundary with fallback UI
- localStorage persistence (user, solved challenges, score, theme)
- Context API for Auth, Challenges, and Theme (global / lifted / derived / colocated state)
- React Router: public, nested, dynamic (`/challenge/:id`), and protected routes
- Dark / light mode toggle
- Leaderboard, progress tracker, and statistics dashboard
- Search & filter by difficulty/category
- Unit tests (Vitest + React Testing Library) and an integration test

## 📁 Folder Structure

```
src/
├── components/      # Presenter (dumb) components + forms
├── containers/       # Smart components: fetching + business logic
├── contexts/         # AuthContext, ChallengeContext, ThemeContext
├── routes/           # ProtectedRoute
├── pages/             # Route-level pages
├── hooks/             # useLocalStorage
├── data/              # challenges.json, leaderboard.json
├── tests/             # Unit + integration tests
├── utils/             # validation helpers
├── services/          # simulated API layer
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`.

### Run Tests

```bash
npm run test
```

### Build for Production

```bash
npm run build
npm run preview
```

## ☁️ Deployment

### Netlify

1. Push this repo to GitHub.
2. In Netlify, "Add new site" → "Import an existing project" → select the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

### Vercel

1. Push this repo to GitHub.
2. In Vercel, "New Project" → import the repo.
3. Framework preset: Vite.
4. Build command: `npm run build`, Output directory: `dist`.
5. Deploy.

### GitHub Pages (optional)

```bash
npm run build
# then push the dist/ folder using gh-pages or your preferred workflow
```

## 🔑 Demo Login

Any email + a password of 6+ characters will work — this is a front-end-only
demo (no real backend), so authentication state is simulated and stored in
localStorage.
