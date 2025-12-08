
import {Link} from 'react-router-dom'


const TripFinder=()=>{
  return(
     <Link to="/moodQuiz" id="trip-finder-container">
        <span className="trip-finder-button">
          <i className="fa-solid fa-wand-magic-sparkles"></i>
          <span className="tooltip-text">Trip Finder</span>
        </span>
      </Link>
  )
}
export default TripFinder;