# CineScope - Movie Discovery Platform

## Project Setup Complete ✅

This is a React-based movie discovery platform built with modern web technologies.

### Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **State Management**: Context API
- **Charts**: Recharts
- **Icons**: React Icons
- **Notifications**: React Toastify
- **Animations**: Framer Motion
- **Styling**: CSS Modules + CSS Variables

### Project Structure

```
src/
├── api/              # TMDB API service
├── components/       # React components
│   ├── dashboard/    # Admin dashboard components
│   ├── layout/       # Header, Footer
│   ├── movies/       # Movie-related components
│   └── ui/           # Reusable UI components
├── context/          # React Context (Theme, UserData)
├── hooks/            # Custom React hooks
├── pages/            # Page components
├── styles/           # Global and variable styles
├── utils/            # Helper functions and storage utilities
└── App.jsx          # Main app component
```

### Getting Started

1. **Set Environment Variable**:
   Update .env with your TMDB API key:

   ```
   VITE_TMDB_API_KEY=your_api_key_here
   ```

2. **Run Development Server**:

   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

### Features (Implemented in STEP 1)

✅ Project structure and routing setup
✅ Theme Context (Dark/Light mode support)
✅ User Data Context (localStorage management)
✅ TMDB API service layer
✅ Reusable UI components (Header, Footer, Loader, MovieCard, ErrorBoundary)
✅ Global styles with CSS variables
✅ Page routing configured
✅ Development server running

### Next Steps (STEP 2)

- Implement movie listing and filtering
- Add search functionality
- Implement watchlist features
- Add rating system
- Build movie details page

### Available Routes

- `/` - Home
- `/movies` - Movies listing
- `/movie/:id` - Movie details
- `/search` - Search results
- `/watchlist` - Watchlist page
- `/ratings` - Ratings page
- `/lists` - Custom lists
- `/list/:id` - List details
- `/stats` - Statistics
- `/admin` - Admin dashboard

### API Documentation

Visit [TMDB API Docs](https://developers.themoviedb.org/3) for more information.
