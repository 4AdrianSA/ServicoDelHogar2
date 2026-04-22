// Botón de WhatsApp con alerta
const botonWhats = document.querySelector(".whatsapp-btn");

if (botonWhats) {
  botonWhats.addEventListener("click", function () {
    alert("Serás redirigido a WhatsApp para contactarnos");
  });
}

// Función para mostrar/ocultar servicios
function toggleServicios() {
  const seccion = document.getElementById("servicios");

  if (seccion.style.display === "none") {
    seccion.style.display = "block";
  } else {
    seccion.style.display = "none";
  }
}

// Crear servicios dinámicamente (opcional)
const servicios = ["⚡ Electricidad", "🚰 Plomería", "🔧 Herrería"];

const contenedor = document.getElementById("servicios");

if (contenedor) {
  servicios.forEach((servicio) => {
    const p = document.createElement("p");
    p.textContent = servicio;
    contenedor.appendChild(p);
  });
}
