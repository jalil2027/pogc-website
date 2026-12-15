(function(){
  const root=document.documentElement, selector=document.getElementById('site-language');
  const note=document.getElementById('language-note'), menu=document.querySelector('.main-nav');
  const menuButton=document.querySelector('.menu-toggle'), year=document.getElementById('year');
  if(year) year.textContent=new Date().getFullYear();
  const supported=['en','fa','ar','es','fr','de','zh-CN'];
  const rtl=['fa','ar'];
  const notes={en:'More languages are being prepared.',fa:'زبان‌های دیگر به‌تدریج آماده می‌شوند.',ar:'يجري إعداد لغات أخرى تدريجياً.',es:'Se están preparando más idiomas.',fr:'D’autres langues sont en préparation.',de:'Weitere Sprachen werden vorbereitet.', 'zh-CN':'更多语言正在准备中。'};
  function applyLanguage(lang,save){
    if(!supported.includes(lang)) return;
    root.lang=lang; root.dir=rtl.includes(lang)?'rtl':'ltr';
    document.body.classList.toggle('rtl',rtl.includes(lang));
    document.querySelectorAll('[data-en]').forEach(el=>{
      const attrLang=lang==='zh-CN'?'zh-cn':lang;
      const value=el.getAttribute('data-'+attrLang);
      if(value!==null) el.innerHTML=value;
    });
    if(selector) selector.value=lang;
    if(note) note.textContent=notes[lang]||notes.en;
    if(save){try{localStorage.setItem('pogc-site-language',lang)}catch(e){}}
  }
  if(selector){
    let initial='en';
    try{const saved=localStorage.getItem('pogc-site-language');if(supported.includes(saved))initial=saved}catch(e){}
    selector.addEventListener('change',()=>{
      const chosen=selector.value;
      if(supported.includes(chosen)) applyLanguage(chosen,true);
      else {selector.value=root.lang;if(note)note.textContent='This translation is not ready yet. / این ترجمه هنوز آماده نیست.';}
    });
    applyLanguage(initial,false);
  }
  if(menuButton&&menu){
    menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
  }
})();
