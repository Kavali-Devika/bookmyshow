import api from "./axiosInstance";

export const createBooking = (data) => api.post("/bookings", data);
// data: { show_id, seat_ids: [] }

export const payForBooking = (data) => api.post("/bookings/pay", data);
// data: { booking_id, payment_method, amount }

export const getMyBookings = () => api.get("/bookings/my");

export const getBooking = (id) => api.get(`/bookings/${id}`);

export const cancelBooking = (id) => api.patch(`/bookings/${id}/cancel`);
