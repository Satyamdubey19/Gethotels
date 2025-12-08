import styles from "./worldTour.module.css";

const IncludedStay = ({ stay }) => {
  return (
    <div className={styles.includedStayLayout}>
      <div className={styles.includedStayImage}>
        <img src={stay.image} alt={stay.name} />
      </div>
      <div className={styles.includedStayDetails}>
        <h3>{stay.name}</h3>
        <p>{stay.description}</p>
        <ul className={styles.amenitiesList}>
          {stay.amenities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default IncludedStay;