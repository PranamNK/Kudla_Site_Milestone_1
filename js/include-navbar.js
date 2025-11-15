document.addEventListener("DOMContentLoaded", () => {
  const navbarContainer = document.createElement("div");
  navbarContainer.id = "navbar-container";
  document.body.prepend(navbarContainer);

  const currentPath = window.location.pathname;
  const inPages = currentPath.includes("/pages/");
  const navbarPath = inPages ? "../components/navbar.html" : "./components/navbar.html";

  console.log("Fetching navbar from:", navbarPath);

  fetch(navbarPath)
    .then(res => {
      if (!res.ok) throw new Error(`Navbar file not found at ${navbarPath}`);
      return res.text();
    })
    .then(html => {
      navbarContainer.innerHTML = html;

      const currentPage = currentPath.split("/").pop();
      navbarContainer.querySelectorAll(".nav-link").forEach(link => {
        const linkPage = link.getAttribute("data-page");
        if (linkPage === currentPage) link.classList.add("active");
      });
    })
    .catch(err => console.error("❌ Navbar Load Error:", err));
});
