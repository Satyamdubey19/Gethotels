import React, { useEffect, useState } from "react";

const ImageGallery = ({ data }) => {
  const hotel = data;
  const imageUrls = hotel?.galleryImages || [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [sliderIndex, setSliderIndex] = useState(0);

  useEffect(() => {
    const handleKey = (e) => {
      if (!isModalOpen) return;
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % imageUrls.length);
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex(
          (prev) => (prev - 1 + imageUrls.length) % imageUrls.length
        );
      }
      if (e.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKey);
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen, imageUrls.length]);

  if (imageUrls.length === 0) {
    return null;
  }

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const showNextModalImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imageUrls.length);
  };
  const showPrevModalImage = (e) => {
    e.stopPropagation();
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + imageUrls.length) % imageUrls.length
    );
  };

  const showNextSliderImage = (e) => {
    e.stopPropagation();
    setSliderIndex((prev) => (prev + 1) % imageUrls.length);
  };
  const showPrevSliderImage = (e) => {
    e.stopPropagation();
    setSliderIndex((prev) => (prev - 1 + imageUrls.length) % imageUrls.length);
  };

  return (
    <section className="dp-gallery-section">
      <div className="dp-body">
        <div className="dp-gallery-grid" id="gallery-grid">
          {imageUrls.map((img, index) => (
            <div
              className="dp-gallery-item"
              id={`sav${index + 1}`}
              key={index}
              onClick={() => openModal(index)}
            >
              <img src={img} alt={`${hotel.name} view ${index + 1}`} />
            </div>
          ))}
        </div>

        <div className="dp-gallery-slider">
          <button
            className="dp-slider-button"
            id="prev-slide-btn"
            onClick={showPrevSliderImage}
          >
            &lt;
          </button>
          <div
            className="dp-gallery-item"
            onClick={() => openModal(sliderIndex)}
          >
            <img
              src={imageUrls[sliderIndex]}
              alt={`${hotel.name} view ${sliderIndex + 1}`}
            />
          </div>
          <button
            className="dp-slider-button"
            id="next-slide-btn"
            onClick={showNextSliderImage}
          >
            &gt;
          </button>
        </div>
      </div>

      {/* 3. Pop-up Modal (for all screen sizes) */}
      {isModalOpen && (
        <div id="gallery-modal" onClick={closeModal}>
          <div className="dp-img-modal-container">
            <button
              className="dp-modal-btn"
              id="prev-btn"
              onClick={showPrevModalImage}
            >
              &lt;
            </button>
            <div
              className="dp-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                id="modal-img"
                src={imageUrls[currentIndex]}
                alt="Enlarged hotel view"
              />
            </div>
            <button
              className="dp-modal-btn"
              id="next-btn"
              onClick={showNextModalImage}
            >
              &gt;
            </button>
            <button className="dp-modal-close-btn" onClick={closeModal}>
              &times;
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ImageGallery;
