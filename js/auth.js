const loginPanel = document.querySelector(".login-panel");
const backdrop = document.querySelector(".backdrop");
const hero = document.querySelector(".wrap-blur");

const openBtn = document.querySelector(".open-login");
const closeBtn = document.querySelector(".close-btn");
const cancelBtn = document.querySelector(".close-login");
const loginSubmit = document.getElementById("loginSubmit");

openBtn.onclick = () => {
  loginPanel.classList.add("active");
  backdrop.classList.add("active");
  hero.classList.add("active");
};

closeBtn.onclick = closeLogin;
cancelBtn.onclick = closeLogin;
backdrop.onclick = closeLogin;

function closeLogin() {
  loginPanel.classList.remove("active");
  backdrop.classList.remove("active");
  hero.classList.remove("active");
}

loginSubmit.onclick = () => {
  window.location.href = "pages/home.html";
};
