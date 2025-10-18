const openBtn = document.getElementById("openBtn");
const letter = document.querySelector(".letter");

openBtn.addEventListener("click", () => {
  letter.classList.toggle("open");
});