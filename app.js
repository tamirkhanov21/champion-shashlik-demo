(()=>{
const D=window.DATA,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rub=n=>Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g,' ')+' ₽';
const P={};D.products.forEach(p=>P[p.id]=p);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kgPrice=id=>{const v=P[id].v.find(v=>v.l==='1 кг');return v?v.p:P[id].v[0].p};
/* ---------- toast ---------- */
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
/* ---------- categories ---------- */
const cats=[{id:'sets',t:'Сеты и банкеты'},...D.sections.map(s=>({id:s.id,t:s.t})),{id:'box',t:'Бокс'},{id:'delivery',t:'Доставка'},{id:'trust',t:'Отзывы'},{id:'find',t:'Как нас найти'}];
$('#catsIn').innerHTML=cats.map(c=>`<a href="#${c.id}" data-c="${c.id}">${esc(c.t)}</a>`).join('');
/* ---------- product cards ---------- */
const servTxt=v=>v.s?`≈ ${v.s} перс.<sup>*</sup>`:'1 порция';
function card(p,i){
 const v=p.v[0];
 return `<article class="card rv" style="--d:${(i%3)*.07}s" data-id="${p.id}">
 <div class="ph" data-open="${p.id}"><img loading="lazy" decoding="async" src="${p.img}" alt="${esc(p.n)}" onload="this.classList.add('ld')"></div>
 <div class="cb"><h3 data-open="${p.id}">${esc(p.n)}</h3>${p.d?`<p class="ds">${esc(p.d)}</p>`:''}
 ${p.v.length>1?`<div class="vars">${p.v.map((x,j)=>`<button data-vi="${j}" class="${j?'':'on'}">${esc(x.l)}</button>`).join('')}</div>`:''}
 <div class="meta" data-meta>${metaHtml(v)}</div>
 <div class="buy"><span class="price" data-pr>${rub(v.p)}</span><button class="add" data-add="${p.id}">＋ В корзину</button></div></div></article>`;
}
function metaHtml(v){return v.raw?`<span>Сырой вес: <i>${esc(v.l)}</i></span><span>Готовый: <span class="uz">уточнить</span></span><span>${servTxt(v)}</span>`:`<span>Вес/объём: <i>${esc(v.l)}</i></span>`}
$('#menu').innerHTML=D.sections.map(s=>{const ps=D.products.filter(p=>p.sec===s.id);return `<section class="blk" id="${s.id}"><div class="wrap"><div class="sh rv"><span class="eyebrow">${ps.length} позиций</span><h2>${esc(s.t)}</h2><div class="rule"></div>${s.s?`<p>${esc(s.s)}</p>`:''}</div><div class="grid${['garnish','home','georgia','shaurma','drinks','marinade','armenia','uzbek'].includes(s.id)?' compact':''}">${ps.map(card).join('')}</div>${['mangal-meat','mangal-bird','fish','marinade'].includes(s.id)?'<p class="foot-note">* Ориентир: 250 г сырого мяса на человека. Цена — за сырой вес, как на действующем сайте; выход готового мяса уточняется у шефа.</p>':''}</div></section>`}).join('');
/* ---------- sets ---------- */
const setImg={'Обед чемпиона':'shashlyik-iz-svininyi-sheykalopatka','Кавказский ужин на двоих':'lyulya-kebab-iz-baraninyi','Армянский стол':'dolma','Грузинский стол':'khinkali-5-sht','Узбекский стол':'plov-tashkentskiy','Компания на 5':'shashlyik-iz-kurinogo-bedra','Праздник на 10':'shashlyik-iz-baraninyi-koreyka','Банкет на 20':null};
const SETS=D.sets.map((s,i)=>({id:'set'+i,n:s.name,p:s.price,full:s.full,who:s.who,cu:s.cuisine,items:s.items,img:setImg[s.name]?P[setImg[s.name]].img:'img/box_concept.webp',box:!setImg[s.name]}));
const COMBOS=D.combos.map(c=>({id:c.id,n:c.n,p:c.p,who:'комбо с сайта',cu:'Сейчас в меню',items:c.comp.map(x=>[x,1,null]),img:c.img}));
const ALL={};[...SETS,...COMBOS].forEach(s=>ALL[s.id]=s);
$('#setGrid').innerHTML=[...SETS,...COMBOS].map((s,i)=>`<article class="card set rv" style="--d:${(i%3)*.07}s"><div class="ph" data-open="${s.id}">${s.box?'':''}<img loading="lazy" src="${s.img}" alt="${esc(s.n)}" onload="this.classList.add('ld')" ${s.box?'style="object-fit:cover;mix-blend-mode:normal"':''}><span class="tag">${esc(s.cu)}</span></div>
<div class="cb"><span class="who">${esc(s.who)}</span><h3 data-open="${s.id}">${esc(s.n)}</h3><ul>${s.items.slice(0,5).map(x=>`<li><span>${esc(x[0])}${x[1]>1?' × '+x[1]:''}</span>${x[2]?`<span>${rub(x[2])}</span>`:''}</li>`).join('')}${s.items.length>5?`<li><span class="mut">и ещё ${s.items.length-5}…</span></li>`:''}</ul>
<div class="buy"><span class="price">${s.full?`<s>${rub(s.full)}</s>`:''}${rub(s.p)}</span><button class="add" data-add="${s.id}">＋ В корзину</button></div>${s.full?`<span class="save">Выгода ${rub(s.full-s.p)} · сет-предложение</span>`:''}</div></article>`).join('');
/* ---------- reviews (real quotes from her site) ---------- */
const REV=[["Константин","9.06.2026","Взяли маринованный шашлык, чтобы пожарить на даче — маринад супер: не слишком острый, но очень ароматный. Мясо получилось нежным и сочным, гости в восторге!"],["Светлана","24.02.2026","Всё как всегда аппетитно и вкусно. Большое спасибо. Доставили даже пораньше, чем просила."],["Александр","1.03.2025","Сегодня сделал заказ XL и два соуса. Сам забрал заказ. Пришли гости. Все очень остались довольны. Огромное спасибо коллективу за шашлык."],["Юлия","27.02.2024","Впервые в жизни я попробовала самый лучший шашлык (заказывали коллективом на работе; коллеги берут уже ни первый раз!)!"],["Роман","26.01.2025","заказывал шею и курицу, всё очень вкусно ! мясо не сухое, спасибо."]];
$('#revs').innerHTML=REV.map((r,i)=>`<figure class="rev rv" style="--d:${i*.06}s;margin:0"><div class="gold">★★★★★</div><q>${esc(r[2])}</q><div class="src"><b style="color:var(--txt)">${r[0]}</b>, ${r[1]} · отзыв на сайте чемпион-мира-по-шашлыкам.рф</div></figure>`).join('');
/* ---------- cart ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem('chm_cart')||'[]')}catch(e){}
let mode='d';
const save=()=>{try{localStorage.setItem('chm_cart',JSON.stringify(cart))}catch(e){}};
function addItem(it,srcEl){
 const f=cart.find(c=>c.k===it.k);if(f)f.q+=it.q;else cart.push(it);save();renderCart(true);
 if(srcEl)fly(srcEl,it.img);
}
function fly(el,img){
 const btn=$('#cartBtn'),b=btn.getBoundingClientRect(),r=el.getBoundingClientRect();
 if(RM||!el.animate){bump();return}
 const f=document.createElement('div');f.className='flyer';f.innerHTML=`<img src="${img}" alt="">`;document.body.appendChild(f);
 const sx=r.left+r.width/2-35,sy=r.top+r.height/2-35,ex=b.left+b.width/2-35,ey=b.top+b.height/2-35;
 f.style.left=sx+'px';f.style.top=sy+'px';
 const dx=ex-sx,dy=ey-sy;
 f.animate([{transform:'translate(0,0) scale(.6)',opacity:0},{transform:`translate(${dx*.35}px,${dy*.35-120}px) scale(1.05)`,opacity:1,offset:.4},{transform:`translate(${dx}px,${dy}px) scale(.22)`,opacity:.7}],{duration:850,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>{f.remove();bump()};
}
function bump(){const c=$('#cnt'),b=$('#cartBtn');[c,b].forEach(x=>{x.classList.remove('bump');void x.offsetWidth;x.classList.add('bump')});const m=$('#mbar');m.classList.remove('bump');void m.offsetWidth;m.classList.add('bump')}
function totals(){const sub=cart.reduce((a,c)=>a+c.p*c.q,0),del=mode==='d'&&cart.length?500:0;return{sub,del,tot:sub+del,n:cart.reduce((a,c)=>a+c.q,0)}}
function renderCart(){
 const t=totals();const cn=$('#cnt');cn.textContent=t.n;cn.classList.toggle('on',t.n>0);
 $('#mbar').classList.toggle('on',t.n>0);$('#mbN').textContent=`Корзина · ${t.n}`;$('#mbT').textContent=rub(t.sub);
 $('#items').innerHTML=cart.length?cart.map((c,i)=>`<div class="it"><div class="th"><img src="${c.img}" alt=""></div><div class="nm">${esc(c.n)}<small>${esc(c.l||'')} · ${rub(c.p)}</small></div><div class="qty"><button data-dq="${i}" aria-label="Меньше">−</button><span>${c.q}</span><button data-iq="${i}" aria-label="Больше">+</button></div></div>`).join(''):'<div class="empty">Пока пусто.<br>Начните с <a href="#sets" class="gold" data-close>сетов</a> или <a href="#mangal-meat" class="gold" data-close>мангала</a>.</div>';
 $('#sSub').textContent=rub(t.sub);$('#sDel').textContent=mode==='d'?(cart.length?'500 ₽':'—'):'0 ₽';$('#sTot').textContent=rub(t.tot);
}
const ov=$('#ov'),dr=$('#drawer'),sh=$('#sheet');
const lock=on=>document.documentElement.style.overflow=on?'hidden':'';
const openDr=()=>{dr.classList.add('on');ov.classList.add('on');lock(1)};
const closeAll=()=>{dr.classList.remove('on');sh.classList.remove('on');ov.classList.remove('on');lock(0)};
$('#cartBtn').onclick=openDr;$('#mbar').onclick=openDr;$('#dClose').onclick=closeAll;ov.onclick=closeAll;
addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#mode').onclick=e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.v;$$('#mode button').forEach(x=>x.classList.toggle('on',x===b));$('#sDel').previousElementSibling.textContent=mode==='d'?'Доставка до 6 км':'Самовывоз, Белобородова, 2';renderCart()};
$('#items').onclick=e=>{const d=e.target.closest('[data-dq]'),u=e.target.closest('[data-iq]');if(e.target.closest('[data-close]'))closeAll();
 if(d){const i=+d.dataset.dq;cart[i].q--;if(cart[i].q<=0)cart.splice(i,1)}else if(u)cart[+u.dataset.iq].q++;else return;save();renderCart()};
$('#checkout').onclick=()=>{if(!cart.length){toast('Корзина пуста');return}toast('Демо-версия: заказ не отправляется. На рабочем сайте здесь будет оформление.')};
$$('.demo-link').forEach(a=>a.onclick=e=>{e.preventDefault();toast('Демо: кнопка мессенджера появится после подключения канала')});
/* ---------- card interactions ---------- */
document.addEventListener('click',e=>{
 const vb=e.target.closest('.vars button');
 if(vb){const card=vb.closest('[data-id]'),p=P[card.dataset.id],v=p.v[+vb.dataset.vi];card.querySelectorAll('.vars button').forEach(b=>b.classList.toggle('on',b===vb));card.querySelector('[data-meta]').innerHTML=metaHtml(v);const pr=card.querySelector('[data-pr]');pr.textContent=rub(v.p);pr.animate&&!RM&&pr.animate([{transform:'translateY(-6px)',opacity:0},{transform:'none',opacity:1}],{duration:350,easing:'ease-out'});card.dataset.vi=vb.dataset.vi;return}
 const ad=e.target.closest('[data-add]');
 if(ad&&!ad.closest('#sheet')){const id=ad.dataset.add;
  if(P[id]){const card=ad.closest('[data-id]'),vi=+(card&&card.dataset.vi||0),v=P[id].v[vi];addItem({k:id+'|'+vi,n:P[id].n,l:v.l,p:v.p,q:1,img:P[id].img},ad)}
  else if(ALL[id]){const s=ALL[id];addItem({k:id,n:s.n,l:s.who,p:s.p,q:1,img:s.img},ad)}
  done(ad);return}
 const op=e.target.closest('[data-open]');if(op&&!op.closest('#sheet'))openSheet(op.dataset.open);
});
function done(b){const o=b.innerHTML;b.classList.add('done');b.innerHTML='✓ Добавлено';setTimeout(()=>{b.classList.remove('done');b.innerHTML=o},1300)}
/* ripple */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.add');if(!b||RM)return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650)});
/* ---------- product sheet (like reference product page) ---------- */
const UPS=['lavash','lepeshka','sous-shashlyichnyiy','sous-chesnochnyiy','kartofel-na-mangale','ovoschi-gril','gribyi-na-mangale','salat-ovoschnoy'];
function openSheet(id){
 const p=P[id],s=ALL[id];let vi=0,q=1;
 const draw=()=>{
  if(p){const v=p.v[vi];
   sh.innerHTML=`<div class="grab"></div><button class="x" data-x aria-label="Закрыть">×</button><div class="pd"><div class="bigph"><img src="${p.img}" alt="${esc(p.n)}"></div><div class="pdb">
   <span class="eyebrow">${esc(D.sections.find(x=>x.id===p.sec).t)}</span><h3>${esc(p.n)}</h3>${p.d?`<p class="mut" style="margin:0">${esc(p.d)}</p>`:''}
   ${p.v.length>1?`<div class="vars">${p.v.map((x,j)=>`<button data-svi="${j}" class="${j===vi?'on':''}">${esc(x.l)}</button>`).join('')}</div>`:''}
   <table class="spec"><tr><td>Состав</td><td>${p.d&&p.d!==p.n?'см. описание':'<span class="uz">уточнить</span>'}</td></tr>
   <tr><td>${v.raw?'Сырой вес':'Вес / объём'}</td><td>${esc(v.l)}</td></tr>${v.raw?`<tr><td>Готовый вес</td><td><span class="uz">уточнить</span></td></tr><tr><td>Порций</td><td>≈ ${v.s} (по 250 г сырого)</td></tr>`:''}<tr><td>Калорийность</td><td><span class="uz">уточнить</span></td></tr></table>
   <div class="buy" style="gap:12px"><span class="price">${rub(v.p*q)}</span><div style="display:flex;gap:8px"><div class="qty"><button data-q="-1">−</button><span>${q}</span><button data-q="1">+</button></div><button class="add" data-sadd>В корзину</button></div></div>
   ${['mangal-meat','mangal-bird','fish','marinade','armenia','georgia','uzbek'].includes(p.sec)?`<div><div class="eyebrow" style="margin:6px 0 10px">Добавить к мясу</div><div class="ups">${UPS.filter(u=>u!==id).map(u=>`<div class="up"><div class="ph"><img class="ld" loading="lazy" src="${P[u].img}" alt=""></div><div class="t">${esc(P[u].n)}<div class="pp"><span class="gold">${rub(P[u].v[0].p)}</span><button class="plus" data-up="${u}" aria-label="Добавить">+</button></div></div></div>`).join('')}</div></div>`:''}
   <div><div class="eyebrow" style="margin:6px 0 10px">Взять сетом выгоднее</div><div class="ups">${SETS.slice(1,4).map(x=>`<div class="up" data-open2="${x.id}"><div class="ph"><img class="ld" loading="lazy" src="${x.img}" alt=""></div><div class="t">${esc(x.n)}<div class="pp"><span class="gold">${rub(x.p)}</span></div></div></div>`).join('')}</div></div>
   </div></div>`}
  else{sh.innerHTML=`<div class="grab"></div><button class="x" data-x aria-label="Закрыть">×</button><div class="pd"><div class="bigph"><img src="${s.img}" alt="${esc(s.n)}" ${s.box?'style="object-fit:cover;mix-blend-mode:normal"':''}></div><div class="pdb"><span class="eyebrow">${esc(s.cu)} · ${esc(s.who)}</span><h3>${esc(s.n)}</h3>
   <table class="spec">${s.items.map(x=>`<tr><td>${esc(x[0])}${x[1]>1?' × '+x[1]:''}</td><td>${x[2]?rub(x[2]):''}</td></tr>`).join('')}${s.full?`<tr><td>По меню</td><td><s>${rub(s.full)}</s></td></tr>`:''}<tr><td>Готовый вес</td><td><span class="uz">уточнить</span></td></tr></table>
   <div class="buy" style="gap:12px"><span class="price">${rub(s.p*q)}</span><div style="display:flex;gap:8px"><div class="qty"><button data-q="-1">−</button><span>${q}</span><button data-q="1">+</button></div><button class="add" data-sadd>В корзину</button></div></div>
   <p class="note">${s.full?'Сет собран из позиций её меню; скидка — предложение для обсуждения.':'Комбо из действующего меню. Цена за сырой вес мяса.'}</p></div></div>`}
 };
 draw();
 sh.onclick=e=>{const t=e.target;
  if(t.closest('[data-x]'))return closeAll();
  const sv=t.closest('[data-svi]');if(sv){vi=+sv.dataset.svi;draw();return}
  const qb=t.closest('[data-q]');if(qb){q=Math.max(1,q+ +qb.dataset.q);draw();return}
  const o2=t.closest('[data-open2]');if(o2){openSheet(o2.dataset.open2);sh.scrollTop=0;return}
  const up=t.closest('[data-up]');if(up){const u=P[up.dataset.up];addItem({k:u.id+'|0',n:u.n,l:u.v[0].l,p:u.v[0].p,q:1,img:u.img},up);up.textContent='✓';return}
  if(t.closest('[data-sadd]')){const b=t.closest('[data-sadd]');if(p){const v=p.v[vi];addItem({k:id+'|'+vi,n:p.n,l:v.l,p:v.p,q,img:p.img},b)}else addItem({k:id,n:s.n,l:s.who,p:s.p,q,img:s.img},b);done(b)}
 };
 sh.classList.add('on');ov.classList.add('on');lock(1);sh.scrollTop=0;
}
/* ---------- banquet calculator ---------- */
const FMT={'Классика':[['shashlyik-iz-svininyi-sheykalopatka',.4],['shashlyik-iz-kurinogo-bedra',.35],['lyulya-kebab-iz-baraninyi',.25]],
 'Кавказ премиум':[['shashlyik-iz-baraninyi-koreyka',.35],['lyulya-kebab-iz-baraninyi',.25],['shashlyik-iz-svininyi-sheykalopatka',.25],['semga',.15]],
 'Птица и рыба':[['shashlyik-iz-kurinogo-bedra',.4],['shashlyik-iz-kurinoy-grudki',.3],['shashlyik-iz-indeyki-file',.15],['semga',.15]]};
const APP={'Лёгкий · 300 г':.3,'Стандарт · 400 г':.4,'Сытный · 500 г':.5};
const SN={'shashlyik-iz-svininyi-sheykalopatka':'Свиная шейка','shashlyik-iz-kurinogo-bedra':'Куриное бедро','lyulya-kebab-iz-baraninyi':'Люля-кебаб из баранины','shashlyik-iz-baraninyi-koreyka':'Баранья корейка','semga':'Сёмга на мангале','shashlyik-iz-kurinoy-grudki':'Куриная грудка','shashlyik-iz-indeyki-file':'Филе индейки'};
let cf='Классика',ca='Стандарт · 400 г',cg=1,last=null;
$('#fmt').innerHTML=Object.keys(FMT).map(k=>`<button class="${k===cf?'on':''}" data-v="${k}">${k}</button>`).join('');
$('#app').innerHTML=Object.keys(APP).map(k=>`<button class="${k===ca?'on':''}" data-v="${k}">${k}</button>`).join('');
const segs=(id,fn)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;$$(id+' button').forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.v);calc()};
segs('#fmt',v=>cf=v);segs('#app',v=>ca=v);segs('#gar',v=>cg=+v);
const gs=$('#guests');
const setG=n=>{gs.value=Math.max(5,Math.min(60,n));calc()};
$('#gMinus').onclick=()=>setG(+gs.value-1);$('#gPlus').onclick=()=>setG(+gs.value+1);
$('#presets').onclick=e=>{const b=e.target.closest('button');if(b)setG(+b.dataset.v)};
const r05=x=>Math.max(.5,Math.round(x*2)/2);
const fk=x=>x.toString().replace('.',',');
const flash=el=>{if(RM)return;el.classList.remove('pulse');void el.offsetWidth;el.classList.add('pulse')};
function calc(){
 const n=+gs.value,meat=n*APP[ca],L=[];
 FMT[cf].forEach(([id,sh])=>{const kg=r05(meat*sh);L.push({n:SN[id]||P[id].n,q:fk(kg)+' кг',sub:'≈ '+Math.round(kg*4)+' порций по 250 г (сырой вес)',p:kg*kgPrice(id)})});
 if(cg){const kp=Math.ceil(n/3),ov=Math.ceil(n/8),lv=Math.ceil(n/2),sc=Math.ceil(n/3),sl=Math.ceil(n/5);
  L.push({n:'Картофель на мангале',q:kp+' порц.',p:kp*P['kartofel-na-mangale'].v[0].p},{n:'Овощи гриль',q:ov+' кг',p:ov*P['ovoschi-gril'].v[0].p},{n:'Салат «Овощной»',q:sl+' порц.',p:sl*P['salat-ovoschnoy'].v[0].p},{n:'Лаваш',q:lv+' шт',p:lv*P.lavash.v[0].p},{n:'Соусы (шашлычный/чесночный)',q:sc+' шт',p:sc*P['sous-shashlyichnyiy'].v[0].p})}
 const full=L.reduce((a,x)=>a+x.p,0),dp=n>=20?10:n>=10?8:7,tot=Math.round(full*(1-dp/100)/10)*10;
 const rawKg=fk(Math.round(L.filter(x=>x.sub).reduce((a,x)=>a+parseFloat(x.q.replace(',','.')),0)*10)/10);
 $('#gN').textContent=n;$('#sG').textContent=n;$('#rN').textContent=n;$('#bG').textContent=n;
 $('#sM').textContent=rawKg+' кг';$('#bM').textContent=rawKg+' кг';
 $('#calcList').innerHTML=L.map(x=>`<li><span class="nm">${esc(x.n)} — <b>${x.q}</b>${x.sub?`<em>${x.sub}</em>`:''}</span><span>${rub(x.p)}</span></li>`).join('');
 $('#cFull').textContent=rub(full);$('#cDiscL').textContent=`Банкетная скидка ${dp}%*`;$('#cDisc').textContent='−'+rub(full-tot);$('#cPer').textContent=rub(tot/n);
 $('#cTot').textContent=rub(tot);$('#sT').textContent=rub(tot);$('#bT').textContent=rub(tot);
 $('#discHint').textContent=`Скидка банкета: 5–9 гостей — 7%, 10–19 — 8%, от 20 — 10% (предложение). Сейчас: ${dp}%.`;
 $$('#presets button').forEach(b=>b.classList.toggle('on',+b.dataset.v===n));
 [$('#sT'),$('#sM'),$('#sG')].forEach(flash);
 last={n,tot,cf,ca,L};
}
gs.addEventListener('input',calc);calc();
const calcAddFn=e=>{addItem({k:'banq|'+last.n+'|'+last.cf+'|'+last.ca,n:`Банкет «${last.cf}» на ${last.n} гостей`,l:last.ca,p:last.tot,q:1,img:P['shashlyik-iz-baraninyi-koreyka'].img},e.currentTarget);done(e.currentTarget)};
$('#calcAdd').onclick=calcAddFn;$('#bAdd').onclick=calcAddFn;
$('#calcReq').onclick=()=>toast(`Демо: заявка на ${last.n} гостей (${rub(last.tot)}) не отправляется. В рабочей версии уйдёт в Telegram владельцу.`);
new IntersectionObserver(e=>{const on=e[0].isIntersecting;$('#cbar').classList.toggle('on',on);document.body.classList.toggle('calc-on',on)},{threshold:0,rootMargin:'-80px 0px -80px 0px'}).observe($('#calc'));
/* ---------- exact navigation ---------- */
const hdr=$('#hdr'),catsEl=$('#cats'),catsIn=$('#catsIn');
const absTop=el=>{let y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y};
const tgtOf=id=>{const s=document.getElementById(id);return s&&(s.querySelector(':scope > .wrap > .sh')||s)};
const offs=()=>hdr.offsetHeight+catsEl.offsetHeight+10;
const maxY=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
const tgtY=el=>Math.max(0,Math.min(absTop(el)-offs(),maxY()));
let curAct=null,navUntil=0,anim=0;
const chips=$$('.cats a');
function setActive(id){
 if(id===curAct)return;curAct=id;
 let act=null;chips.forEach(x=>{const on=x.dataset.c===id;x.classList.toggle('act',on);if(on)act=x});
 if(act){const l=act.getBoundingClientRect().left-catsIn.getBoundingClientRect().left+catsIn.scrollLeft-(catsIn.clientWidth-act.offsetWidth)/2;catsIn.scrollTo({left:Math.max(0,l),behavior:RM?'auto':'smooth'})}
}
function goTo(id){
 const el=tgtOf(id);if(!el)return;
 setActive(id);cancelAnimationFrame(anim);
 const y0=scrollY,t0=performance.now(),dist=Math.abs(tgtY(el)-y0),dur=RM?0:Math.min(900,300+dist*.04);
 navUntil=t0+dur+1200;
 const step=t=>{const k=dur?Math.min(1,(t-t0)/dur):1,e=1-Math.pow(1-k,3);scrollTo(0,y0+(tgtY(el)-y0)*e);if(k<1)anim=requestAnimationFrame(step);else settle(el,0)};
 anim=requestAnimationFrame(step);
}
function settle(el,n){const y=tgtY(el);if(Math.abs(y-scrollY)>1)scrollTo(0,y);if(n<8)setTimeout(()=>{if(performance.now()<navUntil)settle(el,n+1)},150)}
['touchstart','wheel','keydown'].forEach(ev=>addEventListener(ev,()=>{cancelAnimationFrame(anim);navUntil=0},{passive:true}));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if(!id){e.preventDefault();return}if(!document.getElementById(id))return;e.preventDefault();
 if(a.closest('#items')||a.hasAttribute('data-close')){closeAll();setTimeout(()=>goTo(id),50)}else goTo(id)});
