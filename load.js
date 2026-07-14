
window.addEventListener("load", () => {
    const loadingScreen = document.getElementById("loading");
    const mainContent = document.getElementById("main-content");

    setTimeout(() => {
        loadingScreen.classList.add("hidden");
        mainContent.classList.remove("hidden");
    }, 1500); 
});