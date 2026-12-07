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