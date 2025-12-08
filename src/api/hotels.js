import axios from "axios";

export const getHotels = () => axios.get("/api/hotel").then((res) => res.data);

export const getHotelsByLocation = (location) =>
  axios.get(`/api/hotel/search/${location}`).then((res) => res.data);
export async function getAllHotels() {
  const res = await fetch("/api/hotel");
  if (!res.ok) throw new Error("Failed to fetch hotels");
  return await res.json();
}

export const getHotelById = (id) =>
  axios.get(`/api/hotel/${id}`).then((res) => res.data);



export const updateHotel = (id, data) =>
  axios.put(`/api/hotel/${id}`, data).then((res) => res.data);

export const deleteHotel = (id) =>
  axios.delete(`/api/hotel/${id}`).then((res) => res.data);