document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("placesGrid");
  const searchInput = document.getElementById("searchInput");

  try {
    const res = await fetch("../assets/data/places.json");
    const places = await res.json();

    function renderPlaces(filter = "") {
      grid.innerHTML = "";

      const filtered = places.filter(p =>
        p.name.toLowerCase().includes(filter.toLowerCase())
      );

      if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; text-align:center;">No places found.</p>`;
        return;
      }

      filtered.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("place-card");
        card.innerHTML = `
          <img src="${p.img}" alt="${p.name}">
          <div class="place-info">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
          </div>
        `;
        card.addEventListener("click", () => {
          window.location.href = `place-details.html?name=${encodeURIComponent(p.name)}`;
        });
        grid.appendChild(card);
      });
    }

    // Search functionality
    searchInput.addEventListener("input", e => renderPlaces(e.target.value));

    // Initial load
    renderPlaces();
  } catch (err) {
    console.error("Error loading places:", err);
  }
});
