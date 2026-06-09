// Guarda la información del usuario en localStorage para mantener la sesión iniciada
export const saveSession = (user) => {
  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );
};

// Obtiene la información del usuario almacenada en localStorage
// Convierte el JSON guardado nuevamente en un objeto JavaScript
export const getSession = () => {
  return JSON.parse(
    localStorage.getItem("user")
  );
};

// Elimina la sesión del usuario del localStorage
// Se utiliza al cerrar sesión
export const removeSession = () => {
  localStorage.removeItem("user");
};

// Verifica si existe una sesión activa
// Retorna true si hay un usuario guardado y false en caso contrario
export const isAuthenticated = () => {
  return !!getSession();
};

// Verifica si el usuario autenticado tiene el rol de administrador
// Retorna true si el rol es "admin"
export const isAdmin = () => {
  return getSession()?.role === "admin";
};