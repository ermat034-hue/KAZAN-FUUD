document.addEventListener('DOMContentLoaded',()=>{
 const it=Cart.items(),u=user()||{};
 if(!it.length){document.getElementById('sum').innerHTML=`<p>${t('empty')}</p>`;document.getElementById('f').style.display='none';return}
 document.getElementById('sum').innerHTML=it.map(i=>`<p>${i.p.e} ${i.p[LANG]} × ${i.q} — <b>${i.p.price*i.q} ${t('som')}</b></p>`).join('')+`<div class="total">${t('total')}: ${Cart.total()} ${t('som')}</div>`;
 const f=document.getElementById('f');f.name.value=u.name||'';f.phone.value=u.phone||'';
 f.onsubmit=e=>{e.preventDefault();
  const lines=it.map(i=>`• ${i.p[LANG]} × ${i.q} = ${i.p.price*i.q} ${t('som')}`).join('\n');
  const text=`KAZAN FOOD\n${t('order')}:\n${lines}\n${t('total')}: ${Cart.total()} ${t('som')}\n\n${t('name')}: ${f.name.value}\n${t('phone')}: ${f.phone.value}\n${t('address')}: ${f.address.value}\n${t('pay')}: ${f.pay.value}\n${t('comment')}: ${f.comment.value}`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`,'_blank');
  Cart.clear();alert(t('done'));location.href='index.html';
 };
});