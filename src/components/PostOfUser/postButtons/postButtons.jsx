import './../postReviews.css'

const PostButtons = ({ onNext, onPrev }) => {
  return (
    <div className="navigation">
      <button className="nav-btns" onClick={onPrev}>
        <i className="fa-solid fa-arrow-left"></i>
      </button>
      <button className="nav-btns" onClick={onNext}>
        <i className="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  )
}

export default PostButtons;