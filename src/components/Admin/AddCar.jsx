import { useState, useEffect } from "react";
import "./AddHotel.css";
import { uploadCar } from "../../api/carRentalApi";

const AddCar = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    type: "car",
    engine: "",
    transmission: "",
    fuel: "",
    seating: "",
    price: "",
    boot: "",
    mileage: "",
    description: "",
    location: "",

    image: null,

    galleryImages: [],
    imagePreview: null,
    galleryPreviews: [],
  });

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || "",
        brand: item.brand || "",
        type: item.type || "car",
        engine: item.engine || "",
        transmission: item.transmission || "",
        fuel: item.fuel || "",
        seating: item.seating || "",
        price: item.price || "",
        boot: item.boot || "",
        mileage: item.mileage || "",
        description: item.description || "",
        image: null,
        galleryImages: [],
        imagePreview: item.imageUrl || null,
        galleryPreviews: item.galleryImageUrls || [],
      });
    }
  }, [item]);

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFormData((p) => ({
      ...p,
      image: file,
      imagePreview: URL.createObjectURL(file),
    }));
  };

  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const previews = files.map((file) => URL.createObjectURL(file));

    setFormData((p) => ({
      ...p,
      galleryImages: [...p.galleryImages, ...files],
      galleryPreviews: [...p.galleryPreviews, ...previews],
    }));
  };

  const removeGalleryImage = (index) => {
    setFormData((p) => ({
      ...p,
      galleryImages: p.galleryImages.filter((_, i) => i !== index),
      galleryPreviews: p.galleryPreviews.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    form.append("name", formData.name);
    form.append("brand", formData.brand);
    form.append("type", formData.type);
    form.append("engine", formData.engine);
    form.append("transmission", formData.transmission);
    form.append("fuel", formData.fuel);

    form.append("seating", formData.seating);
    form.append("price", formData.price);
    form.append("boot", formData.boot);
    form.append("mileage", formData.mileage);
    form.append("description", formData.description);
    form.append("location", formData.location);

    if (formData.image) form.append("Image", formData.image);
    formData.galleryImages.forEach((img) => form.append("GalleryImages", img));

    try {
      if (item && item.id) {
        onSave({
          ...item,
          ...formData,
          id: item.id,
          _id: item.id,
        });
        return;
      }

      const created = await uploadCar(form);

      alert("Car uploaded successfully!");

      if (onSave)
        onSave({
          ...created,
          id: created.id || created._id,
        });

      setFormData({
        name: "",
        brand: "",
        type: "car",
        engine: "",
        transmission: "",
        fuel: "",
        seating: "",
        price: "",
        boot: "",
        mileage: "",
        description: "",
        image: null,
        galleryImages: [],
        imagePreview: null,
        galleryPreviews: [],
      });
    } catch (err) {
      alert("Failed to upload car");
    }
  };

  return (
    <div className="add-hotel-pro">
      <h2 className="title">Upload New Rental Car</h2>

      <form onSubmit={handleSubmit}>
        <div className="section">
          <h3>Basic Details</h3>

          <input
            type="text"
            name="name"
            placeholder="Car Name (Toyota Camry)"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="brand"
            placeholder="Brand (Toyota)"
            value={formData.brand}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Car Description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="section">
          <h3>Specifications</h3>

          <input
            type="text"
            name="engine"
            placeholder="Engine (2.0L Turbo)"
            value={formData.engine}
            onChange={handleChange}
          />

          <input
            type="text"
            name="transmission"
            placeholder="Transmission (Automatic)"
            value={formData.transmission}
            onChange={handleChange}
          />

          <input
            type="text"
            name="fuel"
            placeholder="Fuel Type (Petrol)"
            value={formData.fuel}
            onChange={handleChange}
          />
          <input
            type="text"
            name="location"
            placeholder="Location (Delhi, Mumbai, Goa)"
            value={formData.location}
            onChange={handleChange}
          />

          <input
            type="number"
            name="seating"
            placeholder="Seating Capacity"
            value={formData.seating}
            onChange={handleChange}
          />

          <input
            type="text"
            name="boot"
            placeholder="Boot Space (524L)"
            value={formData.boot}
            onChange={handleChange}
          />

          <input
            type="text"
            name="mileage"
            placeholder="Mileage (16 km/l)"
            value={formData.mileage}
            onChange={handleChange}
          />

          <input
            type="number"
            name="price"
            placeholder="Price Per Day (₹)"
            value={formData.price}
            onChange={handleChange}
          />
        </div>

        <div className="section">
          <h3>Main Image</h3>

          <input type="file" accept="image/*" onChange={handleImageUpload} />

          {formData.imagePreview && (
            <img
              src={formData.imagePreview}
              className="preview-img"
              alt="preview"
            />
          )}
        </div>

        <div className="section">
          <h3>Gallery Images</h3>

          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleGalleryUpload}
          />

          <div className="gallery-preview">
            {formData.galleryPreviews.map((src, index) => (
              <div key={index} className="gallery-item">
                <img src={src} alt="gallery" />
                <button type="button" onClick={() => removeGalleryImage(index)}>
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <button className="submit-btn" type="submit">
          Upload Car
        </button>
      </form>
    </div>
  );
};

export default AddCar;
