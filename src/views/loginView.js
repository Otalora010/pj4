/*
|--------------------------------------------------------------------------
| Importaciones
|--------------------------------------------------------------------------
| Sidebar: menú lateral de navegación.
| getSession: obtiene los datos del usuario autenticado.
| homeController: contiene toda la lógica de la pantalla Home.
|--------------------------------------------------------------------------
*/
import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { homeController } from "@/controllers/home.controller";

/*
|--------------------------------------------------------------------------
| homeView()
|--------------------------------------------------------------------------
| Vista principal después del login.
|
| Responsabilidades:
| - Mostrar información del usuario.
| - Mostrar opciones según el rol.
| - Mostrar formulario de reservas para usuarios.
| - Mostrar listado de reservas.
|--------------------------------------------------------------------------
*/
export default function homeView() {

  /*
  --------------------------------------------------------------------------
  | Obtiene la sesión actual del usuario.
  --------------------------------------------------------------------------
  */
  const user = getSession();

  /*
  --------------------------------------------------------------------------
  | Ejecuta el controlador una vez que la vista ya fue renderizada.
  |
  | El controlador será responsable de:
  | - Cargar reservas.
  | - Cargar workspaces.
  | - Registrar eventos.
  | - Crear, editar o eliminar reservas.
  --------------------------------------------------------------------------
  */
  setTimeout(() => {
    homeController();
  });

  return `
    <div class="min-h-screen flex justify-center items-center bg-slate-100">

      <div class="bg-white p-8 rounded-lg shadow w-96">

        <h1 class="text-3xl font-bold mb-1">Login</h1>
        <p class="text-sm text-slate-400 mb-6">Workspace Reservation System</p>

        <form id="loginForm">

          <label class="text-sm font-medium block mb-1">Correo electrónico</label>
          <input
            type="email"
            name="email"
            placeholder="correo@empresa.com"
            class="border w-full p-2 rounded mb-4 text-sm"
            required
          >

          <label class="text-sm font-medium block mb-1">Contraseña</label>
          <input
            type="password"
            name="password"
            placeholder="••••••"
            class="border w-full p-2 rounded mb-5 text-sm"
            required
          >

          <button class="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 text-sm">
            Ingresar
          </button>

        </form>

      </div>
    </div>
  `;
}
