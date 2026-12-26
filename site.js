// Edit this text to change the note shown on every page.
const cornerNote = document.createElement("div");
cornerNote.className = "corner-note";
cornerNote.textContent = "Hover over specific areas for asset images!";
document.body.appendChild(cornerNote);

const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.getElementById("site-menu");

if (menuToggle && siteMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = siteMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

const starfield = document.getElementById("starfield");

document.querySelectorAll(".hover-image").forEach((block) => {
    const preview = block.querySelector(":scope > .hover-image-preview");
    if (!preview) return;
    const placeholder = document.createComment("hover image preview");
    preview.before(placeholder);
    let showTimer;
    let pointerInside = false;
    let focusInside = false;

    function positionPreview() {
        const previewRect = preview.getBoundingClientRect();
        const blockRect = block.getBoundingClientRect();
        const height = previewRect.height;
        const aboveBlock = blockRect.top - height - 10;
        const top = Math.max(0, Math.min(aboveBlock, window.innerHeight - height));
        const left = preview.classList.contains("faction-sheet-preview") ? 0
            : Math.max(0, Math.min(blockRect.left + (blockRect.width - previewRect.width) / 2,
                window.innerWidth - previewRect.width));
        preview.style.setProperty("--preview-top", `${top}px`);
        preview.style.setProperty("--preview-left", `${left}px`);
    }

    function schedulePreview() {
        clearTimeout(showTimer);
        showTimer = setTimeout(() => {
            document.body.appendChild(preview);
            positionPreview();
            preview.classList.add("is-visible");
        }, 600);
    }

    preview.addEventListener("load", () => {
        if (preview.classList.contains("is-visible")) positionPreview();
    });
    preview.querySelectorAll("img").forEach((image) => image.addEventListener("load", () => {
        if (preview.classList.contains("is-visible")) positionPreview();
    }));
    window.addEventListener("resize", () => {
        if (preview.classList.contains("is-visible")) positionPreview();
    });

    function hidePreview() {
        if (pointerInside || focusInside) return;
        clearTimeout(showTimer);
        preview.classList.remove("is-visible");
        placeholder.after(preview);
    }

    block.addEventListener("pointerenter", () => {
        pointerInside = true;
        if (!preview.classList.contains("is-visible")) schedulePreview();
    });
    block.addEventListener("pointerleave", () => {
        pointerInside = false;
        hidePreview();
    });
    block.addEventListener("focusin", () => {
        focusInside = true;
        if (!preview.classList.contains("is-visible")) schedulePreview();
    });
    block.addEventListener("focusout", (event) => {
        if (!block.contains(event.relatedTarget)) {
            focusInside = false;
            hidePreview();
        }
    });
});

if (starfield) {
    for (let i = 0; i < 800; i++) {
        const star = document.createElement("div");
        star.className = "star";
        const size = Math.random() < 0.8 ? Math.random() * 1.5 + 0.5 : Math.random() * 2 + 1.5;
        star.style.cssText = `left: ${Math.random() * 100}%; top: ${Math.random() * 100}%; width: ${size}px; height: ${size}px; --op: ${Math.random() * 0.6 + 0.2}; --dur: ${Math.random() * 4 + 2}s; animation-delay: ${Math.random() * 5}s;`;
        starfield.appendChild(star);
    }
}
