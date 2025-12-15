AOS.init({ duration: 1000 });

// hero slider auto-rotation
const heroSlides = document.querySelectorAll(".hero-slide");
let heroIndex = 0;

if (heroSlides.length > 0) {
  setInterval(() => {
    heroSlides[heroIndex].style.opacity = "0";
    heroIndex = (heroIndex + 1) % heroSlides.length;
    heroSlides[heroIndex].style.opacity = "1";
  }, 4000);
}

// simple auto-scroll guest slider
const guestTrack = document.getElementById("guest-track");
if (guestTrack) {
  const cards = guestTrack.children;
  let guestIndex = 0;

  setInterval(() => {
    guestIndex = (guestIndex + 1) % cards.length;
    const offset = cards[0].offsetWidth + 24;
    guestTrack.style.transform = `translateX(-${guestIndex * offset}px)`;
  }, 3000);
}
