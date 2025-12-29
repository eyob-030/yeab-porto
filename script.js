document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  function applyMode(mode){
    body.classList.remove('white-mode','black-mode');
    if(mode==='white') body.classList.add('white-mode');
    else body.classList.add('black-mode');

    if(mode==='white'){
      themeToggle.textContent='🌙';
      themeToggle.classList.remove('btn-outline-light');
      themeToggle.classList.add('btn-outline-dark');
    } else {
      themeToggle.textContent='☀️';
      themeToggle.classList.remove('btn-outline-dark');
      themeToggle.classList.add('btn-outline-light');
    }

    try{ localStorage.setItem('preferredTheme',mode); }catch(e){}
  }

  const saved=(function(){try{return localStorage.getItem('preferredTheme');}catch(e){return null;}})();
  if(saved==='white') applyMode('white'); else applyMode('black');

  themeToggle.addEventListener('click',()=>{applyMode(body.classList.contains('white-mode')?'black':'white');});

  document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',function(e){
      e.preventDefault();
      const target=document.querySelector(this.getAttribute('href'));
      if(!target) return;
      target.scrollIntoView({behavior:'smooth',block:'start'});
      const bsCollapse=document.querySelector('.navbar-collapse');
      if(bsCollapse && bsCollapse.classList.contains('show')){
        const toggler=document.querySelector('.navbar-toggler'); if(toggler) toggler.click();
      }
    });
  });

  const yearEl=document.getElementById('year'); if(yearEl) yearEl.textContent=new Date().getFullYear();

  const contactForm=document.getElementById('contactForm');
  if(contactForm) contactForm.addEventListener('submit',(e)=>{e.preventDefault();alert('Thanks! (demo)');contactForm.reset();});
});
