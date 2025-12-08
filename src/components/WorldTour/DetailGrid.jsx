import styles from "./worldTour.module.css";

const DetailGrid = ({ items }) => {
  return (
    <div className={styles.detailGrid}>
      {items.map((item) => (
        <div className={styles.detailCard} key={item.name}>
          <img src={item.image} alt={item.name} />
          <div className={styles.detailCardContent}>
            <h4>{item.name}</h4>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DetailGrid;
