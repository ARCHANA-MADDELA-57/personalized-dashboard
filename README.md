# Personalized Content Dashboard

A modern and responsive Personalized Content Dashboard built with React, Redux Toolkit, Tailwind CSS, and Framer Motion. The application aggregates content from multiple sources such as News, Movies, and Social Posts into a unified personalized feed.

## Live Demo

Add your deployed Vercel link here:

https://personalized-dashboard-seven-pi.vercel.app/

---

## Features

### Content Aggregation

* News Feed using NewsAPI
* Movies & TV Shows using TVMaze API
* Social Feed simulation

### Personalization

* Search across all content
* Category-based News Filtering
* Favorites Management
* Persistent User Preferences

### UI/UX Enhancements

* Responsive Design
* Dark/Light Theme
* Framer Motion Animations
* Loading Skeletons
* Error Handling UI
* Empty State UI
* Toast Notifications
* Modal Dialog for Full Content View

### Performance Optimizations

* Debounced Search
* Infinite Scrolling
* Optimized Redux State Management

### Interactive Features

* Drag & Drop Content Reordering
* Favorites Persistence using Local Storage
* Settings Management

### Testing

* Unit Testing using Vitest
* Integration Testing
* End-to-End Testing using Playwright

---

## Tech Stack

### Frontend

* React 19
* React Router DOM
* Redux Toolkit
* React Redux

### Styling

* Tailwind CSS
* Framer Motion
* React Icons

### API & Data

* Axios
* NewsAPI
* TVMaze API

### State Management

* Redux Toolkit
* Redux Persist (optional)

### Testing

* Vitest
* React Testing Library
* Playwright

---

## Project Structure

```txt
personalized-dashboard/
│
├── public/
│
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   │   ├── ContentCard.jsx
│   │   ├── Feed.jsx
│   │   ├── Header.jsx
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   └── CardSkeleton.jsx
│   │
│   ├── hooks/
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Favorites.jsx
│   │   ├── Trending.jsx
│   │   └── Settings.jsx
│   │
│   ├── redux/
│   │   ├── store.js
│   │   └── slices/
│   │
│   ├── services/
│   │   ├── newsApi.js
│   │   └── movieApi.js
│   │
│   ├── tests/
│   │   ├── Dashboard.test.jsx
│   │   ├── Header.test.jsx
│   │   └── favoritesSlice.test.js
│   │
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── tests/
│   ├── dashboard.spec.js
│   ├── favorites.spec.js
│   └── search.spec.js
│
├── .env
├── .env.example
├── package.json
├── vite.config.js
├── playwright.config.js
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/ARCHANA-MADDELA-57/personalized-dashboard.git

cd personalized-dashboard
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a `.env` file in the root directory.

```env
VITE_NEWS_API_KEY=your_news_api_key
```

### Start Development Server

```bash
npm run dev
```

Application will run on:

```txt
http://localhost:5173
```

---

## Build Project

```bash
npm run build
```

---

## Run Unit Tests

```bash
npm run test
```

Expected Output:

```txt
✓ All tests passed
```

---

## Run E2E Tests

```bash
npm run e2e
```

Expected Output:

```txt
3 passed
```

---

## User Flow

### Dashboard

* User lands on Dashboard
* News, Movies and Social Posts are loaded
* Infinite Scroll loads additional content

### Search

* User enters keywords
* Debounced Search filters content dynamically

### Favorites

* User clicks Heart Icon
* Content is added to Favorites
* Data persists using Local Storage

### Trending

* Displays top trending news content

### Settings

* Toggle Dark/Light Theme
* Manage News Categories
* View Dashboard Statistics
* Clear Favorites

### Drag & Drop

* Reorder dashboard cards interactively

---

## Redux Architecture

### Slices

#### newsSlice

Handles:

* News API Calls
* Loading State
* Error State

#### movieSlice

Handles:

* Movie API Data

#### socialSlice

Handles:

* Social Feed Data

#### favoritesSlice

Handles:

* Favorites Management
* Local Storage Persistence

#### searchSlice

Handles:

* Global Search Query

#### themeSlice

Handles:

* Dark/Light Theme

#### preferencesSlice

Handles:

* Category Preferences

---

## Performance Optimizations

* Debounced Search
* Infinite Scrolling
* Lazy Rendering
* Redux State Normalization
* Reduced Re-renders

---

## Error Handling

Implemented:

* API Failure UI
* Image Fallback Handling
* Empty Search Results
* No Favorites State
* Loading Skeletons

---

## Accessibility

* Semantic HTML
* Keyboard Accessible Controls
* Responsive Design
* High Contrast Theme Support

---

## Security

* API Keys stored in Environment Variables
* Sensitive Information excluded from GitHub
* Local Storage used for non-sensitive preferences only

---

## Future Improvements

* User Authentication
* Backend Integration
* User Profiles
* Real-time Notifications
* Personalized Recommendations
* AI-based Content Suggestions

---

## Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Trending

![Dashboard](screenshots/trending.png)

### Favorites

![Favorites](screenshots/favorites.png)

### Settings

![Settings](screenshots/settings.png)

### Mobile View

![Mobile](screenshots/mobile.png)

---

## Author

Maddela Archana

Frontend Developer

GitHub:
https://github.com/ARCHANA-MADDELA-57

LinkedIn:
https://www.linkedin.com/in/archana-maddela
