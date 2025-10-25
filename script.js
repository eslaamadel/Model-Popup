let closeBtn = document.getElementById("close-model");
let openBtn = document.getElementById("open-model");
let overlayEl = document.getElementById("overlay");
closeBtn.addEventListener("click", () => {
  overlayEl.style.display = "none";
});
openBtn.addEventListener("click", () => {
  // overlayEl.style.removeProperty("display"); // method to remove inline style
  overlayEl.style.display = "";
});
