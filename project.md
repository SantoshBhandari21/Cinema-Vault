REACT FRONTEND PROJECT SPECIFICATION
Movie Discovery Website
PROJECT OVERVIEW
Project Name: CineScope - Movie Discovery Platform
Duration: 3-4 Weeks
Technologies: React.js, TMDB API (public), Chart.js/Recharts, LocalStorage
PROJECT OBJECTIVES
Create a modern movie discovery website using only frontend technologies. All data will come from the
free TMDB API, and user data will be stored in the browser's LocalStorage. No backend development
required.
PHASE 1: PUBLIC MOVIE WEBSITE (Week 1-2)
Requirements:
Homepage
• Hero Section with featured movie of the day (random from popular)
• Now Playing movies carousel/slider (horizontal scroll)
• Popular Movies grid (6-8 movies)
• Top Rated movies section
• Upcoming Releases section with release dates
• Genre Filters as clickable chips/badges
• Search bar in header with autocomplete
Movie Listing Page
• All Movies page with "Load More" button or infinite scroll
• Filter sidebar with:
o Genre checkboxes (fetched from API)
o Year range slider (1990-2024)
o Rating filter (1-10 stars)
o Language dropdown
• Sort dropdown (Popularity, Rating, Release Date)
• Movie card design with:
o Poster image (with fallback placeholder)
o Title and year
o Rating with star icons
o Favorite icon (heart) - stored in localStorage
Movie Details Page
• Large backdrop image with overlay
• Movie title and tagline
• Release date and runtime
• User rating (from API) and vote count
• Genre badges
• Synopsis/overview
• Cast section (scrollable row of actor photos)
• Trailers/videos section (embedded YouTube)
• Similar movie recommendations (grid)
• User rating section (star rating saved to localStorage)
• "Add to Watchlist" button (saved to localStorage)
User Features (Frontend Only - LocalStorage)
• Watchlist Page:
o Grid of saved movies
o Remove from watchlist
o Mark as watched
• Rated Movies Page:
o Movies user has rated
o Display user's rating
• Review/Notes:
o Add personal notes to movies
o Store in localStorage
Navigation
• Logo and site name
• Navigation links: Home, Movies, My Watchlist, My Ratings
• Search bar (collapsible on mobile)
• Mobile responsive hamburger menu
• Active link highlighting
Footer
• About the project
• TMDB attribution (required by API terms)
• Social media links (dummy links)
• Year and copyright
PHASE 2: ADMIN DASHBOARD (Week 2-3)
Requirements:
Accessing Admin Area
• Secret link: /admin or click logo 5 times
• No actual authentication (frontend only demo)
• Simple password modal with hardcoded "admin123"
Dashboard Overview
• Key Metrics Cards (calculated from API data):
o Total movies in database (from API counts)
o Total genres available
o Average rating across popular movies
o Your watchlist count (from localStorage)
• Analytics Charts:
o Movies by genre (pie chart using API data)
o Rating distribution (bar chart from API)
o Popular movies this week (horizontal bar chart)
o Your activity (movies watched/rated)
Movie Management (LocalStorage Based)
• Movies You've Interacted With table:
o Poster thumbnail
o Title
o Your rating
o In watchlist? (Yes/No)
o Personal notes
o Actions (Edit Notes, Remove Rating)
Stats & Insights
• Your Movie Statistics:
o Total movies in watchlist
o Total movies rated
o Average of your ratings
o Favorite genre (based on your watchlist)
o Most rated year
• Genre Breakdown:
o Pie chart of genres in your watchlist
o Bar chart of your ratings by genre
Favorites & Lists
• Create Custom Lists (saved to localStorage):
o "Favorite Action Movies"
o "Movies to Watch This Weekend"
o Custom name and description
o Add/remove movies
o Shareable link (not actual sharing, just demo)
Settings (LocalStorage)
• Clear all localStorage data
• Export your data as JSON
• Default filters preference
• Theme preference (light/dark mode)
• Items per page preference
PHASE 3: API INTEGRATION (Week 3)
TMDB API (The Movie Database)
Get your free API key: https://www.themoviedb.org/settings/api
Required API Endpoints
// All endpoints are public and free with API key
// Movie Lists
GET /movie/popular // Get popular movies
GET /movie/top_rated // Get top rated movies
GET /movie/now_playing // Get now playing
GET /movie/upcoming // Get upcoming movies
// Single Movie Data
GET /movie/{movie_id} // Get movie details
GET /movie/{movie_id}/credits // Get cast and crew
GET /movie/{movie_id}/videos // Get trailers
GET /movie/{movie_id}/similar // Get similar movies
GET /movie/{movie_id}/images // Get additional images
// Search & Discovery
GET /search/movie // Search movies
GET /genre/movie/list // Get all genres
GET /discover/movie // Advanced filtering
// Configuration
GET /configuration // Get image base URLs
API Integration Tasks

