// =========================================================
// Alain Guerra — Abogado · comportamiento del sitio
// =========================================================

const WHATSAPP = "50761032102";

// ---------- Formulario de contacto: abre WhatsApp con el mensaje armado ----------
const selectArea = document.getElementById("f-area");
const campoOtro = document.getElementById("campo-otro");
const inputOtro = document.getElementById("f-otro");

// Muestra el campo "¿Qué tipo de asunto?" solo cuando se elige "Otro"
selectArea?.addEventListener("change", () => {
  const esOtro = selectArea.value === selectArea.dataset.otro;
  campoOtro.hidden = !esOtro;
  inputOtro.required = esOtro;
  if (esOtro) inputOtro.focus();
});

const formulario = document.getElementById("form-consulta");
formulario?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("f-nombre").value.trim();
  const otro = selectArea.dataset.otro;
  const area = selectArea.value === otro ? `${otro} — ${inputOtro.value.trim()}` : selectArea.value;
  const mensaje = document.getElementById("f-msg").value.trim();
  // El saludo viene del HTML para que funcione en español y en inglés
  const texto = formulario.dataset.saludo
    .replace("{nombre}", nombre).replace("{area}", area).replace("{mensaje}", mensaje);
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});

// ---------- Año automático en el pie de página ----------
const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();

// ---------- Aparición al hacer scroll ----------
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const elementos = document.querySelectorAll(".reveal");

if (sinMovimiento || !("IntersectionObserver" in window)) {
  elementos.forEach((el) => el.classList.add("visible"));
} else {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visible");
      // Tras la entrada, quita el retraso escalonado para que los efectos al pasar el mouse respondan al instante
      setTimeout(() => entrada.target.classList.add("listo"), 1500);
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  elementos.forEach((el) => observador.observe(el));
}
