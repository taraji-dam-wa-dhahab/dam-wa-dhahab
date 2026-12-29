/* royal-home: match, latest news, community, my card — above current home, icons untouched */
(function(){if(window.__royalHome682)return;window.__royalHome682=true;
function isHome(){return /(^\/$|index\.html$)/.test(location.pathname)||location.pathname==='/dam-wa-dhahab/'}
function build(){
  if(!isHome()||document.getElementById('royalHome682'))return;
  var main=document.querySelector('main')||document.body;
  var sec=document.createElement('section');sec.id='royalHome682';sec.className='royal-home';sec.dir='rtl';
  sec.innerHTML='<div class="royal-head"><img src="dam-wa-dhahab-logo.svg?v=682" alt="دم وذهب"><div><div class="royal-title">دم وذهب</div><div class="royal-sub">الطريق إلى النجمة الخامسة ★</div></div></div>'
  +'<nav class="royal-grid">'
  +'<a class="royal-card" href="live.html">المباراة القادمة<small>التغطية المباشرة والتكهنات</small></a>'
  +'<a class="royal-card" href="#royal-news">آخر خبر<small>أحدث أخبار الترجي الموثّقة</small></a>'
  +'<a class="royal-card" href="community.html">مجتمع المكشّخين<small>شارك وتفاعل واصعد في الترتيب</small></a>'
  +'<a class="royal-card" href="member.html">بطاقتي<small>بطاقة العضو ولوحة المكشّخ</small></a>'
  +'</nav>';
  var quick=document.getElementById('dwQuick678');
  if(quick&&quick.parentNode)quick.parentNode.insertBefore(sec,quick);else main.insertBefore(sec,main.firstChild);
  var news=document.querySelector('article');if(news&&!news.id)news.id='royal-news';
}
build();setInterval(build,2000);
})();
