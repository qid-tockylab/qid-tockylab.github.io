const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-nav");
document.documentElement.classList.add("has-menu");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
navigation.addEventListener("click", closeMenu);
