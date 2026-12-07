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
    Array.prototype.forEach.call(ch,function(x){var i=+x.dataset.i+off;x.addEventListener('mouseenter',function(){user=true;go(i)});x.addEventListener('focus',function(){user=true;go(i)})});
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
