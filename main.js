/* Ранок: спільні скрипти. Кожен блок сам перевіряє, чи є потрібні елементи на сторінці. */
try{var h=document.getElementById('hv');if(h&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){h.removeAttribute('autoplay');h.pause()}}catch(e){}
(function(){try{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var h=document.querySelector('.vh'),c=document.getElementById('fx'),g=document.getElementById('gl');
if(!h||!c||!g)return;
var x=c.getContext('2d'),W=0,H=0,P=[],dpr=Math.min(window.devicePixelRatio||1,2),t=0,on=true,tx=.72,ty=.38,cx=tx,cy=ty;
function mk(f){return{x:Math.random()*W,y:f?Math.random()*H:H+10,r:Math.random()*2+.6,v:Math.random()*.35+.12,p:Math.random()*6.28,s:Math.random()*.02+.005,a:Math.random()*.5+.25}}
function size(){var r=h.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);P=[];var n=Math.min(60,Math.round(W/26));for(var i=0;i<n;i++)P.push(mk(true))}
function frame(){if(!on)return;t++;
cx+=((tx+Math.sin(t/220)*.03)-cx)*.04;cy+=((ty+Math.cos(t/260)*.02)-cy)*.04;
g.style.setProperty('--gx',(cx*100).toFixed(1)+'%');g.style.setProperty('--gy',(cy*100).toFixed(1)+'%');
x.clearRect(0,0,W,H);x.shadowColor='rgba(255,170,90,.9)';x.shadowBlur=10;
for(var i=0;i<P.length;i++){var q=P[i];q.y-=q.v;q.p+=q.s;q.x+=Math.sin(q.p)*.4;if(q.y<-10){P[i]=mk(false);continue}
var al=q.a*(.55+.45*Math.sin(q.p*3))*Math.min(1,q.y/(H*.4));
x.fillStyle='rgba(255,196,130,'+al.toFixed(3)+')';x.beginPath();x.arc(q.x,q.y,q.r,0,6.283);x.fill()}
requestAnimationFrame(frame)}
size();
h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height});
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,200)});
if('IntersectionObserver' in window){new IntersectionObserver(function(en){var v=en[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(frame)}else if(!v){on=false}}).observe(h)}
requestAnimationFrame(frame);
}catch(e){}})();
(function(){try{
var f=document.querySelector('.ft'),m=document.querySelector('main');
if(!f||!m||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var tk=false;
function upd(){tk=false;var u=(window.innerHeight-m.getBoundingClientRect().bottom)/f.offsetHeight;u=u<0?0:u>1?1:u;f.style.setProperty('--u',u.toFixed(3))}
function req(){if(!tk){tk=true;requestAnimationFrame(upd)}}
window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req);upd();
}catch(e){}})();
(function(){try{
document.documentElement.classList.add('ja');
var g=document.querySelector('.menu');if(!g)return;
var cs=[].slice.call(g.children),tabs=document.querySelectorAll('.tabs button'),busy;
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.1}):null;
cs.forEach(function(c,i){c.style.setProperty('--i',i%3);if(io)io.observe(c);else c.classList.add('in')});
tabs.forEach(function(b){b.addEventListener('click',function(){
var f=b.getAttribute('data-f');
tabs.forEach(function(t){t.setAttribute('aria-pressed',t===b?'true':'false')});
clearTimeout(busy);cs.forEach(function(c){c.classList.remove('in')});
busy=setTimeout(function(){var k=0;
cs.forEach(function(c){var show=f==='all'||c.getAttribute('data-k')===f;c.hidden=!show;if(show){c.style.setProperty('--i',k%3);k++}});
void g.offsetWidth;
cs.forEach(function(c){if(!c.hidden)c.classList.add('in')})},240)})});
}catch(e){}})();
(function(){try{
var h=document.querySelector('header'),b=h&&h.querySelector('.bg');if(!b)return;
function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Закрити меню':'Відкрити меню')}
b.addEventListener('click',function(){set(!h.classList.contains('open'))});
h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
document.addEventListener('click',function(e){if(!h.contains(e.target))set(false)});
window.addEventListener('resize',function(){if(window.innerWidth>640)set(false)});
}catch(e){}})();

