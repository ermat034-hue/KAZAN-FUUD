function drawCart(){
 const it=Cart.items(),el=document.getElementById('cartBox');
 if(!it.length){el.innerHTML=`<div class="box" style="text-align:center"><p style="font-size:60px">🛒</p><h3>${t('empty')}</h3><br><a href="products.html" class="btn">${t('menu')}</a></div>`;return}
 el.innerHTML=`<div class="box" style="overflow-x:auto"><table><tr><th>${t('dish')}</th><th>${t('price')}</th><th>${t('qty')}</th><th></th></tr>`+it.map(i=>`<tr><td>${i.p.e} ${i.p[LANG]}</td><td>${i.p.price*i.q} ${t('som')}</td><td class="q"><button onclick="chg(${i.p.id},${i.q-1})">−</button><span>${i.q}</span><button onclick="chg(${i.p.id},${i.q+1})">+</button></td><td><button onclick="chg(${i.p.id},0)" style="border:0;background:none;cursor:pointer;font-size:20px">🗑</button></td></tr>`).join('')+`</table><div class="total">${t('total')}: ${Cart.total()} ${t('som')}</div><a href="checkout.html" class="btn">${t('checkout')}</a></div>`;
}
function chg(id,q){Cart.set(id,q);drawCart()}
document.addEventListener('DOMContentLoaded',drawCart);