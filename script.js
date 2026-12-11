
document.getElementById("year").textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)";
    } else {
        nav.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)";
    }
});