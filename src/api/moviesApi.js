import api from "./axiosInstance";

export const getMovies = (params) => api.get("/movies", { params });
// params can include: search, language, genre, status (now_showing / upcoming)

export const getMovie = (id) => api.get(`/movies/${id}`);

export const getGenres = () => api.get("/movies/genres");
