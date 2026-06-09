// Importa los estilos globales de la aplicación.
// Al usar Vite, este archivo CSS se carga automáticamente
// y sus estilos estarán disponibles en toda la SPA.
import "@/style.css";

// Importa la función principal del enrutador.
// El router se encarga de identificar la ruta actual
// y mostrar la vista correspondiente.
import { router } from "@/router/router";

// Espera a que todo el contenido HTML haya sido cargado
// antes de ejecutar cualquier lógica de JavaScript.
document.addEventListener("DOMContentLoaded", () => {

  // Inicializa el sistema de rutas de la aplicación.
  // Dependiendo de la URL actual, renderizará
  // la vista correspondiente dentro de la SPA.
  router();

});