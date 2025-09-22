import axios from "axios";

const API = axios.create({
  baseURL: "/api", // backend base URL
});

// Attach JWT token to requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// ---------- AUTH ----------
export const signup = (formData) => API.post("/auth/signup", formData);
export const login = (formData) => API.post("/auth/login", formData);

// ---------- HOSTELS ----------
export const getHostels = () => API.get("/hostels");
export const createHostel = (formData) => API.post("/hostels", formData); // Admin only

// ---------- BOOKINGS ----------
export const bookSeat = (hostelId) => API.post(`/bookings/${hostelId}`);
export const getMyBookings = () => API.get("/bookings/my");
