import Header from "../Header/header";
import Footer from "../Footer/footer";
import "./profile.css";
import ProfileHeader from "./ProfileHeader";
import ProfileSummary from "./ProfileSummary";
import ProfileTabs from "./ProfileTabs";
import PersonalInfoForm from "./PersonalInfoForm";
import Preference from "./Preference";
import RecentStays from "./RecentStays";
import Settings from "./Settings";
import { useEffect, useState } from "react";
import { getCurrentUser, updateUser } from "../../api/profileapi";

const ProfilePage = ({ data }) => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(null);
  const [activeTab, setActiveTab] = useState("personal-info");
  useEffect(() => {
    getCurrentUser()
      .then((res) => {
        console.log("User Profile:", res.data);
        setUser(res.data);
        setEditedUser(res.data);
      })
      .catch((err) => {
        console.log("Error:", err);
      });
  }, []);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  const handleEditToggle = () => {
    if (!isEditing) {
      setEditedUser(user);
    }
    setIsEditing(!isEditing);
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  const handleSaveChanges = () => {
    const imageFile =
      editedUser.profileFile instanceof File ? editedUser.profileFile : null;

    const formData = new FormData();

    formData.append("firstName", editedUser.firstName);
    formData.append("lastName", editedUser.lastName);
    formData.append("phone", editedUser.phone);
    formData.append("address", editedUser.address || "");

    formData.append(
      "dateOfBirth",
      editedUser.dateOfBirth
        ? new Date(editedUser.dateOfBirth).toISOString()
        : ""
    );

    if (imageFile) {
      formData.append("profilePicture", imageFile);
    }

    updateUser(formData)
      .then((response) => {
        setUser(response.data);
        setEditedUser(response.data);
        setIsEditing(false);
      })
      .catch((err) => {
        console.error("Error saving profile:", err);
      });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const base64String = reader.result;

      setUser((prev) => ({
        ...prev,
        profilePic: base64String,
      }));

      setEditedUser((prev) => ({
        ...prev,
        profilePic: base64String,
        profileFile: file,
      }));
    };

    reader.readAsDataURL(file);
  };

  if (!user || !editedUser) {
    return (
      <>
        <Header headerData={data.header} />
        <main>
          <div className="body-container">
            <p>Loading profile...</p>
          </div>
        </main>
        <Footer footerData={data.footer} />
      </>
    );
  }

  return (
    <>
      <Header headerData={data.header} />
      <main>
        <ProfileHeader />

        <ProfileSummary
          user={user}
          isEditing={isEditing}
          onEditToggle={handleEditToggle}
          onSave={handleSaveChanges}
          onImageChange={handleImageChange}
        />

        <ProfileTabs activeTab={activeTab} onTabClick={handleTabClick} />
        <PersonalInfoForm
          user={editedUser}
          isEditing={isEditing}
          onInputChange={handleInputChange}
          activeTab={activeTab}
        />

        <Preference activeTab={activeTab} />

        <RecentStays activeTab={activeTab} />

        <Settings activeTab={activeTab} />
      </main>
      <Footer footerData={data.footer} />
    </>
  );
};
export default ProfilePage;
