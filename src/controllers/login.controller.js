/*
|--------------------------------------------------------------------------
| Importaciones
|--------------------------------------------------------------------------
| saveSession(): guarda la información del usuario autenticado.
| navigateTo(): cambia de ruta dentro de la SPA.
| http: cliente HTTP para comunicarse con la API.
|--------------------------------------------------------------------------
*/
import { saveSession } from "@/utils";
import { navigateTo } from "@/router/router";
import { http } from "@/api/http";

/*
|--------------------------------------------------------------------------
| loginController()
|--------------------------------------------------------------------------
| Controlador encargado del proceso de autenticación.
|
| Responsabilidades:
| - Capturar los datos del formulario.
| - Consultar la API.
| - Validar credenciales.
| - Guardar la sesión.
| - Redirigir al usuario.
|--------------------------------------------------------------------------
*/
export const loginController = () => {

  /*
  --------------------------------------------------------------------------
  | Obtiene el formulario del login.
  --------------------------------------------------------------------------
  */
  const form = document.querySelector("#loginForm");

  /*
  --------------------------------------------------------------------------
  | Evento submit del formulario.
  --------------------------------------------------------------------------
  | Se ejecuta cuando el usuario presiona el botón de iniciar sesión.
  --------------------------------------------------------------------------
  */
  form.addEventListener("submit", async (e) => {

    // Evita el comportamiento por defecto del formulario.
    e.preventDefault();

    /*
    ------------------------------------------------------------------------
    | Obtiene y limpia los valores ingresados.
    ------------------------------------------------------------------------
    */
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    try {

      /*
      ----------------------------------------------------------------------
      | Consulta la API buscando un usuario que coincida
      | con el email y la contraseña.
      |
      | Ejemplo:
      | /users?email=juan@gmail.com&password=1234
      ----------------------------------------------------------------------
      */
      const users = await http.get(
        `/users?email=${email}&password=${password}`,
      );

      /*
      ----------------------------------------------------------------------
      | Si no existe ningún usuario,
      | las credenciales son incorrectas.
      ----------------------------------------------------------------------
      */
      if (!users.length) {
        alert("Credenciales incorrectas");
        return;
      }

      /*
      ----------------------------------------------------------------------
      | Guarda la sesión del usuario.
      |
      | Solo se almacenan los datos necesarios:
      | - id
      | - nombre
      | - rol
      ----------------------------------------------------------------------
      */
      saveSession({
        id: users[0].id,
        name: users[0].name,
        role: users[0].role,
      });

      /*
      ----------------------------------------------------------------------
      | Redirige al Home después de iniciar sesión.
      ----------------------------------------------------------------------
      */
      navigateTo("/home");

    } catch (error) {

      /*
      ----------------------------------------------------------------------
      | Captura errores de conexión o problemas con la API.
      ----------------------------------------------------------------------
      */
      console.error(error);

      alert("Error conectando con la API");
    }
  });
};
