import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>CineScope</h1>
        </div>
        <nav className={styles.nav}>
          <a href="/" className={styles.navLink}>
            Home
          </a>
          <a href="/movies" className={styles.navLink}>
            Movies
          </a>
          <a href="/watchlist" className={styles.navLink}>
            Watchlist
          </a>
          <a href="/ratings" className={styles.navLink}>
            Ratings
          </a>
        </nav>
      </div>
    </header>
  );
}
