import { http } from "@/api/http";

// Reservations
export const getReservations = () =>
  http.get("/reservations");

export const createReservation = (data) =>
  http.post("/reservations", data);

export const updateReservation = (id, data) =>
  http.patch(`/reservations/${id}`, data);

export const deleteReservation = (id) =>
  http.delete(`/reservations/${id}`);

// Workspaces
export const getWorkspaces = () =>
  http.get("/workspaces");
