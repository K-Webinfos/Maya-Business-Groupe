const menu=document.querySelector('.menu');const nav=document.querySelector('nav');menu?.addEventListener('click',()=>{nav.classList.toggle('open');menu.textContent=nav.classList.contains('open')?'✕':'☰'});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.textContent='☰'}));document.getElementById('year').textContent=new Date().getFullYear();
document.body.classList.add('intro-lock');
const intro=document.getElementById('introScreen');
const dismissIntro=()=>{if(!intro||intro.classList.contains('is-gone'))return;intro.classList.add('is-gone');document.body.classList.remove('intro-lock');window.setTimeout(()=>intro.remove(),900)};
document.getElementById('introSkip')?.addEventListener('click',dismissIntro);
window.setTimeout(dismissIntro,3600);
const revealTargets=document.querySelectorAll('.reveal,.card,.features>div,.about .logo-box,.about>div:last-child,.contact>div');
revealTargets.forEach((el,i)=>{if(!el.classList.contains('reveal'))el.classList.add('reveal');el.style.transitionDelay=`${Math.min(i%4,3)*90}ms`});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});revealTargets.forEach(el=>observer.observe(el))}else{revealTargets.forEach(el=>el.classList.add('visible'))}
