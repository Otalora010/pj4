import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { homeController } from "@/controllers/home.controller";

export default function homeView() {
  const user = getSession();

  setTimeout(() => {
    homeController();
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 p-6 bg-slate-100 min-h-screen">

        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-800">
            Bienvenido, ${user?.name}
          </h1>
          <p class="text-sm text-slate-500">
            Rol: <span class="font-semibold capitalize">${user?.role}</span>
          </p>
        </div>

        <!-- Role panel -->
        ${user?.role === "admin" ? `
          <section class="bg-white p-5 rounded-lg shadow mb-6">
            <h2 class="font-bold text-lg mb-1">Panel Administrador</h2>
            <p class="text-sm text-slate-500">
              Puedes aprobar, rechazar y eliminar cualquier reserva del sistema.
            </p>
          </section>
        ` : `
          <section class="bg-white p-5 rounded-lg shadow mb-6">
            <div class="flex justify-between items-center flex-wrap gap-3">
              <div>
                <h2 class="font-bold text-lg mb-1">Mis Reservas</h2>
                <p class="text-sm text-slate-500">Crea y gestiona tus reservas.</p>
              </div>
              <button id="newReservationBtn"
                class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm">
                + Nueva Reserva
              </button>
            </div>

            <!-- Create / Edit form -->
            <div id="reservationFormWrap" class="hidden mt-5 border-t pt-5">
              <h3 id="formTitle" class="font-semibold text-slate-700 mb-3">Nueva Reserva</h3>

              <form id="reservationForm" class="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <div class="sm:col-span-2">
                  <label class="text-sm font-medium block mb-1">Espacio</label>
                  <select name="workspace" id="wsSelect"
                    class="border w-full p-2 rounded text-sm" required>
                  </select>
                </div>

                <div>
                  <label class="text-sm font-medium block mb-1">Fecha</label>
                  <input type="date" name="date"
                    class="border w-full p-2 rounded text-sm" required>
                </div>

                <div>
                  <label class="text-sm font-medium block mb-1">Motivo</label>
                  <input type="text" name="reason" placeholder="Motivo de la reserva"
                    class="border w-full p-2 rounded text-sm" required>
                </div>

                <div>
                  <label class="text-sm font-medium block mb-1">Hora inicio</label>
                  <input type="time" name="startHour"
                    class="border w-full p-2 rounded text-sm" required>
                </div>

                <div>
                  <label class="text-sm font-medium block mb-1">Hora fin</label>
                  <input type="time" name="endHour"
                    class="border w-full p-2 rounded text-sm" required>
                </div>

                <div class="sm:col-span-2 flex gap-3">
                  <button type="submit"
                    class="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm">
                    Guardar
                  </button>
                  <button type="button" id="cancelFormBtn"
                    class="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400 text-sm">
                    Cancelar
                  </button>
                </div>

              </form>
            </div>
          </section>
        `}

        <!-- Reservations list -->
        <section class="bg-white p-5 rounded-lg shadow">
          <div class="flex justify-between items-center mb-4">
            <h2 class="font-bold text-lg text-slate-800">Reservas</h2>
            <span class="text-xs text-slate-400">
              ${user?.role === "admin" ? "Todas las reservas" : "Solo tus reservas"}
            </span>
          </div>

          <div id="reservationsContainer" class="grid gap-4 md:grid-cols-2">
            <div class="col-span-2 text-center py-8">
              <p class="text-slate-400 text-sm">Cargando reservas...</p>
            </div>
          </div>
        </section>

      </main>
    </div>
  `;
}
