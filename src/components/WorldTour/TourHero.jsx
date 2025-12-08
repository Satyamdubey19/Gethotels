import styles from "./worldTour.module.css";

const TourHero = ({ destination, duration, location }) => {
  return (
    <section className={styles.tourHero}>
      <h1>{destination}</h1>
      <div className={styles.tourMeta}>
        <span>
          <i className="fa-solid fa-clock"></i> {duration}
        </span>
        <span>
          <i className="fa-solid fa-map-marker-alt"></i> {location}
        </span>
      </div>
    </section>
  );
};

export default TourHero;
