import api from "./axiosInstance";

export const getShows = (params) => api.get("/shows", { params });
// params: movie_id (required), city, date

export const getShowSeats = (showId) => api.get(`/shows/${showId}/seats`);

export const getCities = () => api.get("/cities");
