// script.js
document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Nav active section
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sectionIds = navLinks
    .map((a) => a.getAttribute("href"))
    .filter(Boolean)
    .map((href) => href.replace("#", ""));
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach((a) => a.classList.remove("active"));
    const active = document.querySelector(`.nav-link[href="#${id}"]`);
    if (active) active.classList.add("active");
  };

  if (sections.length) setActive(sections[0].id);

  const observer = new IntersectionObserver(
    (entries) => {
      // pick the most visible intersecting section
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];
      if (visible?.target?.id) setActive(visible.target.id);
    },
    {
      root: null,
      rootMargin: "-30% 0px -55% 0px",
      threshold: [0.2, 0.35, 0.5, 0.65],
    }
  );

  sections.forEach((s) => observer.observe(s));

  // Back to top button
  const btn = document.querySelector(".back-to-top");
  const toggleBtn = () => {
    if (!btn) return;
    btn.style.display = window.scrollY > 600 ? "grid" : "none";
  };
  toggleBtn();
  window.addEventListener("scroll", toggleBtn, { passive: true });

  btn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});