import { useEffect, useState } from "react";
import { movieApi } from "../api/tmdb";
import HeroSection from "../components/movies/HeroSection";
import MovieCarousel from "../components/movies/MovieCarousel";
import Loader from "../components/ui/Loader";

const HomePage = () => {
  const [data, setData] = useState({
    hero: null,
    nowPlaying: [],
    popular: [],
    topRated: [],
    upcoming: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [now, pop, top, up] = await Promise.all([
          movieApi.getNowPlaying(),
          movieApi.getPopular(),
          movieApi.getTopRated(),
          movieApi.getUpcoming(),
        ]);

        setData({
          hero: pop.data.results[Math.floor(Math.random() * 10)],
          nowPlaying: now.data.results,
          popular: pop.data.results,
          topRated: top.data.results,
          upcoming: up.data.results,
        });
      } catch (error) {
        console.error("Error loading homepage", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  if (loading) return <Loader />;

  return (
    <main style={{ backgroundColor: "#0F0F0F", minHeight: "100vh" }}>
      <HeroSection movie={data.hero} />
      <MovieCarousel title="Now Playing" movies={data.nowPlaying} />
      <MovieCarousel title="Most Popular" movies={data.popular} />
      <MovieCarousel title="Top Rated" movies={data.topRated} />
      <MovieCarousel title="Coming Soon" movies={data.upcoming} />
    </main>
  );
};

export default HomePage;
