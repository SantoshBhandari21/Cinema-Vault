import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import MovieCard from "../ui/MovieCard";
import styles from "./MovieCarousel.module.css";

const MovieCarousel = ({ title, movies }) => {
  const scrollRef = useRef(null);

  // Helper function to scroll the container
  const scroll = (direction) => {
    const { current } = scrollRef;
    const scrollAmount = 600; // Adjust based on card width
    if (direction === "left") {
      current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className={styles.carouselContainer}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.controls}>
          <button onClick={() => scroll("left")} className={styles.arrowBtn}>
            <FaChevronLeft />
          </button>
          <button onClick={() => scroll("right")} className={styles.arrowBtn}>
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className={styles.scrollWrapper} ref={scrollRef}>
        {movies?.map((movie) => (
          <div key={movie.id} className={styles.cardItem}>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieCarousel;
