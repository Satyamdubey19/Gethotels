import axios, { Axios } from "axios";

const API = "https://localhost:7222/api/Flight";

export const addFlight = async (data) => {
  return axios.post(`${API}/add`, data);
};

export const getAllFight = async () => {
  return axios.get(`${API}/all`);
};

export const getFlightByRoute = async (route) => {
  return axios.get(`${API}/route/${route}`);
};
