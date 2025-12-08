// import '../../../../style.css'
import { Link } from 'react-router-dom'
import React  from 'react'
// import Icon from '/src/assests/img/virat kohli.jpg'
const ProfileIcon=({userProfile})=>{
  const Icon=userProfile.profilePic||'/src/assests/img/virat kohli.jpg';
  return(
    
    <div className="profile-icon-btn">
        <button>
          <img src={Icon} alt={userProfile.name} id="profile-icon" />
        </button>
      </div>
  )
}
export default ProfileIcon;