1. Setup API Service
   // api/tmdb.js
   const API_KEY = 'your_api_key_here';
   const BASE_URL = 'https://api.themoviedb.org/3';
   const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';
2. Image Handling
   o Use different sizes for different components
   o Poster sizes: w92, w154, w185, w342, w500, w780
   o Backdrop sizes: w300, w780, w1280
   o Fallback image for missing posters
3. Data Fetching Strategy
   o Use React Query or useEffect with loading states
   o Implement debounced search
   o Cache API responses in memory
   o Handle rate limiting (50 requests/second)
   PHASE 4: LOCALSTORAGE FEATURES (Week 3-4)
   LocalStorage Structure
   // Data stored in browser's localStorage
   {
   "watchlist": [
   {
   "id": 123,
   "title": "Inception",
   "poster": "/poster_path.jpg",
   "addedAt": "2024-01-15T10:30:00Z",
   "watched": false
   }
   ],
   "ratings": [
   {
   "movieId": 123,
   "rating": 8.5,
   "review": "Amazing movie!",
   "ratedAt": "2024-01-15T10:30:00Z"
   }
   ],
   "customLists": [
   {
   "id": "list1",
   "name": "Favorite Nolan Movies",
   "description": "Best director ever",
   "movies": [123, 456, 789]
   }
   ],
   "notes": [
   {
   "movieId": 123,
   "note": "Watch again with family"
   }
   ],
   "preferences": {
   "theme": "dark",
   "defaultFilter": "popular",
   "itemsPerPage": 20
   }
   }
   LocalStorage Utility Functions
   // utils/storage.js
   export const storage = {
   // Watchlist functions
   getWatchlist: () => JSON.parse(localStorage.getItem('watchlist')) || [],
   addToWatchlist: (movie) => { ... },
   removeFromWatchlist: (movieId) => { ... },
   toggleWatched: (movieId) => { ... },

// Rating functions
getRatings: () => JSON.parse(localStorage.getItem('ratings')) || [],
addRating: (movieId, rating, review) => { ... },
updateRating: (movieId, rating) => { ... },
deleteRating: (movieId) => { ... },

// List functions
getLists: () => JSON.parse(localStorage.getItem('customLists')) || [],
createList: (name, description) => { ... },
addMovieToList: (listId, movieId) => { ... },

// Notes functions
getNotes: () => JSON.parse(localStorage.getItem('notes')) || [],
saveNote: (movieId, note) => { ... },

// Export/Import
exportData: () => { ... },
importData: (data) => { ... },
clearAll: () => { ... }
};
FINAL DELIVERABLES
Required Pages
Page Route Description
Home / Hero section, movie carousels, genre chips
Movies /movies All movies with filters and sorting
Movie Details /movie/:id Full movie info, cast, trailers
Search /search?q=query Search results page
Watchlist /watchlist User's saved movies (localStorage)
My Ratings /ratings Movies user has rated
Custom Lists /lists User-created movie lists
List Detail /list/:id Movies in a specific list
Admin Dashboard /admin Stats and management (localStorage)
Stats /stats Personal movie statistics
Components to Build
Common Components:
├── Header.jsx - Navigation and search
├── Footer.jsx - Site footer with links
├── MovieCard.jsx - Reusable movie card
├── RatingStars.jsx - Star rating component
├── Loader.jsx - Loading spinner
├── ErrorBoundary.jsx - Error handling
├── GenreChips.jsx - Clickable genre filters
└── Pagination.jsx - Page navigation
Feature Components:
├── HeroSection.jsx - Featured movie
├── MovieCarousel.jsx - Horizontal scroll
├── FilterSidebar.jsx - Filter options
├── CastList.jsx - Scrollable cast
├── TrailerModal.jsx - YouTube trailer
├── WatchlistButton.jsx - Add/remove
└── RatingModal.jsx - Rate movie form
Dashboard Components:
├── MetricCard.jsx - Stats card
├── ActivityChart.jsx - Charts
├── DataTable.jsx - Movie list table
└── ListManager.jsx - Custom lists
DESIGN REQUIREMENTS
Color Scheme (Movie Theme)
text
Option 1: Dark Theme (Cinema Style)

