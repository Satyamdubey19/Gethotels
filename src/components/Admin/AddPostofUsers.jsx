import React, { useState } from "react";
import "./AddHotel.css";
import { uploadUserPostImage } from "../../api/addUserPost";

const AddUserPost = ({ onSave, item }) => {
  const [form, setForm] = useState({
    imageUrl: item?.imageUrl || "",
    tripInfo: item?.tripInfo || "",
    description: item?.description || "",
    userEmail: item?.userEmail || "",
  });

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let imageUrl = form.imageUrl;

    if (file) {
      try {
        setUploading(true);
        const res = await uploadUserPostImage(file);
        imageUrl = res.data.url; // returned cloudinary link
      } catch (err) {
        console.error("Image upload failed", err);
        alert("Image upload failed!");
        return;
      } finally {
        setUploading(false);
      }
    }

    onSave({ ...form, imageUrl });
  };

  return (
    <form className="add-hotel-pro" onSubmit={handleSubmit}>
      <h2 className="title">Add User Trip Post</h2>

      <label>Upload Image</label>
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {(file || form.imageUrl) && (
        <img
          src={file ? URL.createObjectURL(file) : form.imageUrl}
          alt="preview"
          style={{
            width: "120px",
            marginTop: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
      )}

      <input
        type="text"
        name="tripInfo"
        placeholder="Trip title (#Kashmir, Trip by Anup)"
        value={form.tripInfo}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      ></textarea>

      <input
        type="email"
        name="userEmail"
        placeholder="User Email"
        value={form.userEmail}
        onChange={handleChange}
        required
      />

      <button className="submit-btn" type="submit" disabled={uploading}>
        {uploading ? "Uploading..." : "Save Post"}
      </button>
    </form>
  );
};

export default AddUserPost;
