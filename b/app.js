document.querySelectorAll('img[data-k]').forEach(function(i){i.src=(window.KI||{})[i.getAttribute('data-k')]||''});
(function(){
var rd=matchMedia('(prefers-reduced-motion: reduce)').matches;
var hd=document.querySelector('.hd');function sc(){hd.classList.toggle('st',scrollY>20)}sc();addEventListener('scroll',sc,{passive:true});
var bg=document.querySelector('.bg');if(bg)bg.onclick=function(){document.body.classList.toggle('open')};
document.querySelectorAll('.dr a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('open')})});
/* hero */
var hs=[].slice.call(document.querySelectorAll('.hs')),im=[].slice.call(document.querySelectorAll('.hbg img')),bt=[].slice.call(document.querySelectorAll('.hctl button')),k=0,t;
function go(n){k=(n+hs.length)%hs.length;hs.forEach(function(e,i){e.classList.toggle('on',i===k)});im.forEach(function(e,i){e.classList.toggle('on',i===k)});bt.forEach(function(e,i){e.classList.remove('on');if(i===k){void e.offsetWidth;e.classList.add('on')}})}
function run(){if(rd||hs.length<2)return;clearInterval(t);t=setInterval(function(){go(k+1)},7000)}
bt.forEach(function(b,i){b.onclick=function(){go(i);run()}});if(hs.length){go(0);run()}
/* tabs */
var tb=[].slice.call(document.querySelectorAll('.tabs button')),pi=[].slice.call(document.querySelectorAll('.pi'));
function tab(i){tb.forEach(function(b,j){b.classList.toggle('on',i===j);b.setAttribute('aria-selected',i===j)});pi.forEach(function(p,j){p.classList.toggle('on',i===j)})}
tb.forEach(function(b,i){b.onclick=function(){tab(i)};b.onmouseenter=function(){if(matchMedia('(hover:hover)').matches)tab(i)}});if(tb.length)tab(0);
/* spotlight */
document.querySelectorAll('.cd').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
/* reveal */
var st=/static=1/.test(location.search),rv=document.querySelectorAll('[data-r]');
if(st||rd||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('in')})}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -6% 0px'});rv.forEach(function(e){io.observe(e)})}
/* timeline */
var tl=document.querySelector('.tl');
if(tl){var pg=tl.querySelector('.pg'),ss=[].slice.call(tl.querySelectorAll('.ts'));function tlu(){var r=tl.getBoundingClientRect(),h=innerHeight,p=Math.max(0,Math.min(1,(h*.65-r.top)/r.height));pg.style.height=(p*100)+'%';ss.forEach(function(s){var b=s.getBoundingClientRect();s.classList.toggle('in',st||b.top<h*.65)})}tlu();addEventListener('scroll',tlu,{passive:true});addEventListener('resize',tlu)}
/* curtain */
var cu=document.createElement('div');cu.className='cur';document.body.appendChild(cu);
if(!rd&&!st){if(sessionStorage&&0){}cu.className='cur leave';setTimeout(function(){cu.className='cur'},650);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(!h||h[0]=='#'||a.target=='_blank'||/^(https?:|tel:|mailto:)/.test(h)||e.metaKey||e.ctrlKey)return;e.preventDefault();cu.className='cur enter';setTimeout(function(){location.href=h},480)});
addEventListener('pageshow',function(e){if(e.persisted)cu.className='cur'})}
/* form */
var f=document.getElementById('qf');if(f)f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return(f.querySelector('[name='+n+']')||{}).value||''};var m=f.dataset.p+g('need')+(g('org')?'\n'+g('org'):'')+(g('name')?'\n'+g('name'):'');open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(m),'_blank','noopener')});
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
})();
