document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const placeName = params.get("name");
  if (!placeName) return;

  const title = document.getElementById("hero-title");
  const tagline = document.getElementById("hero-tagline");
  const heroImg = document.getElementById("hero-img");
  const desc = document.getElementById("place-desc");
  const gallery = document.getElementById("gallery");
  const mapFrame = document.getElementById("place-map");

  try {
    const res = await fetch("../assets/data/placeDetails.json");
    const data = await res.json();
    let place = data.find(p => p.name.toLowerCase() === placeName.toLowerCase());

    if (!place) {
      // fallback to short list if not found
      const res2 = await fetch("../assets/data/places.json");
      const fallback = await res2.json();
      place = fallback.find(p => p.name.toLowerCase() === placeName.toLowerCase());
    }

    if (!place) {
      title.textContent = "Place not found";
      return;
    }

    // Hero
    heroImg.src = (place.gallery && place.gallery[0]) || place.img;
    title.textContent = place.name;
    tagline.textContent = place.overview || place.desc;

    // About section
    let content = `
      <h2>About ${place.name}</h2>
      <p>${place.history || place.desc}</p>
    `;

    if (place.highlights) {
      content += `
        <h3>Highlights:</h3>
        <ul>${place.highlights.map(h => `<li>${h}</li>`).join("")}</ul>`;
    }

    if (place.activities) {
      content += `
        <h3>Things to Do:</h3>
        <ul>${place.activities.map(a => `<li>${a}</li>`).join("")}</ul>`;
    }

    desc.innerHTML = content;

    // Gallery
    gallery.innerHTML = (place.gallery || [place.img])
      .map(url => `<img src="${url}" alt="${place.name}">`)
      .join("");

    // Map
    if (place.map) {
      mapFrame.src = place.map;
    } else {
      mapFrame.outerHTML = "<p style='color:#777;'>Map unavailable for this place.</p>";
    }

  } catch (err) {
    console.error("Error loading place details:", err);
  }
});
