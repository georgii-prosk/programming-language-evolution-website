// script.js
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".toc__item");

    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -80% 0px",
        threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const id = entry.target.getAttribute("id");
            const link = document.querySelector(`.toc__item[href="#${id}"]`);

            if (entry.isIntersecting && link) {
                navLinks.forEach((l) => l.classList.remove("active"));
                link.classList.add("active");
            }
        });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scroll", () => {
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        if (scrollPosition + windowHeight >= docHeight - 2) {
            navLinks.forEach((l) => l.classList.remove("active"));
            const lastLink = document.querySelector(
                '.toc__item[href="#conclusion"]',
            );
            if (lastLink) {
                lastLink.classList.add("active");
            }
        }
    });
});
