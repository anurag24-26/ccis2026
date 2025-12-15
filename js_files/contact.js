const revealElements = document.querySelectorAll(".animate-on-scroll");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2, // 20% of element visible
    }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback--> show everything if IntersectionObserver is not supported
  revealElements.forEach((el) => el.classList.add("in-view"));
}
