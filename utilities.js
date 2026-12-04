/* ---- language selection ---- */
const LANGS = { en: CONTENT_EN, es: CONTENT_RU };
const COLLECTION_LANGS = { en: COLLECTION_EN, es: COLLECTION_RU };
function pickLang(){
  try{ const saved = localStorage.getItem('lang'); if(saved && LANGS[saved]) return saved; }catch(e){}
  return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
}
let CONTENT = LANGS[pickLang()];
let COLLECTION = COLLECTION_LANGS[pickLang()];


// ---- tiny seeded RNG, used only for the decorative About-page figure ----
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

function forceSafariRedraw(element) {
    element.classList.remove('open');
    element.offsetHeight; 
    element.classList.add('open');
}


// ---- render helpers ----
function el(tag, cls, html){const e=document.createElement(tag); if(cls)e.className=cls; if(html!==undefined)e.innerHTML=html; return e;}

function makeCard(art, catId){
  const cover = art.images[0];
  const card = document.createElement('button');
  card.className = 'card';
  card.setAttribute('aria-label', `${art.title}, ${art.year}`);
  card.innerHTML = `
    <div class="plate"><img src="${IMAGES[cover.key]}" alt="${art.title}" loading="lazy"></div>
    <div class="label">
      <span class="t">${art.title}${art.series ? `<span class="series">${art.series}</span>`:''}</span>
      <span class="y">${art.year}</span>
    </div>`;
  card.addEventListener('click', ()=>openLightbox(art, catId));
  return card;
}


function setToggleState(hidden){
  const btn = document.getElementById('lb-info-toggle');
  const tip = hidden ? CONTENT.ui.showInfo : CONTENT.ui.hideInfo;
  btn.setAttribute('aria-label', tip);
  btn.dataset.tip = tip;
}

// labels + tooltips for the four lightbox buttons (prev, next, close, info)
function applyBarLabels(){
  const set = (id, tip)=>{ const b = document.getElementById(id); b.setAttribute('aria-label', tip); b.dataset.tip = tip; };
  set('lb-prev', CONTENT.ui.prev);
  set('lb-next', CONTENT.ui.next);
  set('lb-close', CONTENT.ui.close);
  setToggleState(document.querySelector('.lb-card').classList.contains('info-hidden'));
}

// ---- tooltips: shown on hover / touch / keyboard focus, hidden after 3s without movement ----
const TIP_MS = 3000;
function tipHide(el){ el.classList.remove('tip-on'); clearTimeout(el._tipTimer); }
function tipShow(el){
  el.classList.add('tip-on');
  clearTimeout(el._tipTimer);
  el._tipTimer = setTimeout(()=> tipHide(el), TIP_MS);
}
function hideAllTips(){ document.querySelectorAll('[data-tip].tip-on').forEach(tipHide); }


(function initTips(){
  applyBarLabels();

  document.querySelectorAll('#lb-bar button').forEach(el=>{
     el.addEventListener('pointerenter', ()=> tipShow(el));
    el.addEventListener('pointermove',  ()=> tipShow(el));   // movement keeps it alive / brings it back
    el.addEventListener('pointerdown',  ()=> tipShow(el));   // touch: show on tap
    el.addEventListener('pointerleave', e=>{ if(e.pointerType !== 'touch') tipHide(el); });
    el.addEventListener('focus', ()=>{ if(el.matches(':focus-visible')) tipShow(el); });
    el.addEventListener('blur',  ()=> tipHide(el));
  });
  // touching anywhere else dismisses any visible tooltip right away
  document.addEventListener('pointerdown', e=>{
    document.querySelectorAll('[data-tip].tip-on').forEach(el=>{ if(!el.contains(e.target)) tipHide(el); });
  }, true); 

})();


let lbWorks = [], lbIndex = 0;   // works of the current group, and the one on show

function openLightbox(art,catId){
  lbWorks = COLLECTION.artworks.filter(a=> a.category.includes(catId));
  lbIndex = Math.max(0, lbWorks.findIndex(a=> a.id === art.id));
  document.querySelector('.lb-card').classList.remove('info-hidden');
  applyBarLabels();
  showWork();
  document.getElementById('lightbox').classList.add('open');
}

function stepWork(d){
  const n = lbIndex + d;
  if(n < 0 || n >= lbWorks.length) return;
  lbIndex = n;
  const artEl = document.getElementById('lb-art');
  artEl.dataset.dir = d > 0 ? 'next' : 'prev';   // drives the short slide-in animation
  showWork();   // keeps the info panel as the person left it
  setTimeout(()=>{ delete artEl.dataset.dir; }, 320);
}

