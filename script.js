const RSVP_PHONE = "529614069864"; // WhatsApp internacional: 52 + número, sin espacios
const whatsappLink = document.getElementById("whatsappLink");
const form = document.getElementById("rsvpForm");
const status = document.getElementById("formStatus");

const baseMessage = "¡Hola! Quiero confirmar mi asistencia a la boda de Javier y Samanta, el domingo 10 de enero de 2027 a partir de las 2:00 p. m. en Salón Jardín La Rivera.";
whatsappLink.href = "https://wa.me/" + RSVP_PHONE + "?text=" + encodeURIComponent(baseMessage);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const attendance = document.getElementById("attendance").value;
  const count = document.getElementById("guestCount").value;
  const message = document.getElementById("message").value.trim();
  const text = [
    "¡Hola! Confirmación para la boda de Javier y Samanta.",
    "Nombre: " + name,
    "Asistencia: " + attendance,
    "Número de personas: " + count,
    message ? "Mensaje: " + message : ""
  ].filter(Boolean).join("\n");
  status.textContent = "Abriendo WhatsApp con tu confirmación. Revisa el mensaje y pulsa Enviar.";
  window.open("https://wa.me/" + RSVP_PHONE + "?text=" + encodeURIComponent(text), "_blank", "noopener");
});

const audio = document.getElementById("music");
const musicToggle = document.getElementById("musicToggle");
musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicToggle.classList.add("playing");
      musicToggle.innerHTML = "♫ <span>Pausar</span>";
      musicToggle.setAttribute("aria-label", "Pausar música");
    } catch (e) {
      alert("No se pudo reproducir la música. Verifica que exista assets/piano-romantico.m4a y vuelve a tocar el botón Música.");
    }
  } else {
    audio.pause();
    musicToggle.classList.remove("playing");
    musicToggle.innerHTML = "♫ <span>Música</span>";
    musicToggle.setAttribute("aria-label", "Activar música");
  }
});