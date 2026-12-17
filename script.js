const menuBtn = document.querySelector(".hamburger");
const closeBtn = document.querySelector(".close-menu");
const overlay = document.querySelector("#overlay");

menuBtn.addEventListener("click", () => {
  overlay.classList.add("active");
  menuBtn.classList.add("hide");
  closeBtn.classList.add("active");
  document.body.classList.add("menu-open");
});

closeBtn.addEventListener("click", () => {
  overlay.classList.remove("active");
  menuBtn.classList.remove("hide");
  closeBtn.classList.remove("active");
  document.body.classList.remove("menu-open");
});
