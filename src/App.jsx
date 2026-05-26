import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ThemeProvider } from "./context/ThemeContext";
import { UserDataProvider } from "./context/UserDataContext";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Pages
import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import SearchPage from "./pages/SearchPage";
import WatchlistPage from "./pages/WatchlistPage";
import RatingsPage from "./pages/RatingsPage";
import ListsPage from "./pages/ListsPage";
import ListDetailPage from "./pages/ListDetailPage";
import StatsPage from "./pages/StatsPage";
import AdminDashboard from "./pages/AdminDashboard";

import "./styles/global.css";
import "./App.css";

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <UserDataProvider>
          <BrowserRouter>
            <div className="app-layout">
              <Header />
              <main className="main-content">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/movies" element={<MoviesPage />} />
                  <Route path="/movie/:id" element={<MovieDetailsPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/watchlist" element={<WatchlistPage />} />
                  <Route path="/ratings" element={<RatingsPage />} />
                  <Route path="/lists" element={<ListsPage />} />
                  <Route path="/list/:id" element={<ListDetailPage />} />
                  <Route path="/stats" element={<StatsPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                </Routes>
              </main>
              <Footer />
            </div>
            <ToastContainer
              position="bottom-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="dark"
            />
          </BrowserRouter>
        </UserDataProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
