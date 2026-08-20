if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
            .then(() => console.log("PWA lista"))
            .catch(error => console.error("Error registrando Service Worker:", error));
    });
}
