/*
|--------------------------------------------------------------------------
| Importación del cliente HTTP
|--------------------------------------------------------------------------
| Se importa el módulo encargado de realizar todas las peticiones
| al servidor (GET, POST, PATCH, DELETE, etc.).
|
| Gracias a esto no es necesario utilizar fetch() directamente.
|--------------------------------------------------------------------------
*/
import { http } from "@/api/http";

/*
|--------------------------------------------------------------------------
| SERVICIOS DE RESERVAS
|--------------------------------------------------------------------------
| Estas funciones encapsulan toda la lógica relacionada con las
| reservas y sirven como intermediarias entre los controladores
| y la API.
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| getReservations()
|--------------------------------------------------------------------------
| Obtiene todas las reservas registradas en la API.
|
| Método HTTP:
| GET
|
| Endpoint:
| /reservations
|
| Ejemplo de uso:
| const reservations = await getReservations();
|--------------------------------------------------------------------------
*/
export const getReservations = () =>
  http.get("/reservations");

/*
|--------------------------------------------------------------------------
| createReservation()
|--------------------------------------------------------------------------
| Crea una nueva reserva.
|
| Método HTTP:
| POST
|
| Endpoint:
| /reservations
|
| Parámetro:
| data -> objeto con la información de la reserva.
|
| Ejemplo:
| createReservation({
|   workspace: "Sala A",
|   date: "2026-06-09",
|   startHour: "08:00",
|   endHour: "10:00"
| });
|--------------------------------------------------------------------------
*/
export const createReservation = (data) =>
  http.post("/reservations", data);

/*
|--------------------------------------------------------------------------
| updateReservation()
|--------------------------------------------------------------------------
| Actualiza parcialmente una reserva existente.
|
| Método HTTP:
| PATCH
|
| Endpoint:
| /reservations/:id
|
| Parámetros:
| - id: identificador de la reserva.
| - data: campos que serán modificados.
|
| Ejemplo:
| updateReservation(5, {
|   status: "approved"
| });
|--------------------------------------------------------------------------
*/
export const updateReservation = (id, data) =>
  http.patch(`/reservations/${id}`, data);

/*
|--------------------------------------------------------------------------
| deleteReservation()
|--------------------------------------------------------------------------
| Elimina una reserva de la base de datos.
|
| Método HTTP:
| DELETE
|
| Endpoint:
| /reservations/:id
|
| Parámetro:
| - id: identificador de la reserva.
|
| Ejemplo:
| deleteReservation(5);
|--------------------------------------------------------------------------
*/
export const deleteReservation = (id) =>
  http.delete(`/reservations/${id}`);

/*
|--------------------------------------------------------------------------
| SERVICIOS DE ESPACIOS DE TRABAJO (WORKSPACES)
|--------------------------------------------------------------------------
| Estas funciones gestionan la información de los espacios
| disponibles para reservar.
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| getWorkspaces()
|--------------------------------------------------------------------------
| Obtiene todos los espacios de trabajo registrados.
|
| Método HTTP:
| GET
|
| Endpoint:
| /workspaces
|
| Ejemplo:
| const spaces = await getWorkspaces();
|--------------------------------------------------------------------------
*/
export const getWorkspaces = () =>
  http.get("/workspaces");