const button = document.getElementById("art-button");
const preview = document.getElementById("art-preview");

button.addEventListener("click", function () {
  preview.hidden = !preview.hidden;
  if (preview.hidden) {
    button.textContent = "Show larger image";
  } else {
    button.textContent = "Hide larger image";
  }
});
