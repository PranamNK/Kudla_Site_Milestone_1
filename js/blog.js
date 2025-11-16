document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("blogsContainer");

  try {
    const res = await fetch("../assets/data/blogs.json");
    const blogs = await res.json();

    container.innerHTML = "";

    blogs.forEach(blog => {
      const card = document.createElement("div");
      card.className = "blog-card";

      card.innerHTML = `
        <img src="${blog.image}" alt="${blog.title}">
        <div class="blog-info">
          <h3>${blog.title}</h3>
          <p class="date">${blog.date}</p>
          <p class="excerpt">${blog.excerpt}</p>
          <button class="read-more" data-id="${blog.id}">Read More</button>
        </div>
      `;

      card.querySelector(".read-more").addEventListener("click", () => {
        window.location.href = `blog-details.html?id=${blog.id}`;
      });

      container.appendChild(card);
    });

  } catch (err) {
    container.innerHTML = "<p>Error loading blogs.</p>";
  }
});
