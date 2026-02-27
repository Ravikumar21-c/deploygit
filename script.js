document.querySelectorAll(".image-grid img").forEach((img) => {
    img.addEventListener("mouseenter", () => {
        img.classList.add("is-hovered");
    });
    img.addEventListener("mouseleave", () => {
        img.classList.remove("is-hovered");
    });
});