- Background: #0F0F0F (Near Black)
- Surface: #1E1E1E (Dark Gray)
- Primary: #E50914 (Netflix Red)
- Secondary: #032541 (TMDB Blue)
- Accent: #FFD700 (Gold)
- Text: #FFFFFF (White)
- Text Secondary: #B0B0B0 (Light Gray)
  Option 2: Light Theme (Clean)
- Background: #F5F5F5 (Light Gray)
- Surface: #FFFFFF (White)
- Primary: #E50914 (Red)
- Secondary: #01B4E4 (Light Blue)
- Accent: #F5C518 (IMDb Yellow)
- Text: #191919 (Dark Gray)
- Text Secondary: #6B7280 (Medium Gray)
  Typography
  /_ Recommended Google Fonts _/
  Headings: 'Montserrat', sans-serif; (700 Bold)
  Movie Titles: 'Poppins', sans-serif; (600 Semi-bold)
  Body: 'Inter', sans-serif; (400 Regular)
  Accents: 'Oswald', sans-serif; (500 Medium)
  UI Components Style
  Movie Card:
  • Width: 180px (mobile), 200px (desktop)
  • Poster image with border-radius: 8px
  • Hover effect: scale 1.05, shadow
  • Rating badge in top-right corner
  • Title in bold, year below
  • Favorite icon (heart) on hover
  Buttons:
  • Primary: Red background, white text
  • Secondary: Outlined, transparent
  • Icon buttons: Circular, subtle background on hover
  Navigation:
  • Sticky header on scroll
  • Search bar expands on focus
  • Mobile: Hamburger menu with slide-out
  TECHNICAL REQUIREMENTS
  Must Use
  • React with functional components
  • React Hooks (useState, useEffect, useContext, useMemo, useCallback)
  • React Router v6 for navigation
  • Axios or Fetch for API calls
  • Context API for global state (theme, user data)
  • LocalStorage for persistence
  • CSS Modules or Tailwind CSS for styling
  • React Icons for icon sets
  Recommended Libraries
  • React Query - For API data caching
  • React Hook Form - For forms
  • Recharts - For statistics charts
  • React Slick - For carousels
  • React Lazy Load - For images
  • React Toastify - For notifications
  • Framer Motion - For animations (optional)
  PROJECT STRUCTURE
  cinemascope-frontend/
  ├── public/
  │ ├── index.html
  │ ├── favicon.ico
  │ └── placeholder-images/
  ├── src/
  │ ├── api/
  │ │ └── tmdb.js // All API calls
  │ ├── components/
  │ │ ├── layout/
  │ │ │ ├── Header.jsx
  │ │ │ └── Footer.jsx
  │ │ ├── movies/
  │ │ │ ├── MovieCard.jsx
  │ │ │ ├── MovieGrid.jsx
  │ │ │ ├── MovieCarousel.jsx
  │ │ │ └── MovieFilters.jsx
  │ │ ├── ui/
  │ │ │ ├── Button.jsx
  │ │ │ ├── RatingStars.jsx
  │ │ │ ├── Loader.jsx
  │ │ │ └── ErrorMessage.jsx
  │ │ └── dashboard/
  │ │ ├── MetricCard.jsx
  │ │ ├── Chart.jsx
  │ │ └── DataTable.jsx
  │ ├── context/
  │ │ ├── ThemeContext.jsx
  │ │ └── UserDataContext.jsx // localStorage data
  │ ├── hooks/
  │ │ ├── useMovies.js
  │ │ ├── useLocalStorage.js
  │ │ └── useFilters.js
  │ ├── pages/
  │ │ ├── HomePage.jsx
  │ │ ├── MoviesPage.jsx
  │ │ ├── MovieDetailsPage.jsx
  │ │ ├── SearchPage.jsx
  │ │ ├── WatchlistPage.jsx
  │ │ ├── RatingsPage.jsx
  │ │ ├── ListsPage.jsx
  │ │ ├── StatsPage.jsx
  │ │ └── AdminDashboard.jsx
  │ ├── utils/
  │ │ ├── storage.js // localStorage functions
  │ │ ├── helpers.js // Utility functions
  │ │ └── constants.js // API keys, config
  │ ├── styles/
  │ │ ├── global.css
  │ │ └── variables.css
  │ ├── App.jsx
  │ └── index.js
  ├── .env // API keys here
  ├── .gitignore
  ├── package.json
  └── README.md
  WEEK-BY-WEEK DELIVERABLES
  Week 1: Foundation & Movie Browsing
  • Project setup with Create React App or Vite
  • TMDB API key obtained and tested
  • API service layer created
  • Basic layout (Header, Footer) implemented
  • Homepage with movie carousels
  • Movie card component
  • Movie details page with basic info
  • Responsive navigation
  Week 2: Features & User Interaction
  • Search functionality with debouncing
  • Filter sidebar (genres, year, rating)
  • Sort dropdown
  • Cast and trailers on movie page
  • Similar movies section
  • Add to watchlist (localStorage)
  • Rating movies (localStorage)
  • Watchlist page
  Week 3: Dashboard & Advanced Features
  • Admin dashboard layout
  • Metrics cards with API data
  • Charts with Recharts
  • Personal statistics page
  • Custom lists feature
  • Personal notes on movies
  • Dark/light mode toggle
  • Export/import localStorage data
  Week 4: Polish & Deployment
  • All pages completed
  • Loading states and skeletons
  • Error boundaries and messages
  • Responsive design on all devices
  • Performance optimization
  • Deploy to Vercel/Netlify
  • README with setup instructions
  • Final presentation ready
  EVALUATION CHECKLIST
  Functionality (40%)
  • All API calls work correctly
  • Search and filters work properly
  • Watchlist saves to localStorage
  • Ratings persist after refresh
  • Custom lists can be created
  • Charts display correct data
  • Mobile menu works
  • No broken links
  Code Quality (25%)
  • Components are reusable
  • Proper naming conventions
  • Comments for complex logic
  • No console errors
  • Error handling implemented
  • Code is formatted consistently
  UI/UX Design (20%)
  • Professional looking design
  • Consistent styling throughout
  • Responsive on all screen sizes
  • Loading states visible
  • Smooth transitions/animations
  • Intuitive navigation
  Creativity (15%)
  • Unique design touches
  • Additional features beyond requirements
  • Creative use of localStorage
  • Interesting data visualizations
  • Smooth user experience
  STRETCH GOALS (Optional)
  • Infinite scroll instead of pagination
  • Drag and drop for custom lists
  • Movie comparisons (side by side)
  • Random movie picker (feeling lucky)
  • Movie trivia quiz using API data
  • Release countdown for upcoming movies
  • Movie recommendations based on ratings
  • Social sharing (copy link)
  • Keyboard shortcuts (like 's' for search)
  • Movie timeline by release year
  • Actor filmography pages
  • Similar taste finder (compare with other users' localStorage)
  COMMON PITFALLS TO AVOID

1. API Key Exposure: Use environment variables, never commit .env file
2. Missing Images: Always have fallback images
3. LocalStorage Limits: Max 5-10MB, don't store too much
4. Performance: Lazy load images, virtualize long lists
5. Mobile Responsiveness: Test on real devices, not just browser tools
6. Loading States: Always show something while fetching
   RESOURCES
   API Documentation
   • TMDB API Docs: https://developers.themoviedb.org/3
   • Get API Key: https://www.themoviedb.org/settings/api
   • API Terms: https://www.themoviedb.org/terms-of-use
   Free Hosting
   • Vercel: https://vercel.com (Recommended for React)
   • Netlify: https://netlify.com
   • GitHub Pages: https://pages.github.com
   Icons & Images
   • React Icons: https://react-icons.github.io/react-icons
   • Placeholder Posters: https://via.placeholder.com/300x450
   • Hero Patterns: https://heropatterns.com (backgrounds)
   Inspiration
   • IMDb: https://www.imdb.com
   • Letterboxd: https://letterboxd.com
   • TMDB Website: https://www.themoviedb.org
   • Dribbble: https://dribbble.com/tags/movie_app
   FINAL NOTES
   This project is completely frontend-only:
   • All movie data from free TMDB API
   • All user data stored in browser's localStorage
   • No backend, no database, no authentication needed
   • Can be deployed to any static hosting
   • Works offline for previously loaded data
   • Perfect for portfolio demonstration
   Remember: Always give attribution to TMDB as required by their API terms of service.
