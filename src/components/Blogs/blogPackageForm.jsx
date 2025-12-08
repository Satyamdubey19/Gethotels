import styles from "./blog.module.css";

const BlogPackageForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    console.log("Form Data Submitted:", data);
    alert("Form saved ...");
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

        <button type="submit" className={styles.submitBtn}>
          Get Details
        </button>
      </form>
    </div>
  );
};

export default BlogPackageForm;
