

const UserInfo = ({ userProfile }) => {
  return (
    <div className="user-info">
      <div className="avatar">
        <img
          src={userProfile.profilePic}
          alt="profile"
          className="profile-image" 
          id="profile-picture"
        />
      </div>
      <div className="details" id="profile-details">
        <strong>{userProfile.name}</strong>
        <span>{userProfile.email}</span>
      </div>
    </div>
  );
};
export default UserInfo;
