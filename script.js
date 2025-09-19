const toggleBtn = document.getElementById("toggle-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

// Toggle sidebar
toggleBtn.addEventListener("click", () => {
sidebar.classList.toggle("active");
overlay.classList.toggle("active");
});

// Close sidebar when clicking overlay
overlay.addEventListener("click", () => {
sidebar.classList.remove("active");
overlay.classList.remove("active");
});
