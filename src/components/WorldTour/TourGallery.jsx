import styles from "./worldTour.module.css";

const TourGallery = ({ images }) => {
  return (
    <div className={styles.tourGallery}>
      {images.map((img) => (
        <div className={styles.galleryImage} key={img.src}>
          <img src={img.src} alt={img.alt} />
        </div>
      ))}
    </div>
  );
};

export default TourGallery;