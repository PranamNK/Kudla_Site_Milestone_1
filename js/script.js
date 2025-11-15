// Scroll to login section
document.querySelector(".scroll-btn").addEventListener("click", () => {
  document.getElementById("loginSection").scrollIntoView({ behavior: "smooth" });
});

// Redirect after login
document.querySelector(".login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  window.location.href = "pages/home.html";
});