function trackActive(){
 if(performance.now()<navUntil)return;
 let cur=cats[0].id;const y=scrollY+offs()+6;
 for(const c of cats){const el=tgtOf(c.id);if(el&&absTop(el)<=y)cur=c.id}
 if(scrollY>=maxY()-4)cur=cats[cats.length-1].id;
 setActive(cur);
}
/* ---------- reveal, header, parallax ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
$$('.rv').forEach(el=>io.observe(el));
const plate=$('#plate'),boxIm=$('#boxIm');let tk=0;
function onScroll(){tk=0;const y=scrollY;hdr.classList.toggle('sc',y>30);trackActive();
 if(!RM){if(y<innerHeight*1.2)plate.style.transform=`translate3d(0,${y*.18}px,0) rotate(${y*.02}deg)`;
  const r=boxIm.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)boxIm.style.transform=`translate3d(0,${(r.top-innerHeight/2)*-.05}px,0)`}}
addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
/* ---------- map ---------- */
(function(){const fr=$('#mapfr'),box=$('#mapbox');let ld=0;const load=()=>{if(!ld){ld=1;fr.src=fr.dataset.src}};
 new IntersectionObserver(e=>{if(e[0].isIntersecting)load()},{rootMargin:'400px'}).observe(box);
 $('#mapOn').onclick=()=>box.classList.add('live')})();
