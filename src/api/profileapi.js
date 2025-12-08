import axios from "axios";

export const getCurrentUser = async () => {
  return axios.get("https://localhost:7222/api/user/current", {
    withCredentials: true,
    headers: {},
  });
};

export const updateUser = async (formData) => {
  return axios.put(`https://localhost:7222/api/user/current`, formData, {
    withCredentials: true,
    headers: {},
  });
};

export const LogoutUser = async () => {
  return axios.post(
    "https://localhost:7222/api/user/logout",
    {},
    {
      withCredentials: true,
      headers: {},
    }
  );
};
