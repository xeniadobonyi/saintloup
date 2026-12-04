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
