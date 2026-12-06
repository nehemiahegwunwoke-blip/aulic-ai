const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );
        primaryNavigation.classList.toggle("is-open", !isExpanded);
    });

    primaryNavigation.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            primaryNavigation.classList.remove("is-open");
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(
        ".hero-content > *, .about-content, .about-card, footer > *"
    );
    const prefersReducedMotion = typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Keep content visible when animation is unsupported or not wanted.
    if (
        !elements.length ||
        !("IntersectionObserver" in window) ||
        prefersReducedMotion
    ) {
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    });

    elements.forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
    });
});