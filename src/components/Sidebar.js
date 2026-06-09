import { removeSession, isAdmin } from "@/utils";
import { navigateTo } from "@/router/router";

export default function Sidebar() {
  setTimeout(() => {
    // Logout
    document.querySelector("#logoutBtn")?.addEventListener("click", () => {
      removeSession();
      navigateTo("/");
    });

    // SPA navigation links
    document.querySelectorAll("[data-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(e.currentTarget.getAttribute("href"));
      });
    });
  });

  return `
    <aside class="w-64 bg-slate-900 text-white min-h-screen p-5 flex flex-col">

      <h2 class="text-xl font-bold mb-8">Workspace SPA</h2>

      <nav class="flex flex-col gap-3 flex-1">

        <a href="/home"
          class="px-3 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 text-sm"
          data-link>
          🏠 Home
        </a>

        ${isAdmin() ? `
          <a href="/home"
            class="px-3 py-2 bg-blue-700 rounded-lg hover:bg-blue-600 text-sm"
            data-link>
            ⚙️ Gestionar Reservas
          </a>
        ` : ""}

      </nav>

      <button
        id="logoutBtn"
        class="text-left text-red-400 hover:bg-red-500 hover:text-white px-3 py-2 rounded-lg text-sm mt-4 cursor-pointer"
      >
        🚪 Cerrar sesión
      </button>

    </aside>
  `;
}
