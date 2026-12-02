document.addEventListener('DOMContentLoaded',()=>{
 const id=+new URLSearchParams(location.search).get('id'),p=PRODUCTS.find(x=>x.id==id),el=document.getElementById('product');
 if(!p){el.innerHTML=`<p>${t('notfound')}</p>`;return}
 document.title=p[LANG]+' — KAZAN FOOD';let n=1;
 el.innerHTML=`<div class="two box"><div class="big">${p.e}</div><div><h2 style="text-align:left">${p[LANG]}</h2><p style="font-size:18px;margin-bottom:16px">${p['d'+LANG]}</p><p class="total" style="text-align:left">${p.price} ${t('som')}</p>
 <div class="q"><button id="m">−</button><span id="n">1</span><button id="pl">+</button></div><br><button class="btn" id="add">🛒 ${t('add')}</button> <a href="cart.html" class="btn out">${t('cart')}</a></div></div>`;
 m.onclick=()=>{n=Math.max(1,n-1);document.getElementById('n').textContent=n};pl.onclick=()=>{n++;document.getElementById('n').textContent=n};
 add.onclick=()=>{Cart.add(p.id,n);toast(t('added'))};
 document.getElementById('related').innerHTML=PRODUCTS.filter(x=>x.cat==p.cat&&x.id!=p.id).slice(0,4).map(card).join('');
});