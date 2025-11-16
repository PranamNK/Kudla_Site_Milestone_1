document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const titleEl = document.getElementById("blog-title");
  const authorEl = document.getElementById("blog-author");
  const dateEl = document.getElementById("blog-date");
  const excerptEl = document.getElementById("blog-excerpt");
  const contentEl = document.getElementById("blog-content");
  const imageEl = document.getElementById("blog-image");

  const res = await fetch("../assets/data/blogs.json");
  const blogs = await res.json();

  const blog = blogs.find(b => b.id == id);

  if (!blog) {
    titleEl.textContent = "Blog Not Found";
    return;
  }

  imageEl.src = blog.image;
  titleEl.textContent = blog.title;
  authorEl.textContent = blog.author;
  dateEl.textContent = blog.date;
  excerptEl.textContent = blog.excerpt;
  contentEl.innerHTML = blog.content;
});
