// Header gains a stronger surface once the page scrolls.
const header = document.getElementById("siteHeader");
const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Reveal-on-scroll; if IntersectionObserver is unavailable everything simply shows.
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("is-visible"));
}

// Mobile menu. The button only exists below the breakpoint (CSS), so this is
// inert on desktop where the nav is always visible.
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("site-nav");

if (navToggle && siteNav) {
  const setOpen = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
  };

  navToggle.addEventListener("click", () =>
    setOpen(navToggle.getAttribute("aria-expanded") !== "true")
  );

  // Escape closes it and returns focus to the button.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      navToggle.focus();
    }
  });

  // Leaving the small-screen layout must not strand the nav in a hidden state.
  const wide = window.matchMedia("(min-width: 1100px)");
  wide.addEventListener("change", (e) => e.matches && setOpen(false));
}
