const WA='996555822428';
const I18N={ru:{home:'Главная',menu:'Меню',about:'О нас',contact:'Контакты',cart:'Корзина',reg:'Регистрация',add:'В корзину',more:'Подробнее',all:'Все',som:'сом',added:'Добавлено в корзину ✓',
hero1:'Вкусная еда с доставкой',hero2:'Пицца, бургеры, национальные блюда, кофе и напитки',seeMenu:'Смотреть меню',popular:'Популярные блюда',cats:'Категории',
w1:'Быстрая доставка',w1d:'Привезём горячим за 30–40 минут',w2:'Свежие продукты',w2d:'Готовим каждый день из свежих ингредиентов',w3:'Заказ в WhatsApp',w3d:'Подтвердим заказ и ответим на вопросы',
aboutT:'О кафе KAZAN FOOD',aboutP:'KAZAN FOOD — уютное кафе, где готовят вкусную пиццу, сочные бургеры, плов, лагман, шашлык и ароматный кофе. Мы любим своё дело и делаем всё, чтобы вы возвращались снова и снова.',
contactT:'Контакты',call:'Позвонить',wa:'Написать в WhatsApp',addr:'Адрес',hours:'Часы работы',addrV:'г. Бишкек, ул. Примерная, 1',hoursV:'Ежедневно 09:00 – 23:00',
name:'Ваше имя',phone:'Телефон',pass:'Пароль',msg:'Сообщение',send:'Отправить',register:'Зарегистрироваться',logout:'Выйти из аккаунта',
empty:'Корзина пуста',total:'Итого',checkout:'Оформить заказ',order:'Ваш заказ',address:'Адрес доставки',comment:'Комментарий',pay:'Оплата',cash:'Наличными',card:'Картой курьеру',place:'Отправить заказ в WhatsApp',back:'← Назад в меню',search:'Поиск блюда...',qty:'Кол-во',price:'Цена',dish:'Блюдо',rights:'Все права защищены',notfound:'Ничего не найдено',done:'Заказ отправлен! Мы скоро свяжемся с вами.'},
en:{home:'Home',menu:'Menu',about:'About',contact:'Contacts',cart:'Cart',reg:'Sign up',add:'Add to cart',more:'Details',all:'All',som:'KGS',added:'Added to cart ✓',
hero1:'Delicious food delivered',hero2:'Pizza, burgers, national dishes, coffee and drinks',seeMenu:'View menu',popular:'Popular dishes',cats:'Categories',
w1:'Fast delivery',w1d:'Delivered hot in 30–40 minutes',w2:'Fresh ingredients',w2d:'Cooked daily from fresh products',w3:'Order via WhatsApp',w3d:'We confirm your order and answer questions',
aboutT:'About KAZAN FOOD',aboutP:'KAZAN FOOD is a cozy cafe serving tasty pizza, juicy burgers, plov, lagman, shashlik and aromatic coffee. We love what we do and want you to come back again and again.',
contactT:'Contacts',call:'Call us',wa:'Write on WhatsApp',addr:'Address',hours:'Opening hours',addrV:'Bishkek, Primernaya St. 1',hoursV:'Daily 09:00 – 23:00',
name:'Your name',phone:'Phone',pass:'Password',msg:'Message',send:'Send',register:'Sign up',logout:'Log out',
empty:'Your cart is empty',total:'Total',checkout:'Checkout',order:'Your order',address:'Delivery address',comment:'Comment',pay:'Payment',cash:'Cash',card:'Card to courier',place:'Send order to WhatsApp',back:'← Back to menu',search:'Search dish...',qty:'Qty',price:'Price',dish:'Dish',rights:'All rights reserved',notfound:'Nothing found',done:'Order sent! We will contact you soon.'}};
let LANG=localStorage.getItem('kf_lang')||'ru';
const t=k=>I18N[LANG][k]||k;
function setLang(l){localStorage.setItem('kf_lang',l);location.reload()}
function toast(m){const e=document.getElementById('toast');e.textContent=m;e.style.display='block';setTimeout(()=>e.style.display='none',1800)}
function addToCart(id){Cart.add(id);toast(t('added'))}
function card(p){return `<div class="card"><a href="product.html?id=${p.id}" class="pic">${p.e}</a><div class="cb"><h3>${p[LANG]}</h3><p>${p['d'+LANG]}</p><div class="row"><b>${p.price} ${t('som')}</b><button class="btn sm" onclick="addToCart(${p.id})">${t('add')}</button></div></div></div>`}
function user(){try{return JSON.parse(localStorage.getItem('kf_user'))}catch(e){return null}}
function regClick(){if(user()){if(confirm(t('logout')+'?')){localStorage.removeItem('kf_user');location.reload()}}else document.getElementById('modal').classList.add('open')}
function layout(){
 const page=location.pathname.split('/').pop()||'index.html',u=user();
 const L=(h,k)=>`<a href="${h}" class="${page==h?'on':''}">${t(k)}</a>`;
 document.body.insertAdjacentHTML('afterbegin',`<header><div class="wrap nav"><a href="index.html" class="logo">KAZAN <span>FOOD</span></a><button id="menuBtn" onclick="document.querySelector('nav').classList.toggle('open')">☰</button>
 <nav>${L('index.html','home')}${L('products.html','menu')}${L('about.html','about')}${L('contact.html','contact')}<a href="cart.html" class="${page=='cart.html'?'on':''}">🛒 ${t('cart')}<span id="cartCount">0</span></a>
 <button class="btn sm out" onclick="setLang('${LANG=='ru'?'en':'ru'}')">${LANG=='ru'?'EN':'RU'}</button><button class="btn sm" onclick="regClick()">${u?'👤 '+u.name:t('reg')}</button></nav></div></header>`);
 document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap">© 2026 KAZAN FOOD · ${t('rights')} · WhatsApp +${WA}</div></footer>
 <a class="wa" href="https://wa.me/${WA}" target="_blank" title="WhatsApp">💬</a><div id="toast"></div>
 <div id="modal" onclick="if(event.target==this)this.classList.remove('open')"><div class="box"><h2>${t('reg')}</h2><form onsubmit="return regSubmit(this)"><input name="name" placeholder="${t('name')}" required><input name="phone" type="tel" placeholder="${t('phone')}" required><input name="pass" type="password" placeholder="${t('pass')}" minlength="4" required><button class="btn" style="width:100%">${t('register')}</button></form></div></div>`);
 document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
 Cart.badge();
}
function regSubmit(f){localStorage.setItem('kf_user',JSON.stringify({name:f.name.value,phone:f.phone.value}));location.reload();return false}
document.addEventListener('DOMContentLoaded',layout); 