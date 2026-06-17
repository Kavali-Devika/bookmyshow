import api from "./axiosInstance";

// Dashboard
export const getAdminStats = () => api.get("/admin/stats");
export const getAllBookings = () => api.get("/admin/bookings");

// Movies
export const createMovie = (data) => api.post("/movies", data);
export const deleteMovie = (id) => api.delete(`/movies/${id}`);

// Shows
export const createShow = (data) => api.post("/shows", data);
export const deleteShow = (id) => api.delete(`/shows/${id}`);

// Theaters & Screens (read-only — they're seeded)
export const getTheaters = (params) => api.get("/theaters", { params });
export const getScreens = (theaterId) => api.get(`/theaters/${theaterId}`);
