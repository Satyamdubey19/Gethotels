import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick"; 

const Brand = ({ brands }) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5, 
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="body-container">
      <div className="category" id="category-container">
        <div className="category-heading">
          <h1>Brands</h1>
          <p>Select from premium hotel brands worldwide</p>
        </div>

        <div className="category-slider">
          <Slider {...settings}>
            {brands.brandList.map((brand) => {
              return (
                <div key={brand.name}>
                  <Link to={`/brand/${brand.name}`} className="brand-card">
                    <img src={brand.imgSrc} alt={brand.alt} />
                    <div className="category-overlay"></div>
                    <span className="brand-name">{brand.name}</span>
                  </Link>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Brand;