function showWork(){
  hideAllTips();
  const art = lbWorks[lbIndex];
  const images = art.images;

  function setActive(idx){
    document.getElementById('lb-art').innerHTML = `<img src="${IMAGES[images[idx].key]}" alt="${art.title}">`;
    document.getElementById('lb-caption').textContent = images[idx].label || '';
    document.querySelectorAll('#lb-thumbs button').forEach((b,i)=> b.classList.toggle('active', i===idx));
  }

  const thumbs = document.getElementById('lb-thumbs');
  const caption = document.getElementById('lb-caption');
  thumbs.innerHTML = '';
  if(images.length > 1){
    thumbs.style.display='flex';
    caption.style.display = 'block';
    images.forEach((img, idx)=>{
      const b = document.createElement('button');
      b.setAttribute('aria-label', img.label);
      b.innerHTML = `<img src="${IMAGES[img.key]}" alt="">`;
      b.addEventListener('click', ()=> setActive(idx));
      thumbs.appendChild(b);
    });
  }
  else {
    thumbs.style.display='none';
    caption.style.display='none';
  }

  setActive(0);

  document.getElementById('lb-series').textContent = art.series || '';
  document.getElementById('lb-series').style.display = art.series ? 'block':'none';
  document.getElementById('lb-title').textContent = art.title;
  document.getElementById('lb-desc').textContent = art.description;
  document.getElementById('lb-details').innerHTML = `
    <div><dt>${CONTENT.ui.year}</dt><dd>${art.year}</dd></div>
    <div><dt>${CONTENT.ui.medium}</dt><dd>${art.medium}</dd></div>
    <div><dt>${CONTENT.ui.dimensions}</dt><dd>${art.dimensions}</dd></div>
    <div><dt>${CONTENT.ui.status}</dt><dd>${art.status}</dd></div>`;
    document.getElementById('lb-prev').disabled = lbIndex === 0;
    document.getElementById('lb-next').disabled = lbIndex === lbWorks.length - 1;
  }
  document.getElementById('lb-close').addEventListener('click', ()=> document.getElementById('lightbox').classList.remove('open'));
  document.getElementById('lb-prev').addEventListener('click', ()=> stepWork(-1));
  document.getElementById('lb-next').addEventListener('click', ()=> stepWork(1));
  document.getElementById('lb-info-toggle').addEventListener('click', ()=>{
  const card = document.querySelector('.lb-card');
  setToggleState(card.classList.toggle('info-hidden'));

  forceSafariRedraw(document.getElementById('lightbox'))
  /*document.getElementById('lightbox').classList.remove('open');
  setTimeout(() => {
    document.getElementById('lightbox').classList.add('open');
  }, 1);
  */ 
  //document.getElementById('lightbox').classList.add('open');
});
document.getElementById('lightbox').addEventListener('click', e=>{ if(e.target.id==='lightbox') e.currentTarget.classList.remove('open'); });

document.addEventListener('keydown', e=>{
  const lb = document.getElementById('lightbox');
  if(!lb.classList.contains('open')) return;
  if(e.key === 'Escape') lb.classList.remove('open');
  else if(e.key === 'ArrowLeft') stepWork(-1);
  else if(e.key === 'ArrowRight') stepWork(1);
});


