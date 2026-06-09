// Importa las vistas que serán renderizadas según la ruta.
import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import notFound from "@/views/notFound";

// Importa funciones de utilidad para validar autenticación
// y roles de usuario.
import { isAuthenticated, isAdmin } from "@/utils";

/*
|--------------------------------------------------------------------------
| Definición de rutas
|--------------------------------------------------------------------------
| Cada ruta contiene:
| - view: función que devuelve el HTML de la vista.
| - protected: indica si requiere iniciar sesión.
| - adminOnly: indica si solo puede acceder un administrador.
|--------------------------------------------------------------------------
*/
const routes = {
  "/": {
    view: loginView,
    protected: false,
    adminOnly: false,
  },

  "/home": {
    view: homeView,
    protected: true,
    adminOnly: false,
  },
};

/*
|--------------------------------------------------------------------------
| navigateTo()
|--------------------------------------------------------------------------
| Cambia la URL sin recargar la página.
| Luego ejecuta nuevamente el router para renderizar
| la vista correspondiente.
|--------------------------------------------------------------------------
*/
export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

/*
|--------------------------------------------------------------------------
| router()
|--------------------------------------------------------------------------
| Función principal del sistema de rutas.
| Se encarga de:
| - Detectar la URL actual.
| - Validar autenticación.
| - Validar permisos.
| - Mostrar la vista correspondiente.
|--------------------------------------------------------------------------
*/
export const router = () => {

  // Contenedor principal donde se renderizan las vistas.
  const app = document.querySelector("#app");

  // Obtiene la ruta actual del navegador.
  const path = window.location.pathname;

  /*
  |--------------------------------------------------------------------------
  | Si el usuario NO está autenticado
  | e intenta acceder a una ruta protegida,
  | se redirige automáticamente al login.
  |--------------------------------------------------------------------------
  */
  if (path !== "/" && !isAuthenticated()) {
    history.pushState({}, "", "/");
    app.innerHTML = loginView();
    return;
  }

  /*
  |--------------------------------------------------------------------------
  | Si el usuario YA inició sesión
  | y trata de volver al login,
  | se envía automáticamente al home.
  |--------------------------------------------------------------------------
  */
  if (path === "/" && isAuthenticated()) {
    history.pushState({}, "", "/home");
    app.innerHTML = homeView();
    return;
  }

  // Busca la configuración de la ruta actual.
  const route = routes[path];

  /*
  |--------------------------------------------------------------------------
  | Si la ruta no existe,
  | muestra la vista 404.
  |--------------------------------------------------------------------------
  */
  if (!route) {
    app.innerHTML = notFound();
    return;
  }

  /*
  |--------------------------------------------------------------------------
  | Validación de permisos de administrador.
  |--------------------------------------------------------------------------
  | Si una ruta está marcada como adminOnly
  | y el usuario no es administrador,
  | se muestra una pantalla de acceso denegado.
  |--------------------------------------------------------------------------
  */
  if (route.adminOnly && !isAdmin()) {
    app.innerHTML = `
      <div class="min-h-screen flex items-center justify-center bg-slate-100">
        <div class="bg-white p-8 rounded-lg shadow text-center">

          <h1 class="text-2xl font-bold text-red-600 mb-2">
            Acceso denegado
          </h1>

          <p class="text-slate-500 mb-4">
            No tienes permisos para acceder a esta sección.
          </p>

          <button
            onclick="history.back()"
            class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
          >
            Volver
          </button>

        </div>
      </div>
    `;
    return;
  }

  /*
  |--------------------------------------------------------------------------
  | Si todas las validaciones pasan,
  | renderiza la vista asociada a la ruta.
  |--------------------------------------------------------------------------
  */
  app.innerHTML = route.view();
};

/*
|--------------------------------------------------------------------------
| Evento popstate
|--------------------------------------------------------------------------
| Se ejecuta cuando el usuario navega utilizando
| los botones Atrás o Adelante del navegador.
|
| Sin esto, la SPA no actualizaría correctamente
| la vista al cambiar el historial.
|--------------------------------------------------------------------------
*/
window.addEventListener("popstate", router);
