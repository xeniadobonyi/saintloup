/* SAINT LOUP v2: product row arrows and mobile cue, hover-swap backgrounds, Collections filters, smooth jump to #les-pieces. */
(function(){
  function each(s,f){Array.prototype.forEach.call(document.querySelectorAll(s),f)}
  each('.sl2-row',function(sec){
    var r=sec.querySelector('.sl2-rail'),p=sec.querySelector('.sl2-rn.prev'),n=sec.querySelector('.sl2-rn.next'),c=sec.querySelector('.sl2-cue');if(!r)return;
    function step(){var i=r.querySelector('.sl2-rail-i');return i?i.getBoundingClientRect().width+14:r.clientWidth*.8}
    function upd(){var end=r.scrollLeft+r.clientWidth>=r.scrollWidth-8;if(p)p.disabled=r.scrollLeft<4;if(n)n.disabled=end;if(c){c.classList.toggle('done',end);var im=r.querySelector('.sl2-card-im');if(im)c.style.top=(im.getBoundingClientRect().top-sec.getBoundingClientRect().top+im.offsetHeight/2)+'px'}}
    if(p)p.addEventListener('click',function(){r.scrollBy({left:-step(),behavior:'smooth'})});
    if(n)n.addEventListener('click',function(){r.scrollBy({left:step(),behavior:'smooth'})});
    if(c)c.addEventListener('click',function(){r.scrollBy({left:step(),behavior:'smooth'})});
    r.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);setTimeout(upd,300);upd();
  });
  each('.sl2-swap',function(sec){
    var bg=sec.querySelectorAll('.sl2-bg'),ch=sec.querySelectorAll('.sl2-chip[data-i]'),user=false;
    function go(i){Array.prototype.forEach.call(bg,function(b,k){b.classList.toggle('on',k===i)});Array.prototype.forEach.call(ch,function(x){x.classList.toggle('on',+x.dataset.i===i)})}
    var off=bg.length>ch.length?1:0;
    var pa=sec.querySelector('.sl2-piece-a');
    function go2(i){Array.prototype.forEach.call(bg,function(b,k){b.classList.toggle('on',k===i)});Array.prototype.forEach.call(ch,function(x){var on=+x.dataset.i+off===i;x.classList.toggle('on',on);if(on&&pa)pa.href=x.getAttribute('href')});if(pa&&off&&i===0)pa.href=pa.dataset.default}
    go=go2;
    Array.prototype.forEach.call(ch,function(x){var i=+x.dataset.i+off;if(matchMedia('(hover: hover)').matches)x.addEventListener('mouseenter',function(){user=true;go(i)});x.addEventListener('focus',function(){user=true;go(i)})});
    var row=sec.querySelector('.sl2-chips');if(row&&off){row.addEventListener('mouseleave',function(){go(0)});row.addEventListener('focusout',function(e){if(!row.contains(e.relatedTarget))go(0)})}
    if(!matchMedia('(hover: hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&bg.length>1){var cur=0;setInterval(function(){if(user)return;var r=sec.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;cur=(cur+1)%bg.length;go(cur)},3500)}
  });
  each('.sl2-plp',function(sec){
    var fb=sec.querySelectorAll('.sl2-plp-f button'),it=sec.querySelectorAll('.sl2-plp-i'),em=sec.querySelector('.sl2-plp-empty'),dps=document.querySelector('.sl2-dps');
    Array.prototype.forEach.call(fb,function(b){b.addEventListener('click',function(){var f=b.dataset.f,n=0;Array.prototype.forEach.call(fb,function(x){x.setAttribute('aria-pressed',x===b)});
      Array.prototype.forEach.call(it,function(i){var on=!f||i.dataset.cat===f;i.hidden=!on;if(on)n++});if(em)em.hidden=n>0;if(dps)dps.hidden=!!f})});
  });
  document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})});
})();

/* Touch: pressing a full-width photo lights up its glass button (same look as hover) */
(function(){
  document.querySelectorAll('.sl2-piece-a').forEach(function(a){
    var sec=a.closest('.sl2-piece, .sl2-hero');var t;
    function chip(){return sec.querySelector('.sl2-chip.on')||sec.querySelector('.sl2-chip:not(.sl2-chip--btn)')||sec.querySelector('.sl2-chip')}
    function on(){clearTimeout(t);var c=chip();if(c)c.classList.add('is-touch')}
    function off(){clearTimeout(t);sec.querySelectorAll('.sl2-chip.is-touch').forEach(function(c){c.style.transition='none';c.classList.remove('is-touch');void c.offsetWidth;requestAnimationFrame(function(){c.style.transition=''})})}
    a.addEventListener('touchstart',on,{passive:true});
    a.addEventListener('touchend',off,{passive:true});
    a.addEventListener('touchcancel',off,{passive:true});
    a.addEventListener('mouseenter',on);a.addEventListener('mouseleave',off);
  });
})();

