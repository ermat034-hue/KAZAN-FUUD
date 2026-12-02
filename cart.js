const Cart={
 get(){try{return JSON.parse(localStorage.getItem('kf_cart'))||{}}catch(e){return{}}},
 save(c){localStorage.setItem('kf_cart',JSON.stringify(c));Cart.badge()},
 add(id,n=1){const c=Cart.get();c[id]=(c[id]||0)+n;Cart.save(c)},
 set(id,q){const c=Cart.get();if(q<=0)delete c[id];else c[id]=q;Cart.save(c)},
 clear(){Cart.save({})},
 items(){const c=Cart.get();return Object.keys(c).map(id=>({p:PRODUCTS.find(p=>p.id==id),q:c[id]})).filter(i=>i.p)},
 count(){return Cart.items().reduce((s,i)=>s+i.q,0)},
 total(){return Cart.items().reduce((s,i)=>s+i.q*i.p.price,0)},
 badge(){const b=document.getElementById('cartCount');if(b)b.textContent=Cart.count()}
};