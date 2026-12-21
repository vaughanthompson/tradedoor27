// Splide 4.1.4. Keep slides stationary until the visitor navigates.
document.querySelectorAll('.hero-slider').forEach(element => {
        new Splide(element, {
        type: 'fade',
        rewind: true,
        speed: 800,
        easing: 'ease-in-out',

        autoplay: true,
        interval: 5000,
        pauseOnHover: true,
        pauseOnFocus: true,

        arrows: true,
        pagination: true,
        drag: true,
        keyboard: 'focused',
    }).mount();
});

document.querySelectorAll('.teaser-slider').forEach(element => {
    new Splide(element, {
        rewind: true,
        gap: 'var(--teaser-gap)',
        perPage: 1,
        mediaQuery: 'min',
        breakpoints: {
            768: { perPage: 2 },
            1200: { perPage: 3 },
        },
    }).mount();
});
