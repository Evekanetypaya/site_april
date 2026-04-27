document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector('.stock-container');
    container.style.opacity = "0";
    container.style.transition = "opacity 1.5s ease-in";
    
    setTimeout(() => {
        container.style.opacity = "1";
    }, 100);
});