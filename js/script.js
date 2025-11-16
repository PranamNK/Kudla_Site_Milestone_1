const loginPanel = document.querySelector(".login-panel");
const backdrop = document.querySelector(".backdrop");
const openBtn = document.querySelector(".open-login");
const closeBtn = document.querySelector(".close-btn");
const cancelBtn = document.querySelector(".cancel-login");

openBtn.onclick = () => {
  loginPanel.classList.add("active");
  backdrop.classList.add("active");
};

closeBtn.onclick = () => {
  loginPanel.classList.remove("active");
  backdrop.classList.remove("active");
};

cancelBtn.onclick = () => {
  loginPanel.classList.remove("active");
  backdrop.classList.remove("active");
};

backdrop.onclick = () => {
  loginPanel.classList.remove("active");
  backdrop.classList.remove("active");
};
