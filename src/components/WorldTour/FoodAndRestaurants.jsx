import styles from "./worldTour.module.css";

const FoodAndRestaurants = ({ data }) => {
  return (
    <div className={styles.foodLayout}>
      <div className={styles.foodColumn}>
        <h3>Must-Try Local Foods</h3>
        <ul className={styles.cuisineList}>
          {data.localCuisine.map((item) => (
            <li className={styles.cuisineItem} key={item.name}>
              <strong>{item.name}</strong>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.foodColumn}>
        <h3>Recommended Restaurants</h3>
        <ul className={styles.restaurantList}>
          {data.recommendedRestaurants.map((item) => (
            <li className={styles.restaurantItem} key={item.name}>
              <strong>{item.name}</strong>
              <p>{item.specialty}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FoodAndRestaurants;
