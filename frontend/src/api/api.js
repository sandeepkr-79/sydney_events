import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export const fetchEvents = async () => {
  const res = await axios.get(`${BASE_URL}/events`);
  return res.data;
};

export const saveLead = async (data) => {
  const res = await axios.post(`${BASE_URL}/lead`, data);
  return res.data;
};