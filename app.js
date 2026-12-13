const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const fallback="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="100%" height="100%" fill="#E9ECEF"/><text x="200" y="250" text-anchor="middle" fill="#075A91">House of Moment</text></svg>');
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.src!==fallback)i.src=fallback},true);
const pic=(src,alt)=>`<img src="${src}" alt="${alt}" loading="lazy">`;
$$('[data-img]').forEach(i=>{if(!i.closest('.hero'))i.loading='lazy';i.src=IMG[i.dataset.img]});
$$('[data-cfg]').forEach(e=>e.textContent=CONFIG[e.dataset.cfg]);
function render(cat){$('#list').innerHTML=CONFIG.menu.filter(m=>cat==='All'||m.category===cat).map(m=>`<article>${pic(m.image,m.name)}<h3>${m.name}${m.badge?`<small class="badge">${m.badge}</small>`:''}</h3><p>${m.description}</p><small>${m.category}</small> <span class="price">${m.price}</span></article>`).join('')}
['All','Coffee','Non-Coffee','Food'].forEach((c,i)=>{const b=document.createElement('button');b.textContent=c;if(!i)b.className='on';b.onclick=()=>{$$('#filters button').forEach(x=>x.classList.toggle('on',x===b));render(c)};$('#filters').append(b)});render('All');
$('#gallery').innerHTML=CONFIG.gallery.map(([t,s],i)=>`<button data-i="${i}">${pic(s,t).replace('<img',`<img style="aspect-ratio:${['4/5','3/4','16/9'][i%3]}"`)}</button>`).join('');
$('#eventList').innerHTML=CONFIG.events.map(e=>`<article>${pic(e.image,e.title)}<h3>${e.title}</h3><details><summary>Detail</summary><p>${e.description}<br>${e.date}, ${e.time}<br>${e.location}</p></details></article>`).join('');
$('#spaces').innerHTML=CONFIG.spaces.map(([t,s,d])=>`<article>${pic(s,t)}<h3>${t}</h3><p>${d}</p></article>`).join('');
let cur=0;const box=$('#box');
function show(i){const g=CONFIG.gallery;cur=(i+g.length)%g.length;box.querySelector('img').src=g[cur][1];box.querySelector('img').alt=box.querySelector('p').textContent=g[cur][0]}
$('#gallery').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);box.showModal()}};
box.onclick=e=>{const b=e.target.closest('button');if(e.target===box||b?.hasAttribute('data-close'))box.close();else if(b)show(cur+ +b.dataset.step)};
box.onkeydown=e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)};
const nav=$('nav'),burger=$('#burger');
const toggle=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))toggle(false)};
addEventListener('scroll',()=>{$('#nav').classList.toggle('scrolled',scrollY>20);$('#top').classList.toggle('show',scrollY>600)},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05});
$$('main section:not(.hero)').forEach(s=>{s.classList.add('reveal');io.observe(s)});
$('#wa').href=`https://wa.me/${CONFIG.phone}`;$('#ig').href=CONFIG.instagram;
const q=encodeURIComponent(CONFIG.maps);$('#map').src=`https://maps.google.com/maps?q=${q}&output=embed`;$('#dir').href=`https://www.google.com/maps/dir/?api=1&destination=${q}`;
$('#year').textContent=new Date().getFullYear();window.lucide&&lucide.createIcons();
