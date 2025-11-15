document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const placeName = params.get("name");

  const title = document.getElementById("place-title");
  const desc = document.getElementById("place-desc");
  const image = document.getElementById("place-img");
  const locationLink = document.getElementById("place-location");

  if (!placeName) {
    title.textContent = "Place not found.";
    return;
  }

  try {
    const response = await fetch("../assets/data/places.json");
    const places = await response.json();

    // Find matching place
    const place = places.find(p => p.name.toLowerCase() === placeName.toLowerCase());

    if (!place) {
      title.textContent = "Place not found.";
      return;
    }

    // Update content dynamically
    title.textContent = place.name;
    desc.textContent = place.desc;
    image.src = place.img;
    image.alt = place.name;

    // Auto-generate Google Maps search link
    const mapsQuery = encodeURIComponent(place.name + " Mangalore");
    locationLink.href = `https://www.google.com/maps?q=${mapsQuery}`;
    locationLink.textContent = "View on Google Maps";

  } catch (err) {
    console.error("❌ Error loading place details:", err);
    title.textContent = "Error loading place details.";
  }
});
