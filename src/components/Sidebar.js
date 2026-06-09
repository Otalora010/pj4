/*
|--------------------------------------------------------------------------
| Importaciones
|--------------------------------------------------------------------------
| removeSession(): elimina la sesión almacenada del usuario.
| isAdmin(): verifica si el usuario actual tiene rol administrador.
| navigateTo(): permite navegar entre rutas de la SPA sin recargar.
|--------------------------------------------------------------------------
*/
import { removeSession, isAdmin } from "@/utils";
import { navigateTo } from "@/router/router";

/*
|--------------------------------------------------------------------------
| Sidebar()
|--------------------------------------------------------------------------
| Componente encargado de renderizar el menú lateral de la aplicación.
|
| Funciones principales:
| - Mostrar enlaces de navegación.
| - Mostrar opciones según el rol del usuario.
| - Permitir cerrar sesión.
|--------------------------------------------------------------------------
*/
export default function Sidebar() {

  /*
  --------------------------------------------------------------------------
  | setTimeout()
  --------------------------------------------------------------------------
  | Se utiliza para esperar a que el HTML generado por el componente
  | ya haya sido insertado en el DOM.
  |
  | Sin esto, document.querySelector() podría ejecutarse antes de que
  | existan los elementos y devolver null.
  --------------------------------------------------------------------------
  */
  setTimeout(() => {

    /*
    ------------------------------------------------------------------------
    | BOTÓN DE CERRAR SESIÓN
    ------------------------------------------------------------------------
    | Busca el botón con id="logoutBtn"
    | y le asigna el evento click.
    ------------------------------------------------------------------------
    */
    document
      .querySelector("#logoutBtn")
      ?.addEventListener("click", () => {

        // Elimina la sesión almacenada.
        removeSession();

        // Redirige al login.
        navigateTo("/");
      });

    /*
    ------------------------------------------------------------------------
    | NAVEGACIÓN INTERNA DE LA SPA
    ------------------------------------------------------------------------
    | Busca todos los enlaces que tengan data-link.
    | Estos enlaces no recargan la página.
    ------------------------------------------------------------------------
    */
    document
      .querySelectorAll("[data-link]")
      .forEach((link) => {

        link.addEventListener("click", (e) => {

          // Evita la navegación tradicional del navegador.
          e.preventDefault();

          // Navega utilizando el router SPA.
          navigateTo(
            e.currentTarget.getAttribute("href")
          );
        });
      });

  });

  /*
  --------------------------------------------------------------------------
  | HTML DEL SIDEBAR
  --------------------------------------------------------------------------
  */
  return `

    <aside
      class="w-64 bg-slate-900 text-white min-h-screen p-5 flex flex-col"
    >

      <!-- Título principal del menú -->
      <h2 class="text-xl font-bold mb-8">
        Workspace SPA
      </h2>

      <!-- Menú de navegación -->
      <nav class="flex flex-col gap-3 flex-1">

        <!-- Enlace principal -->
        <a
          href="/home"
          class="px-3 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 text-sm"
          data-link
        >
          🏠 Home
        </a>

        ${
          /*
          --------------------------------------------------------------
          | OPCIONES EXCLUSIVAS PARA ADMINISTRADOR
          --------------------------------------------------------------
          | Si el usuario es administrador,
          | se muestra el enlace de gestión.
          --------------------------------------------------------------
          */
          isAdmin()
            ? `
          <a
            href="/home"
            class="px-3 py-2 bg-blue-700 rounded-lg hover:bg-blue-600 text-sm"
            data-link
          >
            ⚙️ Gestionar Reservas
          </a>
        `
            : ""
        }

      </nav>

      <!-- Botón para cerrar sesión -->
      <button
        id="logoutBtn"
        class="text-left text-red-400 hover:bg-red-500 hover:text-white px-3 py-2 rounded-lg text-sm mt-4 cursor-pointer"
      >
        🚪 Cerrar sesión
      </button>

    </aside>
  `;
}
