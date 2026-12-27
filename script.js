const languageToggle = document.getElementById("languageToggle");
let currentLanguage = "ar";
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  languageToggle.textContent = language === "ar" ? "EN" : "عربي";
  languageToggle.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
}
languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "ar" ? "en" : "ar"));

/* Progressive reveal animations: content remains visible if JS/observer is unavailable. */
document.documentElement.classList.add("js-motion");
const revealTargets = document.querySelectorAll(
  ".trust-strip, .section-kicker, .section-grid, .section-heading, .care-card, .promo-card, .contact-section, .contact-details, .site-footer"
);
revealTargets.forEach((element) => element.classList.add("reveal-on-scroll"));
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}
