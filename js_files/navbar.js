// navbar.js

// Fetch the navbar partial and then initialise behaviour
fetch("navbar.html")
  .then((response) => response.text())
  .then((html) => {
    const container = document.getElementById("navbar");
    container.innerHTML = html;
    initNavbar();
  })
  .catch((err) => {
    console.error("Failed to load navbar:", err);
  });

function initNavbar() {
  const nav = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");

  if (!nav || !menuToggle || !mobileMenu || !iconOpen || !iconClose) {
    console.warn("Navbar elements not found");
    return;
  }

  // Scroll effect on navbar
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.classList.add("nav-scrolling");
    } else {
      nav.classList.remove("nav-scrolling");
    }
  });

  // Lock/unlock body scroll when mobile menu open
  function setBodyScrollLock(lock) {
    document.body.style.overflow = lock ? "hidden" : "auto";
  }

  let mobileMenuOpen = false;

  // Toggle mobile menu
  menuToggle.addEventListener("click", () => {
    mobileMenuOpen = !mobileMenuOpen;

    if (mobileMenuOpen) {
      mobileMenu.classList.remove("hidden");
      iconOpen.classList.add("hidden");
      iconClose.classList.remove("hidden");
      setBodyScrollLock(true);
    } else {
      mobileMenu.classList.add("hidden");
      iconOpen.classList.remove("hidden");
      iconClose.classList.add("hidden");
      setBodyScrollLock(false);
    }
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenuOpen = false;
      mobileMenu.classList.add("hidden");
      iconOpen.classList.remove("hidden");
      iconClose.classList.add("hidden");
      setBodyScrollLock(false);
    });
  });

  // Highlight active links
  function setActiveLinks() {
    const path = window.location.pathname || "/";
    const allDesktopLinks = document.querySelectorAll(".nav-link");
    const allMobileLinks = document.querySelectorAll(".mobile-nav-link");

    allDesktopLinks.forEach((link) => {
      const linkPath = link.getAttribute("data-path");
      link.classList.toggle("active", linkPath === path);
    });

    allMobileLinks.forEach((link) => {
      const linkPath = link.getAttribute("data-path");
      link.classList.toggle("active", linkPath === path);
    });
  }

  setActiveLinks();
}
