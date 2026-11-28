// Formulario de contacto: abre WhatsApp con el mensaje armado
const WHATSAPP = "50761032102";
const selectArea = document.getElementById("f-area");
const campoOtro = document.getElementById("campo-otro");
const inputOtro = document.getElementById("f-otro");

// Muestra el campo "¿Qué tipo de asunto?" solo cuando se elige "Otro"
selectArea?.addEventListener("change", () => {
  const esOtro = selectArea.value === "Otro";
  campoOtro.hidden = !esOtro;
  campoOtro.style.display = esOtro ? "flex" : "none";
  inputOtro.required = esOtro;
  if (esOtro) inputOtro.focus();
});

document.getElementById("form-consulta")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("f-nombre").value.trim();
  const area = selectArea.value === "Otro" ? `Otro — ${inputOtro.value.trim()}` : selectArea.value;
  const mensaje = document.getElementById("f-msg").value.trim();
  const texto = `Hola, soy ${nombre}. Consulta sobre: ${area}. ${mensaje}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});

// Año automático en el pie de página
const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();

// ---------- Efectos 3D ----------
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Aparición al hacer scroll
const elementos = document.querySelectorAll(".reveal");
if (sinMovimiento || !("IntersectionObserver" in window)) {
  elementos.forEach((el) => el.classList.add("visible"));
} else {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        // Tras la entrada, quita el retraso para que la inclinación responda al instante
        setTimeout(() => entrada.target.classList.add("listo"), 1500);
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  elementos.forEach((el) => observador.observe(el));
}

// Inclinación que sigue al mouse (solo en computadoras con mouse)
function inclinar(el, maximo) {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.classList.add("inclinando");
    el.style.setProperty("--ry", `${x * maximo}deg`);
    el.style.setProperty("--rx", `${-y * maximo}deg`);
  });
  el.addEventListener("mouseleave", () => {
    el.classList.remove("inclinando");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  });
}

if (!sinMovimiento && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".card-3d").forEach((tarjeta) => inclinar(tarjeta, 14));
  const marco = document.getElementById("marco-foto");
  if (marco) inclinar(marco, 10);
}
