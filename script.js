(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const lang = document.querySelector('.lang-toggle');
  let language = 'en';

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  lang?.addEventListener('click', () => {
    language = language === 'en' ? 'fa' : 'en';
    document.documentElement.lang = language;
    document.body.classList.toggle('fa', language === 'fa');
    document.querySelectorAll('[data-en][data-fa]').forEach(el => {
      el.textContent = el.dataset[language];
    });
    lang.textContent = language === 'en' ? 'فارسی' : 'English';
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();