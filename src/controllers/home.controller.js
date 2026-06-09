import ReservationCard from "@/components/ReservationCard";
import {
  getReservations,
  createReservation,
  updateReservation,
  deleteReservation,
  getWorkspaces,
} from "@/services/reservation.service";
import { getSession, isAdmin } from "@/utils";

// Controlador principal de la vista Home
export const homeController = async () => {
  // Contenedor donde se renderizan las reservas
  const container = document.querySelector("#reservationsContainer");

  // Obtiene la información del usuario actual
  const user = getSession();

  // Verifica si el usuario es administrador
  const admin = isAdmin();

  // Función encargada de cargar y mostrar las reservas
  const render = async () => {
    // Obtiene todas las reservas desde la API
    const all = await getReservations();

    // Si es admin ve todas las reservas, si no solo las propias
    const list = admin
      ? all
      : all.filter((r) => r.userId === user.id);

    // Genera las tarjetas o muestra un mensaje si no existen reservas
    container.innerHTML = list.length
      ? list.map((r) => ReservationCard(r, admin)).join("")
      : `<div class="col-span-2 text-center py-8 text-slate-400 text-sm">
           No hay reservas disponibles
         </div>`;

    // Permite aprobar una reserva pendiente
    container.querySelectorAll("[data-approve]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await updateReservation(btn.dataset.approve, {
          status: "approved",
        });

        render();
      });
    });

    // Permite rechazar una reserva pendiente
    container.querySelectorAll("[data-reject]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await updateReservation(btn.dataset.reject, {
          status: "rejected",
        });

        render();
      });
    });

    // Permite eliminar una reserva
    container.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("¿Eliminar esta reserva?")) return;

        await deleteReservation(btn.dataset.delete);

        render();
      });
    });

    // Permite cancelar una reserva
    container.querySelectorAll("[data-cancel]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await updateReservation(btn.dataset.cancel, {
          status: "cancelled",
        });

        render();
      });
    });

    // Carga los datos de una reserva en el formulario para editarla
    container.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.edit;

        // Obtiene nuevamente las reservas para buscar la seleccionada
        const all = await getReservations();

        const res = all.find(
          (r) => String(r.id) === String(id)
        );

        if (!res) return;

        const wrap = document.querySelector("#reservationFormWrap");
        const form = document.querySelector("#reservationForm");
        const title = document.querySelector("#formTitle");

        // Guarda el id de la reserva que se está editando
        form.dataset.editId = id;

        // Completa el formulario con los datos actuales
        form.workspace.value = res.workspace;
        form.date.value = res.date;
        form.startHour.value = res.startHour;
        form.endHour.value = res.endHour;
        form.reason.value = res.reason;

        // Cambia el título para indicar que se está editando
        if (title) title.textContent = "Editar Reserva";

        // Muestra el formulario y hace scroll hasta él
        wrap.classList.remove("hidden");
        wrap.scrollIntoView({
          behavior: "smooth",
        });
      });
    });
  };

   // Carga las reservas al iniciar la vista
  await render();

  // Elementos relacionados con el formulario de reservas
  const newBtn = document.querySelector("#newReservationBtn");
  const wrap = document.querySelector("#reservationFormWrap");
  const form = document.querySelector("#reservationForm");
  const title = document.querySelector("#formTitle");
  const cancelF = document.querySelector("#cancelFormBtn");

  // Restablece el formulario a su estado inicial
  const resetForm = () => {
    if (form) form.reset();

    // Elimina el id de edición si existe
    if (form) delete form.dataset.editId;

    // Restaura el título original
    if (title) title.textContent = "Nueva Reserva";

    // Oculta el formulario
    if (wrap) wrap.classList.add("hidden");
  };

  // Muestra u oculta el formulario para crear una reserva
  if (newBtn) {
    newBtn.addEventListener("click", async () => {
      resetForm();

      wrap.classList.toggle("hidden");

      // Si el formulario está visible carga los espacios disponibles
      if (!wrap.classList.contains("hidden")) {
        const workspaces = await getWorkspaces();

        const select = document.querySelector("#wsSelect");

        if (select) {
          select.innerHTML = workspaces
            .filter((w) => w.available)
            .map(
              (w) =>
                `<option value="${w.name}">${w.name} — ${w.type}</option>`
            )
            .join("");
        }
      }
    });
  }

  // Permite cerrar el formulario sin guardar cambios
  if (cancelF) {
    cancelF.addEventListener("click", resetForm);
  }

  // Maneja la creación y edición de reservas
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Obtiene los datos ingresados
      const ws = form.workspace.value;
      const date = form.date.value;
      const sh = form.startHour.value;
      const eh = form.endHour.value;
      const reason = form.reason.value;

      // Existe solo cuando se está editando
      const editId = form.dataset.editId;

      // Obtiene todas las reservas para validar conflictos
      const all = await getReservations();

      // Verifica que no exista otra reserva en el mismo horario
      const duplicate = all.find((r) => {
        // Ignora la reserva actual cuando se está editando
        if (editId && String(r.id) === String(editId)) {
          return false;
        }

        return (
          r.workspace === ws &&
          r.date === date &&
          r.status !== "cancelled" &&
          r.status !== "rejected" &&
          sh < r.endHour &&
          eh > r.startHour
        );
      });

      // Evita reservas duplicadas o con horarios cruzados
      if (duplicate) {
        alert("Ya existe una reserva en ese espacio y horario.");
        return;
      }

      // Actualiza una reserva existente
      if (editId) {
        await updateReservation(editId, {
          workspace: ws,
          date,
          startHour: sh,
          endHour: eh,
          reason,
        });
      } else {
        // Crea una nueva reserva
        await createReservation({
          userId: user.id,
          workspace: ws,
          date,
          startHour: sh,
          endHour: eh,
          reason,
          status: "pending",
        });
      }

      // Limpia el formulario y actualiza la lista
      resetForm();
      render();
    });
  }
};
