# Habit Tracker

A clean, responsive React + Redux web app for organizing daily habits and tracking your progress across the past 7 days.

**Live Demo:** https://habit-tracker8.netlify.app/

## Features

- **Detail View (`/`)** — See all habits at a glance with daily duration, scheduled time, total habit count, and daily goal minutes.
- **Weekly View (`/week`)** — Review the last 7 days for every habit with completion counts and today highlighted.
- **Interactive Status Toggle** — Click any day card to cycle between **Pending**, **Done**, and **Missed** with instant visual feedback and preserved in-session state.
- **Add & Delete Habits** — Create new habits from `/add-habit` with validation and toast feedback, or remove habits from either Detail View or Weekly View.
- **Responsive Design** — Adapts cleanly from desktop to mobile viewports.

## Tech Stack

- **React 18**
- **Redux** & **React Redux** (with `redux-thunk`)
- **React Router v6**
- **Custom CSS** (responsive grid/flex layout, CSS variables, inline SVG icons)

## Getting Started

### Prerequisites

- Node.js (v16 or newer recommended)
- npm

### Installation

```bash
git clone https://github.com/Basudev008/habit-tracker.git
cd habit-tracker
npm install
```

### Running Locally

```bash
npm start
```

Opens the app at [http://localhost:3000](http://localhost:3000). The page reloads automatically on edits.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the development server at `http://localhost:3000` |
| `npm run build` | Creates an optimized production build in the `build/` folder |
| `npm test` | Launches the test runner in interactive watch mode |

## Project Structure

```text
habit-tracker/
├── public/
│   ├── favicon.svg       # Vector tab icon
│   ├── favicon.ico       # Multi-size fallback favicon
│   ├── logo192.png       # App icon (192×192)
│   ├── logo512.png       # App icon (512×512)
│   ├── index.html        # Page title, favicon links, and metadata
│   └── manifest.json     # Web app manifest
└── src/
    ├── actions/
    │   └── index.js      # Redux action creators
    ├── reducers/
    │   └── index.js      # Redux reducer and initial habit state
    ├── components/
    │   ├── App.js        # Router setup and layout shell
    │   ├── Navbar.js     # Header, brand mark, navigation, and toast banner
    │   ├── DetailView.js # Daily habit list and summary stats
    │   ├── Habit.js      # Individual habit row
    │   ├── AddHabit.js   # Form for adding new habits
    │   ├── WeeklyView.js # 7-day habit overview and legend
    │   ├── WeeklyHabit.js# Weekly card for a single habit
    │   └── WeekDate.js   # Interactive day status button
    ├── index.css         # Theme tokens, layout, and component styles
    └── index.js          # App entry point and Redux store
```

## Notes

- Habit data is currently stored in Redux state in memory (pre-seeded with sample habits: *WorkOut*, *Reading*, and *Sports*). Refreshing the browser resets the state to the defaults.
