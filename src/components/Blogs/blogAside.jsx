import styles from "./blog.module.css";

const BlogPackageForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const tourData = Object.fromEntries(formData.entries());

    try {
      // const users = JSON.parse(localStorage.getItem("users")) || {};
      // const user = users.find((u) => u.isUserLoggedIn === true);
      // console.log(user);

      // user.tourPackage = tourData;

      // localStorage.setItem("users", JSON.stringify(user));

      // alert("Saved in local Storage.");
      const users = JSON.parse(localStorage.getItem("users")) || {};
      const user = users.find((u) => u.isUserLoggedIn === true);
      console.log(user);

      user.tourPackage = tourData;

      localStorage.setItem("users", JSON.stringify(users));

      alert("Saved in local Storage.");
    } catch (error) {
      console.error("Error while saving in localStorage:", error);
      alert("Failed to save.");
    }
  };

  return (
    <div className={styles.tourPackageForm}>
      <h2>Plan Your Trip</h2>
      <form
        onSubmit={handleSubmit}
        className={styles.tourForm}
        id="tour-form-id"
      >
        <div className={styles.formGroup}>
          <label htmlFor="date">Preferred Start Date:</label>
          <input type="date" id="date" name="trip_date" required />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="adults">Adults:</label>
            <input
              type="number"
              id="adults"
              name="adults"
              defaultValue="2"
              min="1"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="children">Children:</label>
            <input
              type="number"
              id="children"
              name="children"
              defaultValue="0"
              min="0"
            />
          </div>
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="days">Days:</label>
          <input
            type="number"
            id="days"
            name="days"
            defaultValue="5"
            min="1"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Your Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Your booking details"
            required
          />
        </div>

        <button type="submit" id="form-btn">
          Get Details
        </button>
      </form>
    </div>
  );
};

export default BlogPackageForm;
