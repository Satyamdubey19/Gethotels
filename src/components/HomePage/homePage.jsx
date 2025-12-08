import "../../style.css";
import Header from '../../components/Header/header.jsx'
import Preloader from '../../components/HomePage/Preloader/Preloader.jsx';
import Footer from '../../components/Footer/footer.jsx'
import Slideshow from '../../components/HomePage/HeroSlidesSection/slideshow.jsx';
import SearchSection from '../SearchSection/searchSection.jsx';
import TripFinder from '../../components/HomePage/TripFinder/tripFinder.jsx';
import Brand from '../../components/HomePage/Brands/brand.jsx';
import PopularHotels from '../../components/HomePage/PopularHotels/popularHotels.jsx';
import HolidayPackage from '../../components/HomePage/HolidayPackage/holidayPackage.jsx';
import TourSlider from '../../components/HomePage/TourSlider/tourSlider.jsx';
import BlogsContainer from "./Blogs/BlogsContainer.jsx";
import PopularDestination from '../../components/HomePage/PopularDestination/popularDestination.jsx';
import Facts from '../../components/HomePage/Facts/facts.jsx';
 

const HomePage=({data})=>{
  return(
    <div className="body-wrapper">
     <Preloader src={data.preloader.image.src} />
      <Header headerData={data.header} />
        <Slideshow slides={data.slideshow.slides} />
        <SearchSection />
        <TripFinder />
        <HolidayPackage holidayPackages={data.holidayPackages} />
        <Brand brands={data.brands} />
        <PopularHotels destination={data.popularHotels} />
        <TourSlider slides={data.tourPackages} />
        <BlogsContainer  />
        <PopularDestination destination={data.popularDestinations} />
        <Facts facts={data.facts} />
      <Footer footerData={data.footer} />
    </div>
  )
}

export default HomePage;