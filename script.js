// Número de WhatsApp del negocio
const numeroWhatsApp = "573155011548";

function abrirWhatsApp() {
    const url = `https://wa.me/${numeroWhatsApp}?text=Hola,%20estoy%20interesado%20en%20un%20servicio%20de%20mantenimiento%20de%20computadores.`;
    window.open(url, "_blank");
}

document.getElementById("formContacto").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const mensaje = document.getElementById("mensaje").value;

    const texto = `Hola, soy ${nombre}. ${mensaje}`;
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
});