/* Product page gallery: vertical thumbnails, arrows, counter, keys and swipe on one scroll-snap track */
(function(){
  document.querySelectorAll('[data-sl2-gal]').forEach(function(gal){
    var t=gal.querySelector('[data-sl2-track]');if(!t)return;
    var n=t.children.length,th=[].slice.call(gal.querySelectorAll('.sl2-pdp-th button'));
    var c=gal.querySelector('[data-sl2-count]'),p=gal.querySelector('[data-sl2-prev]'),x=gal.querySelector('[data-sl2-next]');
    var at=function(){return Math.round(t.scrollLeft/(t.clientWidth||1))};
    var go=function(i){i=Math.max(0,Math.min(n-1,i));t.scrollTo({left:i*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
    var last=-1,upd=function(){var i=at();if(i===last)return;last=i;
      if(c)c.textContent=(i+1)+' / '+n;if(p)p.disabled=i===0;if(x)x.disabled=i===n-1;
      th.forEach(function(b,k){if(k===i){b.setAttribute('aria-current','true');}else{b.removeAttribute('aria-current');}});
      var a=th[i];if(a&&a.parentNode.scrollHeight>a.parentNode.clientHeight+1){a.scrollIntoView({block:'nearest',inline:'nearest'});}};
    if(p)p.addEventListener('click',function(){go(at()-1)});
    if(x)x.addEventListener('click',function(){go(at()+1)});
    th.forEach(function(b,k){b.addEventListener('click',function(){go(k)})});
    t.addEventListener('scroll',upd,{passive:true});
    t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(at()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(at()-1)}});
    window.addEventListener('resize',function(){last=-1;upd()});
    upd();
  });
})();

/* Cart drawer: opens from the header bag and after "Ajouter au panier"; quantities update in place */
(function(){
  var root=(window.Shopify&&Shopify.routes&&Shopify.routes.root)||'/';
  var SEC='sl2-cart-drawer',html=document.documentElement,lastFocus=null;
  function wrap(){return document.getElementById('shopify-section-'+SEC)}
  function panel(){return document.querySelector('.sl2-cart-panel')}
  function open(){lastFocus=document.activeElement;html.classList.add('sl2-cart-open');var p=panel();if(p)setTimeout(function(){p.focus()},20)}
  function close(){html.classList.remove('sl2-cart-open');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
  function count(n){var a=document.querySelector('.sl-cart');if(!a)return;var c=a.querySelector('.sl-count');
    if(n>0){if(!c){c=document.createElement('span');c.className='sl-count';c.setAttribute('aria-hidden','true');c.appendChild(document.createElement('span'));a.appendChild(c)}c.firstChild.textContent=n}else if(c){c.remove()}
    a.setAttribute('aria-label','Panier, '+n+' article'+(n>1?'s':''))}
  function refresh(){return fetch(root+'?sections='+SEC,{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){
    var w=wrap();if(!w||!j[SEC])return;var d=new DOMParser().parseFromString(j[SEC],'text/html');var n=d.getElementById('shopify-section-'+SEC);
    w.innerHTML=n?n.innerHTML:j[SEC];var c=w.querySelector('[data-sl2-cart]');count(c?+c.getAttribute('data-count'):0);
    try{if(window.Shopify&&Shopify.PaymentButton&&Shopify.PaymentButton.init)Shopify.PaymentButton.init()}catch(e){}})}
  function busy(on){var c=document.querySelector('[data-sl2-cart]');if(c)c.classList.toggle('is-busy',on)}
  if(!wrap())return;
  document.addEventListener('click',function(e){
    var t=e.target.closest('.sl-cart');
    if(t&&!/\/cart\/?$/.test(location.pathname)){e.preventDefault();open();return}
    if(e.target.closest('[data-sl2-cart-close]')){close();return}
    var q=e.target.closest('.sl2-cart [data-line]');
    if(q){busy(true);fetch(root+'cart/change.js',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({line:+q.getAttribute('data-line'),quantity:+q.getAttribute('data-qty')})})
      .then(refresh).catch(function(){location.href=root+'cart'}).then(function(){busy(false);var p=panel();if(p)p.focus()})}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&html.classList.contains('sl2-cart-open'))close()});
  document.addEventListener('submit',function(e){
    var f=e.target;if(!f||!f.action||f.action.indexOf('/cart/add')<0)return;
    if(e.submitter&&e.submitter.closest&&e.submitter.closest('.shopify-payment-button'))return;
    e.preventDefault();var b=f.querySelector('[type=submit]');if(b)b.disabled=true;
    fetch(root+'cart/add.js',{method:'POST',credentials:'same-origin',headers:{Accept:'application/json'},body:new FormData(f)})
      .then(function(r){if(!r.ok)throw r;return refresh()}).then(open)
      .catch(function(){f.submit()}).then(function(){if(b)b.disabled=false});
  });
})();
/* PDP on phones: show the sticky add-to-cart bar only while the main button and the footer are both out of view */
(function(){
  var bar=document.querySelector('.sl2-pdp-sticky'),cta=document.querySelector('.sl2-pdp-cta'),ft=document.querySelector('.sl2-ft,footer');
  if(!bar||!cta||!('IntersectionObserver' in window))return;
  var ctaIn=true,ftIn=false;
  function set(){var on=!ctaIn&&!ftIn;bar.classList.toggle('on',on);bar.setAttribute('aria-hidden',on?'false':'true');var b=bar.querySelector('button');if(b)b.tabIndex=on?0:-1}
  new IntersectionObserver(function(es){ctaIn=es[0].isIntersecting;set()}).observe(cta);
  if(ft)new IntersectionObserver(function(es){ftIn=es[0].isIntersecting;set()}).observe(ft);
})();
/* Boutique on phones: dots follow the photo being shown */
(function(){
  document.querySelectorAll('.sl2-card-tr').forEach(function(tr){
    var d=tr.parentNode.querySelector('.sl2-card-dots');if(!d)return;
    var n=tr.querySelectorAll('img').length,dots=d.querySelectorAll('i');
    for(var k=n;k<dots.length;k++)dots[k].remove();dots=d.querySelectorAll('i');
    tr.addEventListener('scroll',function(){var i=Math.round(tr.scrollLeft/tr.clientWidth);dots.forEach(function(x,k){x.classList.toggle('on',k===i)})},{passive:true});
  });
})();
