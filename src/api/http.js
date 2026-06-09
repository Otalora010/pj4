/*
|--------------------------------------------------------------------------
| URL BASE DE LA API
|--------------------------------------------------------------------------
| Contiene la dirección principal del servidor.
| Todas las peticiones se construirán a partir de esta URL.
|
| Ejemplo:
| endpoint = "/users"
|
| Resultado:
| http://localhost:3000/users
|--------------------------------------------------------------------------
*/
const API_URL = "http://localhost:3000";

/*
|--------------------------------------------------------------------------
| request()
|--------------------------------------------------------------------------
| Función genérica encargada de realizar todas las peticiones HTTP.
|
| Recibe:
| - endpoint: ruta específica del recurso.
| - options: configuración adicional del fetch.
|
| Esta función evita repetir código en GET, POST, PUT, etc.
|--------------------------------------------------------------------------
*/
const request = async (
  endpoint,
  options = {}
) => {
  try {

    /*
    ------------------------------------------------------------------------
    | Realiza la petición al servidor utilizando Fetch API.
    ------------------------------------------------------------------------
    */
    const response = await fetch(
      `${API_URL}${endpoint}`,
      {
        // Cabeceras por defecto.
        headers: {
          "Content-Type": "application/json",
        },

        // Permite sobrescribir o agregar opciones.
        ...options,
      }
    );

    /*
    ------------------------------------------------------------------------
    | Verifica si la respuesta fue exitosa.
    |
    | response.ok será false para errores como:
    | 404 Not Found
    | 500 Internal Server Error
    | 403 Forbidden
    ------------------------------------------------------------------------
    */
    if (!response.ok) {
      throw new Error(
        `HTTP Error ${response.status}`
      );
    }

    /*
    ------------------------------------------------------------------------
    | Convierte la respuesta JSON a objeto JavaScript.
    ------------------------------------------------------------------------
    */
    return await response.json();

  } catch (error) {

    /*
    ------------------------------------------------------------------------
    | Captura cualquier error de red o servidor.
    ------------------------------------------------------------------------
    */
    console.error(error);

    // Reenvía el error para que quien llame la función
    // también pueda manejarlo.
    throw error;
  }
};

/*
|--------------------------------------------------------------------------
| Objeto HTTP
|--------------------------------------------------------------------------
| Expone métodos simplificados para consumir la API.
|
| Así evitamos escribir fetch() repetidamente
| en todo el proyecto.
|--------------------------------------------------------------------------
*/
export const http = {

  /*
  --------------------------------------------------------------------------
  | GET
  --------------------------------------------------------------------------
  | Obtiene información del servidor.
  |
  | Ejemplo:
  | http.get("/users")
  --------------------------------------------------------------------------
  */
  get: (endpoint) =>
    request(endpoint),

  /*
  --------------------------------------------------------------------------
  | POST
  --------------------------------------------------------------------------
  | Envía información para crear registros.
  |
  | Ejemplo:
  | http.post("/users", user)
  --------------------------------------------------------------------------
  */
  post: (endpoint, data) =>
    request(endpoint, {
      method: "POST",

      // Convierte el objeto JS a JSON.
      body: JSON.stringify(data),
    }),

  /*
  --------------------------------------------------------------------------
  | PUT
  --------------------------------------------------------------------------
  | Actualiza completamente un recurso.
  |
  | Ejemplo:
  | http.put("/users/1", user)
  --------------------------------------------------------------------------
  */
  put: (endpoint, data) =>
    request(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  /*
  --------------------------------------------------------------------------
  | PATCH
  --------------------------------------------------------------------------
  | Actualiza parcialmente un recurso.
  |
  | Ejemplo:
  | http.patch("/users/1", { name: "Juan" })
  --------------------------------------------------------------------------
  */
  patch: (endpoint, data) =>
    request(endpoint, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  /*
  --------------------------------------------------------------------------
  | DELETE
  --------------------------------------------------------------------------
  | Elimina un recurso del servidor.
  |
  | Ejemplo:
  | http.delete("/users/1")
  --------------------------------------------------------------------------
  */
  delete: (endpoint) =>
    request(endpoint, {
      method: "DELETE",
    }),
};