let count = 0;
function addToCart() {
  count++;
  document.getElementById("count").innerText = count;
}

// Service Worker Registration
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(reg => console.log("SW Registered"))
      .catch(err => console.error("SW Registration Failed", err));
  });
}

// Push Notification Logic
const notifyBtn = document.getElementById("notify-btn");
notifyBtn.addEventListener("click", () => {
  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification("ShopEasy Pro", {
          body: "Great! You will now receive exclusive deals.",
          icon: "https://cdn-icons-png.flaticon.com/512/1041/1041884.png"
        });
      });
    }
  });
});

// Install App Logic
let deferredPrompt;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = 'block';
});

installBtn.addEventListener('click', () => {
  installBtn.style.display = 'none';
  deferredPrompt.prompt();
});

// Offline/Online Detection
window.addEventListener('offline', () => {
  document.body.style.filter = 'grayscale(1)';
  console.log("App is offline");
});

window.addEventListener('online', () => {
  document.body.style.filter = 'none';
  console.log("App is back online");
});