const languageButton=document.querySelector('.language');
const menuButton=document.querySelector('.menu-button');
const nav=document.querySelector('.nav');
let language='en';

function setLanguage(next){
  language=next;
  document.documentElement.lang=next==='en'?'en':'zh-CN';
  document.querySelectorAll('[data-en][data-zh]').forEach(el=>{el.innerHTML=el.dataset[next]});
  languageButton.innerHTML=next==='en'?'<strong>EN</strong><span>/</span>中文':'EN<span>/</span><strong>中文</strong>';
  localStorage.setItem('preferredLanguage',next);
}

languageButton.addEventListener('click',()=>setLanguage(language==='en'?'zh':'en'));
menuButton.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
});
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));
setLanguage(localStorage.getItem('preferredLanguage')||'en');
