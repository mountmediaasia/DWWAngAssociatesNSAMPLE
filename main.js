const select=s=>document.querySelector(s);const menu=select('.menu'),nav=select('nav');
function openMenu(on){menu.setAttribute('aria-expanded',on);nav.classList.toggle('open',on)}
menu.onclick=()=>openMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
function reveal(){const area=document.getElementById(location.hash.slice(1));if(area?.tagName==="DETAILS"){area.open=true;area.scrollIntoView()}}
window.onhashchange=reveal;reveal();