// ---- touch screens: swipe left = next work, swipe right = previous work ----
(function initSwipe(){
  const area = document.querySelector('.lb-art-wrap');
  const MIN_DX = 50;          // px the finger must travel sideways
  let start = null;
  area.addEventListener('pointerdown', e=>{
    start = e.pointerType === 'touch' ? { x: e.clientX, y: e.clientY, id: e.pointerId } : null;
  });
  area.addEventListener('pointerup', e=>{
    if(!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    // mostly-horizontal gestures only, so scrolling and taps are left alone
    if(Math.abs(dx) >= MIN_DX && Math.abs(dx) > Math.abs(dy) * 1.5) stepWork(dx < 0 ? 1 : -1);
  });
  area.addEventListener('pointercancel', ()=>{ start = null; });
})();

function renderWork(){
  document.getElementById('gallery-title').textContent = CONTENT.ui.workTitle;
  document.getElementById('gallery-intro-text').textContent = CONTENT.artist.galleryIntro;

  const list = document.getElementById('group-list');
  list.innerHTML = '';
  CONTENT.categories.forEach(cat=>{
    const works = COLLECTION.artworks.filter(a=> a.category.includes(cat.id));
    if(!works.length) return;
    const cover = works[0].images[0];
    const card = el('button', 'group-card', `
      <div class="g-thumb"><img src="${IMAGES[cover.key]}" alt=""></div>
      <div>
        <h2 class="g-name">${cat.label}</h2>
        ${cat.blurb ? `<p class="g-blurb">${cat.blurb}</p>` : ''}
        <p class="g-count">${works.length} ${works.length===1 ? CONTENT.ui.workOne : CONTENT.ui.workMany}</p>
      </div>
      <span class="g-arrow">&gt;</span>
    `);
    card.addEventListener('click', ()=>{
      history.replaceState(null,'','#work/'+cat.id);
      route();
    });
    list.appendChild(card);
  });
}

function renderCategoryPage(catId){
  const cat = CONTENT.categories.find(c=> c.id === catId);
  const works = COLLECTION.artworks.filter(a=> a.category.includes(catId));
  document.getElementById('category-title').textContent = cat ? cat.label : '';
  document.getElementById('category-blurb').textContent = cat ? cat.blurb : '';
  const grid = document.getElementById('category-grid');
  grid.innerHTML = '';
  works.forEach(art => grid.appendChild(makeCard(art,catId)));
}

function renderAbout(){
  document.getElementById('about-figure').innerHTML = `<img src="${CONTENT.imageAbout}" alt="">`;
  document.getElementById('about-name').textContent = CONTENT.artist.name;
  document.getElementById('about-bio').innerHTML = CONTENT.artist.bioParagraphs.map(p=>`<p>${p}</p>`).join('');

  document.getElementById('education-list').innerHTML = CONTENT.education.map(x=>`
    <li><span class="yr">${x.year}</span><span class="what">${x.what}<span class="where">${x.where}</span></span></li>
  `).join('');

  const groups = [[CONTENT.ui.solo, CONTENT.exhibitions.solo], [CONTENT.ui.group, CONTENT.exhibitions.group]];
  document.getElementById('exhibitions-groups').innerHTML = groups.map(([label, items])=>`
    <div class="subgroup">
      <h4>${label}</h4>
      <ul class="plain">${items.map(x=>`<li><span class="yr">${x.year}</span><span class="what">${x.what}<span class="where">${x.where}</span></span></li>`).join('')}</ul>
    </div>
  `).join('');

/*  document.getElementById('awards-list').innerHTML = CONTENT.awards.map(x=>`
    <li><span class="yr">${x.year}</span><span class="what">${x.what}</span></li>
  `).join('');
*/
}

function renderContact(){
  document.getElementById('contact-lead').textContent = CONTENT.artist.contactLead;
  document.getElementById('contact-list').innerHTML = CONTENT.contact.map(c=>`
    <div><dt>${c.label}</dt><dd>${c.href ? `<a class="link" href="${c.href}">${c.value}</a>` : c.value}</dd></div>
  `).join('');
}

function renderFooter(){
  document.getElementById('footer-text').textContent = CONTENT.artist.footer;
}

// ---- simple page routing ----
function showPage(name){
  document.getElementById('word-mark').style.visibility = name === 'home' ? 'hidden' : 'visible';
  document.querySelectorAll('.page').forEach(p=> p.classList.toggle('active', p.id===name));
  document.querySelectorAll('nav.pages button').forEach(b=> b.classList.toggle('active', b.dataset.nav===name || (name==='category' && b.dataset.nav==='work')));
  window.scrollTo({top:0});
}

function route(){
  const hash = (location.hash || '#home').slice(1);
  const [top, sub] = hash.split('/');
  if(top === 'work' && sub){
    renderCategoryPage(sub);
    showPage('category');
  } else if(top === 'about' || top === 'contact'){
    showPage(top);
  } else if(top === 'work'){
    showPage('work');
  } else {
    showPage('home');
  }
}

function renderNav(){
  document.getElementById('word-mark').textContent = CONTENT.ui.home;
  document.getElementById('nav-pages').innerHTML = CONTENT.nav.map(n=>
    `<button data-nav="${n.target}">${n.label}</button>`).join('');
}
function renderHome(){
  document.getElementById('home-title').textContent = CONTENT.home.title;
  document.getElementById('home-subtitle').textContent = CONTENT.home.subtitle;  
  const img = document.getElementById('home-image');
  img.src = IMAGES[CONTENT.home.imageKey];
}
// delegated, so links re-rendered on language change keep working
document.addEventListener('click', e=>{
  const b = e.target.closest('[data-nav]');
  if(!b) return;
  e.preventDefault();
  history.replaceState(null,'','#'+b.dataset.nav);
  route();
});
window.addEventListener('hashchange', route);


function renderStatic(){
  document.getElementById('back-link').textContent = CONTENT.ui.backToWork;
  document.getElementById('h-education').textContent = CONTENT.ui.education;
  document.getElementById('h-exhibitions').textContent = CONTENT.ui.exhibitions;
  // document.getElementById('h-awards').textContent = CONTENT.ui.awards;
  document.getElementById('contact-title').textContent = CONTENT.ui.contactTitle;
  applyBarLabels();
  document.documentElement.lang = CONTENT.lang.code;
  document.title = CONTENT.artist.name + " — " + CONTENT.ui.siteTitle;
}

function renderSwitch(){
  document.getElementById('lang-switch').innerHTML = Object.keys(LANGS).map(code=>{
    const l = LANGS[code].lang;
    return `<button data-lang="${code}" lang="${code}" aria-label="${l.label}" aria-pressed="${code===CONTENT.lang.code}" class="${code===CONTENT.lang.code?'active':''}">${l.name}</button>`;
  }).join('');
}

function renderAll(){
  renderNav();
  renderHome();
  renderSwitch();
  renderStatic();
  renderWork();
  renderAbout();
  renderContact();
  renderFooter();
  route();
}

function setLanguage(code){
  if(!LANGS[code] || LANGS[code] === CONTENT) return;
  CONTENT = LANGS[code];
  try{ localStorage.setItem('lang', code); }catch(e){}
  hideAllTips();
  document.getElementById('lightbox').classList.remove('open');
  renderAll();
}
document.getElementById('lang-switch').addEventListener('click', e=>{
  const b = e.target.closest('[data-lang]');
  if(b) setLanguage(b.dataset.lang);
});

renderAll();
