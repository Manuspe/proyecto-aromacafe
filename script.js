// Menú Hamburguesa
const botonMenu = document.getElementById('boton-menu');
const menuNavegacion = document.getElementById('navegacion-principal');

botonMenu.addEventListener('click', () => {
    menuNavegacion.classList.toggle('activo');
});

// Validación simple del formulario (Evento 'submit')
const formularioContacto = document.getElementById('formulario-contacto');

if (formularioContacto) {
    formularioContacto.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Gracias por tu reserva! Te confirmaremos pronto por email.');
        formularioContacto.reset();
    });
}

// Scroll suave para el botón del Hero
const botonCta = document.getElementById('boton-cta');
if (botonCta) {
    botonCta.addEventListener('click', () => {
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });
}