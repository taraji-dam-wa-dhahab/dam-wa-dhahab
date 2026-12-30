/* royal-home: match, latest news, community, my card — above current home, icons untouched */
(function(){if(window.__royalHome683)return;window.__royalHome683=true;
function isHome(){return /(^\/$|index\.html$)/.test(location.pathname)||location.pathname==='/dam-wa-dhahab/'}
function build(){
  if(!isHome()||document.getElementById('royalHome683'))return;
  var main=document.querySelector('main')||document.body;
  var sec=document.createElement('section');sec.id='royalHome683';sec.className='royal-home';sec.dir='rtl';
  sec.innerHTML='<div class="royal-head"><img src="dam-wa-dhahab-logo.svg?v=685" alt="دم وذهب"><div><div class="royal-title">دم وذهب</div><div class="royal-sub">الطريق إلى النجمة الخامسة ★</div></div></div>'
  +'<nav class="royal-grid">'
  +'<a class="royal-tile" href="live.html">المباراة القادمة<small>التغطية المباشرة والتكهنات</small></a>'
  +'<a class="royal-tile" href="#royal-news">آخر خبر<small>أحدث أخبار الترجي الموثّقة</small></a>'
  +'<a class="royal-tile" href="community.html">مجتمع المكشّخين<small>شارك وتفاعل واصعد في الترتيب</small></a>'
  +'<a class="royal-tile" href="member.html">بطاقة المكشّخ<small>بطاقتي ولوحة المكشّخ</small></a>'
  +'</nav>';
  var quick=document.getElementById('dwQuick678');
  if(quick&&quick.parentNode)quick.parentNode.insertBefore(sec,quick);else main.insertBefore(sec,main.firstChild);
  var news=document.querySelector('article');if(news&&!news.id)news.id='royal-news';
}
build();pulse();setInterval(function(){build();pulse()},3000);

function pulse(){
  var sec=document.getElementById('royalHome683');if(!sec||document.getElementById('dwPulse683'))return;
  var bar=document.createElement('a');bar.id='dwPulse683';bar.href='community.html';bar.dir='rtl';
  bar.style.cssText='display:block;margin-top:12px;padding:11px 14px;border:1px solid rgba(245,197,24,.6);border-radius:14px;color:#fff;text-decoration:none;background:rgba(0,0,0,.35);font-size:14px;line-height:1.7';
  bar.textContent='نبض دم وذهب: جارٍ التحقق من آخر نشاط معتمد…';sec.appendChild(bar);
  fetch('dw-community-live.js?v=716').then(function(r){return r.text()}).then(function(t){
    var m=t.match(/sb_publishable_[A-Za-z0-9_\-]+/);if(!m)throw new Error('key');
    return fetch('https://taoxmkpdijsscbzyzgtw.supabase.co/rest/v1/dw_posts?select=display_name,body,created_at&status=eq.published&order=created_at.desc&limit=1',{headers:{'apikey':m[0]}});
  }).then(function(r){return r.ok?r.json():[]}).then(function(rows){
    var p=rows&&rows[0];
    if(!p){bar.textContent='نبض دم وذهب: كن أول من ينشر اليوم في المجتمع';return;}
    var when=new Date(p.created_at);var time=isNaN(when)?'':when.toLocaleString('ar-TN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    bar.textContent='نبض دم وذهب · آخر منشور معتمد: '+(p.display_name||'مكشّخ')+' — '+String(p.body||'').slice(0,90)+(time?' · '+time:'');
  }).catch(function(){bar.textContent='نبض دم وذهب: ادخل المجتمع وشارك مع المكشّخين';});
}
})();
