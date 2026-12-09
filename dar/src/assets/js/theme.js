(function(){
var d=document,r=d.documentElement,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!rm)r.classList.add('js-motion');
function init(){
 var SEL='.block__head,.card,.tile,.trust-badges>*,.footer__col,salla-products-list,.pdp__info>*';
 [].slice.call(d.querySelectorAll(SEL)).forEach(function(e){if(e.closest('.hero'))return;e.setAttribute('data-reveal','');var s=e.parentNode?[].indexOf.call(e.parentNode.children,e):0;e.style.setProperty('--i',Math.min(s,8))});
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});d.querySelectorAll('[data-reveal]').forEach(function(e){io.observe(e)})}else d.querySelectorAll('[data-reveal]').forEach(function(e){e.classList.add('in')});
 var bar=d.createElement('div');bar.className='m-progress';d.body.appendChild(bar);
 var top=d.createElement('button');top.className='m-top';top.setAttribute('aria-label','Top');top.textContent='↑';top.onclick=function(){scrollTo({top:0,behavior:'smooth'})};d.body.appendChild(top);
 var hd=d.querySelector('.header'),hi=d.querySelector('.hero__img'),tk=false;
 function on(){var y=scrollY,h=r.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?y/h:0)+')';if(hd)hd.classList.toggle('is-stuck',y>10);top.classList.toggle('show',y>600);if(hi&&!rm&&y<innerHeight)hi.style.translate='0 '+(y*.15)+'px';tk=false}
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(on)}},{passive:true});on();
}
function bump(){d.querySelectorAll('.cart-count').forEach(function(c){c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')})}
/* Salla: documented SDK event fired after an item is added */
var tries=0,t=setInterval(function(){if(window.salla&&salla.cart&&salla.cart.event&&salla.cart.event.onItemAdded){salla.cart.event.onItemAdded(bump);clearInterval(t)}else if(++tries>40)clearInterval(t)},250);
d.addEventListener('cart:updated',bump);
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
})();

/* product gallery thumbnails */
document.addEventListener('click',function(e){var b=e.target.closest('[data-thumb]');if(!b)return;var root=b.closest('.gallery')||document,m=root.querySelector('[data-main-img]');if(m){m.src=b.dataset.thumb;m.removeAttribute('srcset')}root.querySelectorAll('[data-thumb]').forEach(function(o){o.setAttribute('aria-current',o===b?'true':'false')})});
