import axios from "axios";
import { getCurrentUser } from "./profileapi";

const API = "https://localhost:7222/api/PostOfUser";

export const createPost = async (data) => {
  return axios.post(`${API}/create`, data);
};

export const getAllPosts = async () => {
  return axios.get(`${API}/all`);
};

export const uploadUserPostImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post(`${API}/upload/user-post`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
export const updateLike = async (id) => {
  const currentUser = await getCurrentUser();
  console.log(currentUser);

  if (!currentUser || !currentUser.data.id) {
    console.error("NO USER ID FOUND!");
    return;
  }

  const userId = currentUser.data.id;

  console.log("Sending UserId:", userId);
  return axios.put(`${API}/like/${id}?userId=${userId}`);
};

export const UnlikePost = async (id) => {
  const currentUser = await getCurrentUser();

  if (!currentUser || !currentUser.data.id) {
    console.error("NO USER ID FOUND!");
    return;
  }

  const userId = currentUser.data.id;

  console.log("Sending UserId:", userId);
  return axios.put(`${API}/unlike/${id}?userId=${userId}`);
};
