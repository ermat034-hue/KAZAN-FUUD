document.addEventListener('DOMContentLoaded',()=>{
 const grid=document.getElementById('grid'),cb=document.getElementById('cats'),s=document.getElementById('search');
 let cat=new URLSearchParams(location.search).get('cat')||'all',term='';
 function draw(){
  if(cb)cb.innerHTML=`<button class="${cat=='all'?'on':''}" data-c="all">${t('all')}</button>`+Object.keys(CATS).map(c=>`<button class="${cat==c?'on':''}" data-c="${c}">${CATS[c][LANG]}</button>`).join('');
  let list=grid.dataset.home?PRODUCTS.filter(p=>p.hit).slice(0,8):PRODUCTS.filter(p=>(cat=='all'||p.cat==cat)&&p[LANG].toLowerCase().includes(term));
  grid.innerHTML=list.map(card).join('')||`<p>${t('notfound')}</p>`;
 }
 if(cb)cb.onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;draw()}};
 if(s)s.oninput=()=>{term=s.value.toLowerCase();draw()};
 draw();
});