// Плавная смена цвета фона при прокрутке

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = documentHeight > 0
        ? scrollTop / documentHeight
        : 0;

    const startColor = {
        r: 135,
        g: 206,
        b: 235
    };

    const endColor = {
        r: 138,
        g: 108,
        b: 255
    };

    const r = Math.round(
        startColor.r +
        (endColor.r - startColor.r) * progress
    );

    const g = Math.round(
        startColor.g +
        (endColor.g - startColor.g) * progress
    );

    const b = Math.round(
        startColor.b +
        (endColor.b - startColor.b) * progress
    );

    document.body.style.backgroundColor =
        `rgb(${r}, ${g}, ${b})`;
});


// Появление блоков при прокрутке

const revealElements =
    document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }

        });

    },
    {
        threshold: 0.2
    }
);

revealElements.forEach((element) => {
    observer.observe(element);
});


// Мобильное меню

const menuToggle =
    document.querySelector(".menu-toggle");

const mainNav =
    document.querySelector(".main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });
}


// Закрываем меню после нажатия на ссылку

const navLinks =
    document.querySelectorAll(".main-nav a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {
        mainNav.classList.remove("active");

        if (menuToggle) {
            menuToggle.classList.remove("active");
        }
    });

});

