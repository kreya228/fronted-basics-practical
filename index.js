const img = document.getElementById("myImage");
const btn = document.getElementById("btn");

window.onload = () => {
  const savedState = sessionStorage.getItem("imgVisible");

  if (savedState === "hidden") {
    img.style.display = "none";
    btn.textContent = "Show Image";
  } else {
    img.style.display = "block";
    btn.textContent = "Hide Image";
  }
};

btn.addEventListener("click", () => {
  if (img.style.display === "none") {
    img.style.display = "block";
    btn.textContent = "Hide Image";
    sessionStorage.setItem("imgVisible", "visible");
  } else {
    img.style.display = "none";
    btn.textContent = "Show Image";
    sessionStorage.setItem("imgVisible", "hidden");
  }
});