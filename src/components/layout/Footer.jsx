import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h3>About CineScope</h3>
            <p>
              Discover movies, rate them, and build your personal watchlist.
              Powered by TMDB API.
            </p>
          </div>

          <div className={styles.section}>
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="/movies">Browse Movies</a>
              </li>
              <li>
                <a href="/watchlist">My Watchlist</a>
              </li>
              <li>
                <a href="/ratings">My Ratings</a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h3>Attribution</h3>
            <p>
              Data provided by{" "}
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                The Movie Database (TMDB)
              </a>
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} CineScope. All rights reserved.</p>
          <p>
            Made with <span className={styles.heart}>♥</span> for movie lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
