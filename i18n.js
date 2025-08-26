const supportedLangs = ['es', 'en', 'fr'];
let currentLang = localStorage.getItem('lang') || 'es';
setDocumentLang(currentLang);

function setDocumentLang(lang) {
  document.documentElement.lang = lang;
}

function loadTranslations() {
  fetch(`./locales/${currentLang}.json`)
    .then(response => response.json())
    .then(translations => {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const keys = el.getAttribute('data-i18n').split('.');
        let text = translations;
        keys.forEach(k => {
          if (text) text = text[k];
        });
        if (text) {
          el.innerHTML = text;
        }
      });
    })
    .catch(err => console.error('Error loading translations', err));
}

function setLanguage(lang) {
  if (!supportedLangs.includes(lang)) return;
  currentLang = lang;
  localStorage.setItem('lang', lang);
  setDocumentLang(lang);
  loadTranslations();
}

document.addEventListener('DOMContentLoaded', loadTranslations);
