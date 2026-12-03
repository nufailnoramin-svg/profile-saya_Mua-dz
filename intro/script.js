document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const startBtn = document.getElementById("start-btn");
  const detailsBtn = document.getElementById("details-btn");
  const modal = document.getElementById("objectives-modal");
  const closeBtn = document.querySelector(".close-btn");
  const coverPhoto = document.getElementById("cover-photo");

  // 1. Dark / Light Mode Toggle
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  });

  // 2. Navigate to the main assignment page
  startBtn.addEventListener("click", () => {
    // Change 'main.html' to the actual filename of your next page
    window.location.href = "main.html";
  });

  // 3. Open & Close Objectives Modal
  detailsBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });

  // 4. Fallback placeholder if you haven't added your local photo yet
  coverPhoto.addEventListener("error", () => {
    coverPhoto.src =
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80";
  });
});
