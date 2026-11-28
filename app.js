const $ = (id) => document.getElementById(id);

function setGreeting() {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 18) greeting = "Good afternoon";
  $("greeting").textContent = `${greeting} — welcome to Kobe & Coco Puff`;
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  $("theme-toggle").setAttribute("aria-pressed", String(isDark));
  $("theme-label")?.remove();
  $("theme-toggle").querySelector(".theme-label").textContent = isDark ? "Light mode" : "Dark mode";
  $("theme-toggle").querySelector(".theme-icon").textContent = isDark ? "☼" : "◐";
}

function initTheme() {
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("haze-coil-theme") || "light";
  } catch (error) {
    // The site still works if browser storage is unavailable.
  }
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  $("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("haze-coil-theme", next); } catch (error) {}
  });
}

function initMobileMenu() {
  const toggle = $("menu-toggle");
  const nav = $("primary-nav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

function initForm() {
  const form = $("contact-form");
  const status = $("form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !message) {
      status.className = "error";
      status.textContent = "Please complete all fields before sending.";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.className = "error";
      status.textContent = "Please enter a valid email address.";
      return;
    }

    status.className = "ok";
    status.textContent = `Thank you, ${name}. This demo form is working, but it does not send messages to a server.`;
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setGreeting();
  initTheme();
  initMobileMenu();
  initForm();
});