/* ---------- embers ---------- */
(function(){const c=$('#embers');if(RM||!c.getContext)return;const x=c.getContext('2d');let W,H,ps=[],run=true,dpr=Math.min(2,devicePixelRatio||1);
 const N=innerWidth<700?34:60;
 const rs=()=>{W=c.width=c.offsetWidth*dpr;H=c.height=c.offsetHeight*dpr};rs();addEventListener('resize',rs);
 const mk=(init)=>({x:Math.random()*W,y:init?Math.random()*H:H+10,r:(Math.random()*1.8+.6)*dpr,vy:(Math.random()*.6+.25)*dpr,vx:(Math.random()-.5)*.3*dpr,ph:Math.random()*6.28,l:Math.random()*.6+.4});
 for(let i=0;i<N;i++)ps.push(mk(true));
 new IntersectionObserver(e=>{run=e[0].isIntersecting;if(run)requestAnimationFrame(tick)}).observe(c);
 function tick(){if(!run)return;x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
  for(const p of ps){p.y-=p.vy;p.ph+=.03;p.x+=p.vx+Math.sin(p.ph)*.35*dpr;const a=Math.max(0,Math.min(1,p.y/H))*p.l;
   const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,`rgba(255,190,110,${a})`);g.addColorStop(.4,`rgba(224,96,42,${a*.55})`);g.addColorStop(1,'rgba(224,96,42,0)');
   x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r*4,0,6.28);x.fill();if(p.y<-20)Object.assign(p,mk(false))}
  requestAnimationFrame(tick)}
 requestAnimationFrame(tick)})();
renderCart();
})();
