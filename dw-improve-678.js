/* dw-improve-678: dashboard, hide zero counters, shorter home, verified news, hub link */
(function(){if(window.__dwImprove678)return;window.__dwImprove678=true;
function txt(e){return(e&&e.textContent||'').replace(/\s+/g,' ').trim()}
function all(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
function session(){try{var ks=['dw_account_session_v676'];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k))ks.push(k)}for(var j=0;j<ks.length;j++){var o=JSON.parse(localStorage.getItem(ks[j])||'null');var s=o&&(o.session||o);if(s&&s.access_token&&s.user)return s}}catch(e){}return null}
function hideZeros(){
  all('p,span,div,li,small,b,strong').forEach(function(e){
    if(e.children.length>3)return;var t=txt(e);if(!t||t.length>60)return;
    if(/^0\s*(منشور|منشورات|تعليق|تعليقات|إعجاب|إعجابات|عضو|أعضاء|مشارك|مشاركة|نقطة|نقاط|دعوة|دعوات|متابع|متابعون)\b/.test(t)||/^(المنشورات|التعليقات|الإعجابات|الأعضاء|المشاركات|النقاط)\s*[:：]?\s*0$/.test(t)){
      var box=e.closest('li')||e;box.style.setProperty('display','none','important');}});}
function hidePublic(){all('p,span,div,li,small,b,strong').forEach(function(e){if(e.children.length>3)return;var t=txt(e);if(!t||t.length>110)return;if(/(رسائل|إعجاب|مهام|نقاط|الدعوات المؤكدة|فلاشاتي|فلاشات المكشّخين|مكشّخ مشارك|المشاركون في التيفو|ضغطاتي|مشجّع مسجّل|في آخر دقيقة)\s*[:：]?\s*0(\s|•|$)/.test(t)||/^0\s*(نقطة|ضغطة)/.test(t))e.style.setProperty('display','none','important');});
  if(/dw-admin\.html/.test(location.pathname))return;
  all('a,button,span,div,p,small,li').forEach(function(e){
    if(e.children.length>2)return;var t=txt(e);if(!t||t.length>90)return;
    if(/عدد الزوار|زوار اليوم|إحصائيات الزوار|متصل الآن|خطة داخلية/.test(t)||/^المصدر\s*[:：]/.test(t))e.style.setProperty('display','none','important');});}
function verified(){
  if(document.getElementById('dwVerified678'))return;
  var h=all('h1,h2,h3').filter(function(e){return/آخر الأخبار|أخبار الترجي|الأخبار/.test(txt(e))})[0];if(!h)return;
  var d=new Date(document.lastModified);var time=isNaN(d)?'':d.toLocaleTimeString('ar-TN',{hour:'2-digit',minute:'2-digit'});
  var s=document.createElement('div');s.id='dwVerified678';s.dir='rtl';
  s.style.cssText='display:inline-block;margin:6px 0;padding:5px 12px;border:1px solid #22c55e;border-radius:999px;color:#7CFC9A;font-size:13px;font-weight:800;background:rgba(0,60,20,.35)';
  s.textContent='✓ أخبار موثّقة'+(time?' · آخر تحديث '+time:'');
  h.parentNode.insertBefore(s,h.nextSibling);}
function shortenHome(){
  if(!/(^\/$|index\.html$|neocities\.org\/?$)/.test(location.pathname)&&location.pathname!=='/dam-wa-dhahab/')return;
  if(!document.getElementById('dwQuick678')){
    var bar=document.createElement('nav');bar.id='dwQuick678';bar.dir='rtl';
    bar.style.cssText='display:flex;gap:8px;overflow-x:auto;padding:10px;margin:8px;background:#141414;border:1px solid #f5c518;border-radius:16px';
    bar.innerHTML='<a href="live.html" style="flex:1;text-align:center;color:#fff;background:#c8102e;text-decoration:none;font-weight:900;padding:11px;border-radius:12px;white-space:nowrap">المباراة القادمة</a><a href="community.html" style="flex:1;text-align:center;color:#f5c518;background:#222;text-decoration:none;font-weight:900;padding:11px;border-radius:12px;white-space:nowrap">المجتمع</a><a href="hub.html" style="flex:1;text-align:center;color:#111;background:#f5c518;text-decoration:none;font-weight:900;padding:11px;border-radius:12px;white-space:nowrap">مركز المكشّخ</a><a href="member.html#club1919" style="flex:1;text-align:center;color:#fff;background:#222;border:1px solid #f5c518;text-decoration:none;font-weight:900;padding:11px;border-radius:12px;white-space:nowrap">نادي 1919</a>';
    var main=document.querySelector('main')||document.body;main.insertBefore(bar,main.firstChild);}
  var arts=all('article');if(arts.length>8&&!document.getElementById('dwMore678')){
    var extra=arts.slice(8);extra.forEach(function(a){a.style.display='none'});
    var b=document.createElement('button');b.id='dwMore678';b.type='button';b.textContent='عرض المزيد من الأخبار';
    b.style.cssText='display:block;margin:14px auto;background:#c8102e;color:#fff;border:0;font-weight:900;padding:12px 22px;border-radius:12px;cursor:pointer';
    b.onclick=function(){extra.forEach(function(a){a.style.display=''});b.remove()};
    arts[7].parentNode.insertBefore(b,arts[8]);}}
