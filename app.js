let items = document.querySelectorAll('.slider .list .item');
let prevBtn = document.getElementById('prev');
let nextBtn = document.getElementById('next');
let lastPosition = items.length - 1;
let firstPosition = 0;
let active = 0;

// Función para avanzar al siguiente slide
const nextSlide = () => {
    active = (active + 1) % items.length; // Vuelve al inicio al llegar al final
    setSlider();
};

// Eventos de los botones
nextBtn.onclick = nextSlide;

prevBtn.onclick = () => {
    active = active - 1 < 0 ? lastPosition : active - 1;
    setSlider();
};

// Configuración del slider
const setSlider = () => {
    let oldActive = document.querySelector('.slider .list .item.active');
    if(oldActive) oldActive.classList.remove('active');
    items[active].classList.add('active');

    // Mostrar/ocultar botones según posición
    nextBtn.classList.remove('d-none');
    prevBtn.classList.remove('d-none');
    if(active == lastPosition) nextBtn.classList.add('d-none');
    if(active == firstPosition) prevBtn.classList.add('d-none');
};
setSlider();

// Cambio automático cada X segundos (por ejemplo, cada 3 segundos)
const intervalTime = 13000; // 13 segundos
let sliderInterval = setInterval(nextSlide, intervalTime);

// Opcional: Reiniciar el temporizador cuando el usuario interactúe
prevBtn.addEventListener('click', () => {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, intervalTime);
});

nextBtn.addEventListener('click', () => {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, intervalTime);
});

// Ajustar diámetro del círculo
const setDiameter = () => {
    let slider = document.querySelector('.slider');
    let widthSlider = slider.offsetWidth;
    let heightSlider = slider.offsetHeight;
    let diameter = Math.sqrt(Math.pow(widthSlider, 2) + Math.pow(heightSlider, 2));
    document.documentElement.style.setProperty('--diameter', diameter + 'px');
}
setDiameter();
window.addEventListener('resize', setDiameter);



