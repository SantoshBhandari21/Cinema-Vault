import styles from "./CastList.module.css";

const CastList = ({ cast }) => {
  return (
    <div className={styles.castContainer}>
      {cast.map((actor) => (
        <div key={actor.id} className={styles.actorCard}>
          <img
            src={
              actor.profile_path
                ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                : "/placeholder-actor.png"
            }
            alt={actor.name}
          />
          <p className={styles.actorName}>{actor.name}</p>
          <p className={styles.characterName}>{actor.character}</p>
        </div>
      ))}
    </div>
  );
};

export default CastList;
