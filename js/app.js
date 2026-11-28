
/*
 * FERIA CIENTÍFICA 2027
 * PLATAFORMA INDEPENDIENTE DE EVALUACIÓN
 *
 * Primera versión de la interfaz.
 *
 * La autenticación se conectará cuando construyamos
 * el backend seguro.
 */

(() => {

  "use strict";

  const form = document.getElementById("login-form");

  const message = document.getElementById("login-message");

  if (!form || !message) {
    console.error("No se encontraron los elementos del inicio de sesión.");
    return;
  }

  form.addEventListener("submit", (event) => {

    event.preventDefault();

    message.textContent =
      "La autenticación se habilitará al conectar el backend seguro de evaluación.";

  });

})();
