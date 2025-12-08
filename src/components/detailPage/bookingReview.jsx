import GuestReview from "./GuestReview";

const BookingReview = ({ data }) => {
  const hotel = data;

  return (
    <section className="dp-booking-review-section">
      <div className="dp-body">
        <div className="dp-booking-review-content">
          <div className="dp-card dp-side-card">
            <h5 className="dp-section-title">Highlights</h5>

            <div className="dp-para">
              <p>Perfect for a 1-night stay!</p>
            </div>
            <div className="dp-highlights-info">
              <i className="fi fi-tr-marker"></i>
              <p>Top Location: Highly rated by recent guests (9.7)</p>
            </div>
            <div className="dp-highlights-info">
              <i className="fi fi-tr-bed-empty"></i>
              <p>
                Want a great night's sleep? This hotel was highly-rated for its
                very comfy beds
              </p>
            </div>
            <div className="dp-reserve">
              <a className="dp-book-btn" href="#available-form">
                Reserve
              </a>
            </div>
            <div className="dp-reserve">
              <button className="dp-wishlist-btn" data-type="text-button">
                <i className="fa-solid fa-bookmark"></i> Save
              </button>
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <GuestReview data={hotel} />
          </div>
        </div>
      </div>
    </section>
  );
};
export default BookingReview;
