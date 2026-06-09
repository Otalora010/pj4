const statusMap = {
  pending:   { label: "Pendiente",  css: "bg-yellow-100 text-yellow-800" },
  approved:  { label: "Aprobada",   css: "bg-green-100  text-green-800"  },
  rejected:  { label: "Rechazada",  css: "bg-red-100    text-red-800"    },
  cancelled: { label: "Cancelada",  css: "bg-gray-200   text-gray-600"   },
};

export default function ReservationCard(reservation, admin = false) {
  const { id, workspace, date, startHour, endHour, reason, status } = reservation;
  const s = statusMap[status] || statusMap.pending;

  return `
    <article class="bg-white border rounded-lg p-4 shadow-sm flex flex-col gap-2">

      <h3 class="font-bold text-base text-slate-800">${workspace}</h3>

      <p class="text-sm text-slate-500">📅 ${date} &nbsp; 🕐 ${startHour} - ${endHour}</p>
      <p class="text-sm text-slate-500">📝 ${reason}</p>

      <span class="inline-block px-2 py-0.5 rounded text-xs font-semibold w-fit ${s.css}">
        ${s.label}
      </span>

      ${admin ? `
        <div class="flex gap-2 mt-1 flex-wrap">
          ${status === "pending" ? `
            <button data-approve="${id}"
              class="text-xs bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
              ✓ Aprobar
            </button>
            <button data-reject="${id}"
              class="text-xs bg-orange-400 text-white px-3 py-1 rounded hover:bg-orange-500">
              ✗ Rechazar
            </button>
          ` : ""}
          <button data-delete="${id}"
            class="text-xs bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500">
            🗑 Eliminar
          </button>
        </div>
      ` : `
        <div class="mt-1 flex gap-2">
          ${status === "pending" ? `
            <button data-edit="${id}"
              class="text-xs bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
              ✏️ Editar
            </button>
            <button data-cancel="${id}"
              class="text-xs bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500">
              Cancelar
            </button>
          ` : status === "approved" ? `
            <button data-cancel="${id}"
              class="text-xs bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500">
              Cancelar
            </button>
          ` : ""}
        </div>
      `}

    </article>
  `;
}
