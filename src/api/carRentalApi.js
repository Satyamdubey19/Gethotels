import axios from "axios";

const API = "https://localhost:7222/api/carRental";

export const uploadCar = async (formData) => {
  try {
    const res = await axios.post(`${API}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (err) {
    console.error("Upload Car Error:", err);
    throw err;
  }
};

export const getAllCars = async () => {
  try {
    const res = await axios.get(`${API}`);
    return res.data;
  } catch (err) {
    console.error("Fetch Cars Error:", err);
    return [];
  }
};

export const getCarById = async (id) => {
  try {
    const res = await axios.get(`${API}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Fetch Car by ID Error:", err);
    throw err;
  }
};

export const updateCar = async (id, formData) => {
  try {
    console.log("🔄 Updating car ID:", id);
    console.log("📦 FormData contents:");
    for (let [key, value] of formData.entries()) {
      console.log(
        `  ${key}:`,
        value instanceof File ? `File: ${value.name}` : value
      );
    }

    const res = await axios.put(`${API}/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    console.log(" Update successful:", res.data);
    return res.data;
  } catch (err) {
    console.error(" Update Car Error:", {
      status: err.response?.status,
      statusText: err.response?.statusText,
      data: err.response?.data,
      message: err.message,
    });
    throw err;
  }
};

export const updateCarWithoutFile = async (id, carData) => {
  try {
    const res = await axios.put(`${API}/${id}`, carData, {
      headers: { "Content-Type": "application/json" },
    });
    return res.data;
  } catch (err) {
    console.error("Update Car (JSON) Error:", err);
    throw err;
  }
};

export const deleteCar = async (id) => {
  try {
    const res = await axios.delete(`${API}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Delete Car Error:", err);
    throw err;
  }
};


export const getByLocation=async(location)=>{
  try{
    const res=await axios.get(`${API}/location/${location}`);
    return res.data;
  }catch(err){
    console.error("Location error",err);
    throw err;
  }

}