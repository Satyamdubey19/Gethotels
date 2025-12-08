import styles from "./worldTour.module.css";

const BookingSidebar = ({ price, onBookNow }) => {
  return (
    <div className={styles.bookingCard}>
      <h3>Starting from</h3>
      <p className={styles.price}>
        &#8377;{Number(price).toLocaleString("en-IN")}
      </p>
      <p className={styles.priceInfo}>per person</p>
      <button className={styles.bookNowBtn} onClick={onBookNow}>
        Book Now
      </button>
    </div>
  );
};

export default BookingSidebar;