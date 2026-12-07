
// MENÚ MÓVIL

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.textContent = isOpen ? "✕" : "☰";
});

// CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

// FORMULARIO DE CONTACTO POR WHATSAPP

document.getElementById("contactForm")
.addEventListener("submit", function(e) {

  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const empresa = document.getElementById("empresa").value.trim();
  const email = document.getElementById("email").value.trim();
  const servicio = document.getElementById("servicio").value;
  const mensaje = document.getElementById("mensaje").value.trim();

  const texto =
    "Hola Nexora Digital, quiero solicitar una cotización.\n\n" +
    "Nombre: " + nombre + "\n" +
    "Empresa: " + (empresa || "No especificada") + "\n" +
    "Correo: " + email + "\n" +
    "Servicio: " + servicio + "\n" +
    "Proyecto: " + mensaje;

  const url =
    "https://wa.me/526145124186?text=" +
    encodeURIComponent(texto);

  window.open(url, "_blank", "noopener");
});

// AÑO AUTOMÁTICO

document.getElementById("year").textContent =
  new Date().getFullYear();

// ANIMACIONES

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }

  });

}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});
