// mobile menu
(function(){
  var b=document.querySelector('.menu-btn'), n=document.getElementById('nav');
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);});
  n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded',false);}});
})();

// LinkedIn-style durations, worked out from the dates so they never drift
(function(){
  var now=new Date();
  function parse(s){if(s==='present')return{y:now.getFullYear(),m:now.getMonth()+1};var p=s.split('-');return{y:+p[0],m:+p[1]};}
  document.querySelectorAll('[data-from]').forEach(function(el){
    var a=parse(el.dataset.from), b=parse(el.dataset.to);
    var mo=(b.y-a.y)*12+(b.m-a.m)+1, y=Math.floor(mo/12), m=mo%12, out=[];
    if(y) out.push(y+(y>1?' yrs':' yr'));
    if(m) out.push(m+(m>1?' mos':' mo'));
    el.textContent+=' · '+out.join(' ');
  });
  var yr=document.getElementById('yr'); if(yr) yr.textContent=now.getFullYear();
})();

// project videos load and play only when they scroll into view
(function(){
  var vids=document.querySelectorAll('video[data-src]');
  if(!('IntersectionObserver' in window)){vids.forEach(function(v){v.src=v.dataset.src;});return;}
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    var v=e.target;
    if(e.isIntersecting){if(!v.src)v.src=v.dataset.src; if(!reduce)v.play().catch(function(){});}
    else if(v.src){v.pause();}
  });},{rootMargin:'200px 0px'});
  vids.forEach(function(v){io.observe(v);});
})();

// a link straight to a project opens its details
(function(){
  function go(){var p=location.hash.length>1&&document.getElementById(location.hash.slice(1)),d=p&&p.querySelector('details');if(d)d.open=true;}
  addEventListener('hashchange',go);go();
})();

// certificate pictures open large, a click or Esc closes them
(function(){
  var t=document.querySelectorAll('a.thumb'); if(!t.length||!window.HTMLDialogElement) return;
  var d=document.createElement('dialog'), i=new Image(); d.className='big'; d.appendChild(i); document.body.appendChild(d);
  t.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();i.src=a.href;i.alt=a.getAttribute('aria-label');d.showModal();});});
  d.addEventListener('click',function(){d.close();});
})();

// tables and captions: on a phone they keep the shape they have on a computer and get smaller to fit
(function(){
  var T=document.querySelectorAll('main table'), C=document.querySelectorAll('figcaption,.cap,.paper caption');
  function one(e,max,min){
    var box=e.parentNode.clientWidth, s=e.style; s.whiteSpace='nowrap'; s.fontSize=max+'px'; s.width='max-content';
    var w=e.getBoundingClientRect().width, f=Math.floor(Math.min(max,max*box/w*.985)*10)/10; s.width='';
    if(f<min){s.whiteSpace='';return false;} s.fontSize=f+'px'; return true;
  }
  function fit(){
    var phone=innerWidth<=760;
    T.forEach(function(t){t.style.fontSize=t.style.whiteSpace='';if(phone&&!one(t,15.5,9.2)){var z=10.4;t.style.fontSize=z+'px';while(z>8&&t.offsetWidth>t.parentNode.clientWidth){z-=.2;t.style.fontSize=z+'px';}}});
    C.forEach(function(c){c.style.fontSize=c.style.whiteSpace='';if(phone)one(c,14.5,10);});
  }
  fit();if(document.fonts)document.fonts.ready.then(fit);var w=innerWidth;addEventListener('resize',function(){if(innerWidth!==w){w=innerWidth;fit();}});
})();

// phone: the bar goes away while reading down and comes back as soon as the page moves up
(function(){
  var h=document.querySelector('header'), last=Math.max(0,scrollY);
  if(!h) return;
  addEventListener('scroll',function(){
    var y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight));
    if(innerWidth>860||y<130){h.classList.remove('away');last=y;return;}
    if(Math.abs(y-last)<8) return;
    h.classList.toggle('away',y>last);last=y;
  },{passive:true});
  h.addEventListener('focusin',function(){h.classList.remove('away');});
})();
