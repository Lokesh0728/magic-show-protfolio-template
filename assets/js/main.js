const html = document.documentElement;

// THEME
if (localStorage.theme === "dark") {
  html.classList.add("dark");
}

const themeBtn = document.getElementById("theme-toggle");

themeBtn?.addEventListener("click", () => {
  html.classList.toggle("dark");

  localStorage.theme = html.classList.contains("dark")
    ? "dark"
    : "light";
});


// RTL / LTR SYSTEM
const savedDir = localStorage.direction || "ltr";
html.setAttribute("dir", savedDir);

const rtlButtons = [
  document.getElementById("rtl-toggle"),
  document.getElementById("mobile-rtl-toggle")
];

rtlButtons.forEach(btn => {
  btn?.addEventListener("click", () => {
    const newDir =
      html.getAttribute("dir") === "ltr"
        ? "rtl"
        : "ltr";

    html.setAttribute("dir", newDir);
    localStorage.direction = newDir;
  });
});

// MOBILE MENU
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn?.addEventListener("click", () => {
  mobileMenu?.classList.toggle("hidden");
});


