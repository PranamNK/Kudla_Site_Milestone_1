document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("festivalsGrid");
  const search = document.getElementById("festivalSearch");

  let festivals = [];

  try {
    const res = await fetch("../assets/data/festivals.json");
    festivals = await res.json();
  } catch (e) {
    grid.innerHTML = "<p>Error loading festivals.</p>";
    return;
  }

  function render(list) {
    grid.innerHTML = "";
    list.forEach(f => {
      const card = document.createElement("div");
      card.className = "festival-card";

      card.innerHTML = `
        <img src="${f.hero}" alt="">
        <div class="info">
          <h3>${f.name}</h3>
          <p>${f.teaser}</p>
        </div>
      `;

      card.addEventListener("click", () => {
        window.location.href = `festival-details.html?id=${f.id}`;
      });

      grid.appendChild(card);
    });
  }

  render(festivals);

  search.addEventListener("input", () => {
    const q = search.value.toLowerCase();
    const filtered = festivals.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.teaser.toLowerCase().includes(q)
    );
    render(filtered);
  });
});