function highlightNav(){
  all('#dwTopNav a,#dwTopNav button').forEach(function(e){var t=txt(e)+' '+(e.getAttribute('aria-label')||'');
    if(/1919|المجتمع|مركز المكش/.test(t)){e.style.outline='2px solid #f5c518';e.style.outlineOffset='-2px';e.style.borderRadius='12px';}});
  all('.dw-acc676').forEach(function(p){if(!p.querySelector('a[href="profile.html"]')){var a=document.createElement('a');a.href='profile.html';a.textContent='لوحة المكشّخ';p.appendChild(a);var a2=document.createElement('a');a2.href='hub.html';a.textContent='لوحة المكشّخ';a.style.cssText='display:block;text-align:center;margin-top:8px;color:#111;background:#f5c518;text-decoration:none;font-weight:900;padding:11px;border-radius:12px';p.appendChild(a);}});}
function dashboard(){
  if(!/member\.html|hub\.html/.test(location.pathname))return;
  var s=session();var host=document.getElementById('hubAccount')||document.querySelector('main')||document.body;
  var old=document.getElementById('dwDash678');if(old)old.remove();
  var d=document.createElement('section');d.id='dwDash678';d.dir='rtl';
  d.style.cssText='margin:10px;padding:16px;border:2px solid #f5c518;border-radius:18px;background:linear-gradient(145deg,#2a0000,#141414);color:#fff';
  if(!s){d.innerHTML='<div style="font-weight:900;font-size:19px">لوحة المكشّخ</div><p style="color:#ddd">ادخل بحسابك القديم لتظهر بطاقتك ونقاطك وشاراتك هنا.</p>';}
  else{var m=s.user.user_metadata||{};var name=m.display_name||m.full_name||m.name||(s.user.email||'').split('@')[0];
    d.innerHTML='<div style="color:#7CFC9A;font-weight:800;font-size:13px">● مسجل الدخول</div><div style="font-weight:900;font-size:22px">'+name.replace(/</g,'&lt;')+'</div><div id="dwDashStats678" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"></div>';
    setTimeout(function(){fillStats(s)},600);}
  if(host.id==='hubAccount')host.appendChild(d);else host.insertBefore(d,host.children[1]||null);}
function stat(label,val){if(val===undefined||val===null||val===''||val===0||val==='0')return'';return'<span style="background:#222;border:1px solid #f5c518;border-radius:999px;padding:7px 13px;font-weight:800">'+label+': '+String(val).replace(/</g,'&lt;')+'</span>'}
function fillStats(s){
  var box=document.getElementById('dwDashStats678');if(!box)return;var html='';
  var pts=document.getElementById('dw1919-points');if(pts&&/^\d+$/.test(txt(pts)))html+=stat('نقاط نادي 1919',txt(pts));
  var inv=document.getElementById('dw1919-invites');if(inv&&/^\d+$/.test(txt(inv)))html+=stat('الدعوات المؤكدة',txt(inv));
  box.innerHTML=html;
  fetch('dw-community-live.js?v=717').then(function(r){return r.text()}).then(function(t){
    var mm=t.match(/sb_publishable_[A-Za-z0-9_\-]+/);if(!mm)return;
    return fetch('https://taoxmkpdijsscbzyzgtw.supabase.co/rest/v1/dw_community_profiles?select=*&user_id=eq.'+encodeURIComponent(s.user.id),{headers:{'apikey':mm[0],'Authorization':'Bearer '+s.access_token}})
    .then(function(r){return r.ok?r.json():[]}).then(function(rows){var p=rows&&rows[0];if(!p)return;var h=box.innerHTML;
      h+=stat('النقاط',p.points||p.score||p.xp);h+=stat('المستوى',p.level);h+=stat('الترتيب',p.rank||p.ranking);
      var badges=p.badges||p.badge;if(Array.isArray(badges)&&badges.length)h+=stat('الشارات',badges.join('، '));else if(badges)h+=stat('الشارات',badges);
      if(p.city)h+=stat('المدينة',p.city);box.innerHTML=h;});}).catch(function(){});}
function run(){try{all('h1,h2,h3').forEach(function(h){var t=txt(h);if(/الأرشيف|ارشيف/.test(t)&&!h.dataset.dwSplit){h.dataset.dwSplit='1';var n=document.createElement('div');n.textContent='هذا قسم الأرشيف القديم — آخر الأخبار الموثّقة في الأعلى';n.style.cssText='color:#f5c518;font-size:13px;font-weight:800;margin:4px 0';h.parentNode.insertBefore(n,h.nextSibling);}});hideZeros();hidePublic();verified();shortenHome();highlightNav();}catch(e){}}
run();dashboard();setInterval(run,2000);
})();
