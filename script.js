// Configuración por defecto de las animaciones
const sr = ScrollReveal({
    distance: '50px',
    duration: 1000,
    delay: 200,
    reset: true // Cambiar a false si deseas que se repita la animación cada vez que subes/bajas
});

// Registrar efectos en base a las clases aplicadas en el HTML
sr.reveal('.animar-arriba', { origin: 'top' });
sr.reveal('.animar-abajo', { origin: 'bottom' });
sr.reveal('.animar-izquierda', { origin: 'left' });
sr.reveal('.animar-derecha', { origin: 'right' });

var swiper = new Swiper(".mi-slider-galeria", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: true, // Esto hace que sea infinito y más fluido
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    coverflowEffect: {
        rotate: 30, // Un poco menos de rotación para verse más elegante
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    // Eliminamos la sección de "navigation" para quitar las flechas
});