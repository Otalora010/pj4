/*
|--------------------------------------------------------------------------
| Importación del cliente HTTP
|--------------------------------------------------------------------------
| Se importa el módulo encargado de realizar peticiones
| al servidor mediante métodos como GET, POST, PATCH y DELETE.
|--------------------------------------------------------------------------
*/
import { http } from "@/api/http";

/*
|--------------------------------------------------------------------------
| getWorkspaces()
|--------------------------------------------------------------------------
| Obtiene todos los espacios de trabajo (workspaces)
| registrados en la API.
|
| Método HTTP:
| GET
|
| Endpoint:
| /workspaces
|
| Retorna:
| Una promesa con la lista de espacios de trabajo.
|
| Ejemplo de respuesta:
| [
|   {
|     "id": 1,
|     "name": "Sala de Reuniones"
|   },
|   {
|     "id": 2,
|     "name": "Laboratorio"
|   }
| ]
|--------------------------------------------------------------------------
*/
export const getWorkspaces = () =>
  http.get("/workspaces");
