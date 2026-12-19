const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.getElementById("site-menu");

if (menuToggle && siteMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = siteMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

const starfield = document.getElementById("starfield");

if (starfield) {
    for (let i = 0; i < 800; i++) {
        const star = document.createElement("div");
        star.className = "star";
        const size = Math.random() < 0.8 ? Math.random() * 1.5 + 0.5 : Math.random() * 2 + 1.5;
        star.style.cssText = `left: ${Math.random() * 100}%; top: ${Math.random() * 100}%; width: ${size}px; height: ${size}px; --op: ${Math.random() * 0.6 + 0.2}; --dur: ${Math.random() * 4 + 2}s; animation-delay: ${Math.random() * 5}s;`;
        starfield.appendChild(star);
    }
}
