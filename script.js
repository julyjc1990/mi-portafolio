const btn = document.getElementById("btnColor");

const colors = [
  "linear-gradient(135deg, #141e30, #243b55)",
  "linear-gradient(135deg, #ff416c, #ff4b2b)",
  "linear-gradient(135deg, #00c6ff, #0072ff)",
  "linear-gradient(135deg, #7f00ff, #e100ff)"
];

let index = 0;

btn.addEventListener("click", () => {
  index = (index + 1) % colors.length;
  document.body.style.background = colors[index];
});
