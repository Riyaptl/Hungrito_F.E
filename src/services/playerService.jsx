import axios from "axios";

const API = axios.create({
//   baseURL: "http://localhost:5000/api/players"
  baseURL: "https://hungrito-b-e.onrender.com/api/players"
});

export const createPlayer = (data) => API.post("/", data);
export const getPlayers = () => API.get("/");
