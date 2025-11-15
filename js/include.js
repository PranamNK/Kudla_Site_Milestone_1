// Dynamically inject navbar
document.addEventListener("DOMContentLoaded", () => {
  const navbarContainer = document.createElement("div");
  navbarContainer.id = "navbar-container";
  document.body.prepend(navbarContainer);

  fetch("../components/navbar.html")
    .then(response => response.text())
    .then(html => {
      navbarContainer.innerHTML = html;

      // Highlight the active page
      const currentPage = window.location.pathname.split("/").pop();
      const links = navbarContainer.querySelectorAll(".nav-link");

      links.forEach(link => {
        const linkPage = link.getAttribute("data-page");
        if (linkPage === currentPage) {
          link.classList.add("active");
        }
      });
    })
    .catch(err => console.error("Error loading navbar:", err));
});
