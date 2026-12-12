(() => {
  const root = document.documentElement;
  const languageButton = document.querySelector('.language-switch');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const year = document.getElementById('year');

  const setLanguage = (language) => {
    const isPersian = language === 'fa';
    root.lang = language;
    root.dir = isPersian ? 'rtl' : 'ltr';
    document.body.classList.toggle('rtl', isPersian);
    document.querySelectorAll('[data-en][data-fa]').forEach((element) => {
      const value = element.dataset[isPersian ? 'fa' : 'en'];
      if (value !== undefined) element.innerHTML = value;
    });
    languageButton.textContent = isPersian ? 'EN' : 'فا';
    languageButton.setAttribute('aria-label', isPersian ? 'Switch to English' : 'تغییر زبان به فارسی');
    document.title = isPersian
      ? 'POGC | ریشه‌دار در پارس، گشوده به روی جهان'
      : 'POGC | Rooted in Persia, Open to the World';
    try { localStorage.setItem('pogc-language', language); } catch (_) { /* Storage may be unavailable. */ }
  };

  languageButton.addEventListener('click', () => setLanguage(root.lang === 'fa' ? 'en' : 'fa'));
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
  year.textContent = new Date().getFullYear();

  let savedLanguage = 'en';
  try { savedLanguage = localStorage.getItem('pogc-language') || 'en'; } catch (_) { /* Default to English. */ }
  setLanguage(savedLanguage);
})();
