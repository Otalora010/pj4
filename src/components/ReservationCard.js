/*
|--------------------------------------------------------------------------
| Mapa de estados de una reserva
|--------------------------------------------------------------------------
| Este objeto permite convertir el estado guardado en la base de datos
| a un texto amigable para el usuario y a sus estilos visuales.
|
| Ejemplo:
| pending -> Pendiente (amarillo)
| approved -> Aprobada (verde)
|--------------------------------------------------------------------------
*/
const statusMap = {

  // Reserva creada pero aún sin respuesta.
  pending: {
    label: "Pendiente",
    css: "bg-yellow-100 text-yellow-800",
  },

  // Reserva aprobada por el administrador.
  approved: {
    label: "Aprobada",
    css: "bg-green-100 text-green-800",
  },

  // Reserva rechazada por el administrador.
  rejected: {
    label: "Rechazada",
    css: "bg-red-100 text-red-800",
  },

  // Reserva cancelada por el usuario.
  cancelled: {
    label: "Cancelada",
    css: "bg-gray-200 text-gray-600",
  },
};

/*
|--------------------------------------------------------------------------
| ReservationCard()
|--------------------------------------------------------------------------
| Componente encargado de mostrar una reserva.
|
| Parámetros:
| - reservation: objeto con los datos de la reserva.
| - admin: indica si quien visualiza es administrador.
|
| Retorna:
| - Un string HTML que posteriormente será renderizado
|   dentro de la aplicación.
|--------------------------------------------------------------------------
*/
export default function ReservationCard(
  reservation,
  admin = false
) {

  /*
  --------------------------------------------------------------------------
  | Desestructuración del objeto reserva.
  --------------------------------------------------------------------------
  | Extraemos las propiedades para utilizarlas de forma
  | más cómoda dentro del componente.
  --------------------------------------------------------------------------
  */
  const {
    id,
    workspace,
    date,
    startHour,
    endHour,
    reason,
    status,
  } = reservation;

  /*
  --------------------------------------------------------------------------
  | Busca la configuración visual del estado.
  |
  | Si por alguna razón el estado no existe,
  | se utiliza "pending" como valor por defecto.
  --------------------------------------------------------------------------
  */
  const s = statusMap[status] || statusMap.pending;

  /*
  --------------------------------------------------------------------------
  | Construcción de la tarjeta HTML.
  --------------------------------------------------------------------------
  */
  return `
    <article class="bg-white border rounded-lg p-4 shadow-sm flex flex-col gap-2">

      <!-- Nombre del espacio reservado -->
      <h3 class="font-bold text-base text-slate-800">
        ${workspace}
      </h3>

      <!-- Fecha y horario -->
      <p class="text-sm text-slate-500">
        📅 ${date}
        &nbsp;
        🕐 ${startHour} - ${endHour}
      </p>

      <!-- Motivo de la reserva -->
      <p class="text-sm text-slate-500">
        📝 ${reason}
      </p>

      <!-- Estado visual de la reserva -->
      <span
        class="inline-block px-2 py-0.5 rounded text-xs font-semibold w-fit ${s.css}"
      >
        ${s.label}
      </span>

      ${
        /*
        ----------------------------------------------------------------------
        | Vista para ADMINISTRADORES
        ----------------------------------------------------------------------
        | El administrador puede:
        | - Aprobar reservas.
        | - Rechazar reservas.
        | - Eliminar reservas.
        ----------------------------------------------------------------------
        */
        admin
          ? `
        <div class="flex gap-2 mt-1 flex-wrap">

          ${
            /*
            --------------------------------------------------------------
            | Solo las reservas pendientes pueden aprobarse o rechazarse.
            --------------------------------------------------------------
            */
            status === "pending"
              ? `
            <button
              data-approve="${id}"
              class="text-xs bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            >
              ✓ Aprobar
            </button>

            <button
              data-reject="${id}"
              class="text-xs bg-orange-400 text-white px-3 py-1 rounded hover:bg-orange-500"
            >
              ✗ Rechazar
            </button>
          `
              : ""
          }

          <!-- Eliminar reserva -->
          <button
            data-delete="${id}"
            class="text-xs bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500"
          >
            🗑 Eliminar
          </button>

        </div>
      `
          : `
        <div class="mt-1 flex gap-2">

          ${
            /*
            --------------------------------------------------------------
            | Vista para usuarios normales.
            --------------------------------------------------------------
            |
            | Si está pendiente:
            | - Puede editar.
            | - Puede cancelar.
            --------------------------------------------------------------
            */
            status === "pending"
              ? `
            <button
              data-edit="${id}"
              class="text-xs bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              ✏️ Editar
            </button>

            <button
              data-cancel="${id}"
              class="text-xs bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500"
            >
              Cancelar
            </button>
          `
              : status === "approved"

              /*
              ------------------------------------------------------------
              | Si ya fue aprobada,
              | únicamente puede cancelarla.
              ------------------------------------------------------------
              */
              ? `
            <button
              data-cancel="${id}"
              class="text-xs bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500"
            >
              Cancelar
            </button>
          `
              : ""
          }

        </div>
      `
      }

    </article>
  `;
}