(function(){try{
var d=document.getElementById('od'),m=document.querySelector('.menu');
if(!d||!d.showModal||!m)return;
var L=document.getElementById('ol'),f=document.getElementById('of'),s2=document.getElementById('od2'),er=document.getElementById('oerr'),sm=document.getElementById('osum'),T=document.getElementById('ot'),N=document.getElementById('on'),P=document.getElementById('op'),sl=document.getElementById('osl'),cp=document.getElementById('ocp'),bk=document.getElementById('obk'),hd=document.getElementById('odh'),hp=document.getElementById('odp'),sb=f.querySelector('button[type="submit"]'),PH='+380441234567'; /* TODO: замінити на справжній номер для SMS */
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var it=[].map.call(m.children,function(a){return{n:a.querySelector('h3').textContent.trim(),p:parseInt(a.querySelector('.pr').textContent,10)||0,q:0}});
L.innerHTML=it.map(function(x,i){return '<div class="or"><span class="n1">'+esc(x.n)+'<small>'+x.p+' ₴</small></span><span class="qt"><button type="button" data-i="'+i+'" data-d="-1" aria-label="Менше: '+esc(x.n)+'">−</button><output id="q'+i+'">0</output><button type="button" data-i="'+i+'" data-d="1" aria-label="Більше: '+esc(x.n)+'">+</button></span></div>'}).join('');
function sum(){return it.reduce(function(a,x){return a+x.p*x.q},0)}
function upd(){sm.textContent=sum()+' ₴'}
L.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;var i=+b.getAttribute('data-i'),n=it[i].q+Number(b.getAttribute('data-d'));it[i].q=n<0?0:n>20?20:n;document.getElementById('q'+i).textContent=it[i].q;upd();er.hidden=true});
function openOrder(){f.hidden=false;s2.hidden=true;er.hidden=true;d.showModal()}
document.addEventListener('click',function(e){
var t=e.target.closest('[data-order]');if(t){e.preventDefault();openOrder();return}
if(e.target.closest('#od .dx')){d.close();return}
if(e.target===d){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
f.addEventListener('submit',function(e){e.preventDefault();
var ch=it.filter(function(x){return x.q>0});
var msg=!ch.length?'Додайте хоча б один напій або круасан.':!T.value?'Вкажіть, коли зайдете.':!N.value.trim()?'Вкажіть ім’я.':!P.value.trim()?'Вкажіть телефон.':'';
if(msg){er.textContent=msg;er.hidden=false;return}
var txt='Замовлення «Ранок»\n'+ch.map(function(x){return '• '+x.n+' ×'+x.q}).join('\n')+'\nЧас: '+T.value+'\nІм’я: '+N.value.trim()+'\nТелефон: '+P.value.trim()+'\nРазом: '+sum()+' ₴';
document.getElementById('osum2').textContent=txt;
sl.href='sms:'+PH+'?&body='+encodeURIComponent(txt);
cp.setAttribute('data-t',txt);cp.textContent='Скопіювати замовлення';
var U=window.ORDER_URL||'';
function show(sent){hd.textContent=sent?'Замовлення надіслано':'Замовлення готове';hp.textContent=sent?'Ми його отримали й приготуємо до вказаного часу. Якщо щось зміниться, зателефонуйте нам.':'Надішліть його SMS або скопіюйте. Можна й зателефонувати.';sl.hidden=cp.hidden=bk.hidden=sent;f.hidden=true;s2.hidden=false}
if(!U){show(false);return}
sb.disabled=true;sb.textContent='Надсилаємо…';
function rst(){sb.disabled=false;sb.textContent='Підготувати замовлення'}
var pl={website:document.getElementById('ohp').value,name:N.value.trim(),phone:P.value.trim(),time:T.value,items:ch.map(function(x){return x.n+' ×'+x.q}).join('; '),total:sum(),page:location.href};
fetch(U,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(pl)}).then(function(){rst();show(true);if(window.gtag)gtag('event','generate_lead',{value:sum(),currency:'UAH'});if(window.fbq)fbq('track','Lead');it.forEach(function(x,i){x.q=0;document.getElementById('q'+i).textContent=0});upd()},function(){rst();show(false)})});
cp.addEventListener('click',function(){var t=cp.getAttribute('data-t')||'';function ok(){cp.textContent='Скопійовано'}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){})}else{ok()}});
bk.addEventListener('click',function(){f.hidden=false;s2.hidden=true});
upd();
}catch(e){}})();
(function(){try{
var fab=document.querySelector('.fab'),h=document.querySelector('.vh'),fin=document.querySelector('.fin');
if(!fab||!h||!('IntersectionObserver' in window))return;
var a=false,b=false;
function u(){fab.classList.toggle('on',a&&!b)}
new IntersectionObserver(function(e){a=!e[0].isIntersecting;u()}).observe(h);
if(fin)new IntersectionObserver(function(e){b=e[0].isIntersecting;u()}).observe(fin);
}catch(e){}})();
