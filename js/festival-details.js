document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const titleEl = document.getElementById("festivalTitle");
  const imgEl = document.getElementById("heroImage");
  const whenEl = document.getElementById("festivalWhen");
  const locEl = document.getElementById("festivalLocation");
  const contentEl = document.getElementById("festivalContent");
  const galleryEl = document.getElementById("festivalGallery");
  const mapContainer = document.getElementById("mapContainer");

  const response = await fetch("../assets/data/festivals.json");
  const festivals = await response.json();

  const fest = festivals.find(f => f.id == id);

  if (!fest) {
    document.body.innerHTML = "<h2>Festival Not Found</h2>";
    return;
  }

  titleEl.textContent = fest.name;
  imgEl.src = fest.hero;
  whenEl.textContent = "When: " + fest.month;
  locEl.textContent = "Location: " + fest.location_short;

  contentEl.innerHTML = fest.story;

  galleryEl.innerHTML = "";
  fest.gallery.forEach(img => {
    const el = document.createElement("img");
    el.src = img;
    galleryEl.appendChild(el);
  });

  mapContainer.innerHTML = `
    <iframe 
      src="https://www.google.com/maps?q=${encodeURIComponent(fest.mapQuery)}&output=embed"
      loading="lazy">
    </iframe>`;
});
