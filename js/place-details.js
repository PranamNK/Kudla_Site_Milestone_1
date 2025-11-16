document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const placeName = params.get("name");

  if (!placeName) {
    alert("No place selected!");
    return;
  }

  const data = await fetch("../assets/data/placeDetails.json")
    .then(res => res.json())
    .catch(err => console.error("JSON Load Error:", err));

  const place = data.find(p => p.name.toLowerCase() === placeName.toLowerCase());

  if (!place) {
    document.body.innerHTML = "<h2>Place not found.</h2>";
    return;
  }

  document.getElementById("banner-img").src = place.gallery?.[0] || place.img;
  document.getElementById("place-title").textContent = place.name;
  document.getElementById("place-tagline").textContent = place.tagline || "";
  document.getElementById("about-title").textContent = place.name;

  const descContainer = document.getElementById("place-description");
  place.description.forEach(paragraph => {
    const p = document.createElement("p");
    p.innerHTML = paragraph;
    descContainer.appendChild(p);
  });

  document.getElementById("place-history").textContent = place.history;

  populateList("place-highlights", place.highlights);

  populateList("place-things", place.thingsToDo);

  populateList("place-tips", place.tips);

  populateList("place-festivals", place.festivals);

  const gal = document.getElementById("place-gallery");
  place.gallery.forEach(img => {
    const image = document.createElement("img");
    image.src = img;
    gal.appendChild(image);
  });

  document.getElementById("map-frame").src = place.mapEmbed;

  const faqBox = document.getElementById("place-faq");
  place.faq.forEach(f => {
    const item = document.createElement("div");
    item.classList.add("faq-item");

    item.innerHTML = `
      <div class="faq-question">• ${f.q}</div>
      <div class="faq-answer">${f.a}</div>
    `;

    item.querySelector(".faq-question").addEventListener("click", () => {
      const ans = item.querySelector(".faq-answer");
      ans.style.display = ans.style.display === "block" ? "none" : "block";
    });

    faqBox.appendChild(item);
  });
});

function populateList(id, items = []) {
  const ul = document.getElementById(id);
  items.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i;
    ul.appendChild(li);
  });
}
