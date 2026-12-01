document.querySelectorAll('img[data-k]').forEach(function(i){i.src=(window.KI||{})[i.getAttribute('data-k')]||''});
(function(){
var rd=matchMedia('(prefers-reduced-motion: reduce)').matches,st=/static=1/.test(location.search);
var hd=document.querySelector('.hd');function sc(){hd.classList.toggle('sk',scrollY>30)}sc();addEventListener('scroll',sc,{passive:true});
var bg=document.querySelector('.bgr');if(bg)bg.onclick=function(){document.body.classList.toggle('open')};
/* hero */
var sl=[].slice.call(document.querySelectorAll('.sl')),bt=[].slice.call(document.querySelectorAll('.hc button')),k=0,t;
function go(n){k=(n+sl.length)%sl.length;sl.forEach(function(e,i){e.classList.toggle('on',i===k)});bt.forEach(function(e,i){e.classList.remove('on');if(i===k){void e.offsetWidth;e.classList.add('on')}})}
function run(){if(rd||st||sl.length<2)return;clearInterval(t);t=setInterval(function(){go(k+1)},7000)}
bt.forEach(function(b,i){b.onclick=function(){go(i);run()}});if(sl.length){go(0);run()}
/* reveal */
var rv=document.querySelectorAll('[data-r]');
if(st||rd||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('in')})}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -6% 0px'});rv.forEach(function(e){io.observe(e)})}
/* wipe transition */
var w=document.querySelector('.wipe');
if(w&&!rd&&!st){w.className='wipe out';setTimeout(function(){w.className='wipe'},750);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(!h||h[0]=='#'||a.target=='_blank'||/^(https?:|tel:|mailto:)/.test(h)||e.metaKey||e.ctrlKey)return;e.preventDefault();w.className='wipe in';setTimeout(function(){location.href=h},520)});
addEventListener('pageshow',function(e){if(e.persisted)w.className='wipe'})}
/* form */
var f=document.getElementById('qf');if(f)f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return(f.querySelector('[name='+n+']')||{}).value||''};var m=f.dataset.p+g('need')+(g('org')?'\n'+g('org'):'')+(g('name')?'\n'+g('name'):'');open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(m),'_blank','noopener')});
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
})();
