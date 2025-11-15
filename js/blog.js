document.addEventListener("DOMContentLoaded", () => {
  const blogGrid = document.getElementById("blogGrid");
  const searchInput = document.getElementById("blogSearch");

  // Fetch blog data
  fetch("../assets/data/blogs.json")
    .then(res => res.json())
    .then(blogs => {
      renderBlogs(blogs);

      // Search functionality
      searchInput.addEventListener("input", e => {
        const term = e.target.value.toLowerCase();
        const filtered = blogs.filter(blog =>
          blog.title.toLowerCase().includes(term) ||
          blog.excerpt.toLowerCase().includes(term) ||
          blog.author.toLowerCase().includes(term)
        );
        renderBlogs(filtered);
      });
    })
    .catch(err => console.error("Error loading blogs:", err));

  function renderBlogs(data) {
    blogGrid.innerHTML = "";

    if (data.length === 0) {
      blogGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#666;">No blogs found.</p>`;
      return;
    }

    data.forEach(blog => {
      const card = document.createElement("div");
      card.classList.add("blog-card");
      card.innerHTML = `
        <img src="${blog.image}" alt="${blog.title}" class="blog-img" />
        <div class="blog-info">
          <h3 class="blog-title">${blog.title}</h3>
          <p class="blog-meta">By ${blog.author} • ${new Date(blog.date).toLocaleDateString()}</p>
          <p class="blog-excerpt">${blog.excerpt}</p>
          <a href="${blog.link}" class="read-more">Read More →</a>
        </div>
      `;
      blogGrid.appendChild(card);
    });
  }
});
