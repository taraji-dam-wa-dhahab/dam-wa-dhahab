/* dw-member-card: real account, current tables, honest unavailable states; Club1919 below untouched */
(function(){if(window.__dwMemberCard686)return;window.__dwMemberCard686=true;
var SB='https://taoxmkpdijsscbzyzgtw.supabase.co';
function esc(s){return String(s||'').replace(/[<>&"]/g,function(c){return{'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]})}
function session(){try{var ks=['dw_account_session_v676'];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k))ks.push(k)}for(var j=0;j<ks.length;j++){var o=JSON.parse(localStorage.getItem(ks[j])||'null');var s=o&&(o.session||o);if(s&&s.access_token&&s.user)return s}}catch(e){}return null}
var main=document.querySelector('main')||document.body;
var card=document.createElement('section');card.className='dw-member-card';card.dir='rtl';card.id='dwMemberCard686';
main.insertBefore(card,main.firstChild);
var s=session();
if(!s){card.innerHTML='<div style="color:#f5c518;font-weight:900">بطاقة المكشّخ</div><h2>بطاقتي</h2><p class="dw-member-muted">أنت تتصفح كزائر. ادخل بحسابك القديم بنفس البريد وكلمة السر لتظهر بطاقتك الحقيقية — لا تنشئ حسابًا آخر.</p><button data-dw-login="1" style="background:#c8102e;color:#fff;border:0;font-weight:900;padding:12px 20px;border-radius:12px;cursor:pointer">تسجيل / دخول بحسابي القديم</button>';return;}
var m=s.user.user_metadata||{};var name=m.display_name||m.full_name||m.name||(s.user.email||'').split('@')[0];
card.innerHTML='<div style="color:#7CFC9A;font-weight:800;font-size:13px">● مسجل الدخول</div><div style="color:#f5c518;font-weight:900">بطاقة المكشّخ</div><h2 id="dwMemberName690">'+esc(name)+'</h2><div dir="ltr" style="text-align:right;color:#ddd">'+esc(s.user.email||'')+'</div><div class="dw-member-grid" id="dwMemberStats686"><div class="dw-member-stat"><b>…</b>جارٍ التحميل</div></div><p class="dw-member-muted" id="dwMemberNote686">رقم العضوية: غير مسند بعد · ختم الحضور: غير متاح بعد</p>';
function stat(label,val){return '<div class="dw-member-stat"><b>'+esc(val)+'</b>'+label+'</div>'}

var editBox=document.createElement('div');editBox.style.cssText='margin-top:14px;display:flex;gap:8px;flex-wrap:wrap';
editBox.innerHTML='<input id="dwEditName690" type="text" maxlength="40" placeholder="اسم العرض / اسم المستخدم" style="flex:1;min-width:180px;box-sizing:border-box;padding:11px;border-radius:12px;border:1px solid #f5c518;background:#111;color:#fff;font-size:16px"><button id="dwSaveName690" type="button" style="background:#f5c518;color:#111;border:0;font-weight:900;padding:11px 18px;border-radius:12px;cursor:pointer">حفظ الاسم</button><div id="dwEditMsg690" style="width:100%;color:#ddd;font-size:13px">هذا الاسم هو اسم العرض واسم المستخدم للدخول.</div>';
card.appendChild(editBox);
document.getElementById('dwSaveName690').onclick=function(){
  var val=document.getElementById('dwEditName690').value.trim();var msg=document.getElementById('dwEditMsg690');
  if(val.length<2){msg.textContent='اكتب اسمًا من حرفين على الأقل.';return;}
  fetch('dw-community-live.js?v=715').then(function(r){return r.text()}).then(function(t){
    var mm=t.match(/sb_publishable_[A-Za-z0-9_\-]+/);var H={'apikey':mm[0],'Authorization':'Bearer '+s.access_token,'Content-Type':'application/json'};
    return fetch(SB+'/rest/v1/dw_community_profiles?select=user_id&user_id=neq.'+s.user.id+'&display_name=ilike.'+encodeURIComponent(val),{headers:H})
    .then(function(r){return r.ok?r.json():[]}).then(function(rows){
      if(rows&&rows.length){msg.textContent='هذا الاسم مستعمل من حساب آخر. اختر اسمًا آخر.';return null;}
      return fetch(SB+'/rest/v1/dw_community_profiles?on_conflict=user_id',{method:'POST',headers:Object.assign({'Prefer':'resolution=merge-duplicates,return=representation'},H),body:JSON.stringify({user_id:s.user.id,display_name:val})});
    });
  }).then(function(r){if(!r)return;if(r.ok){document.getElementById('dwMemberName690').textContent=val;msg.textContent='تم حفظ الاسم. يمكنك الدخول به كاسم مستخدم.';}else msg.textContent='تعذّر الحفظ الآن. حاول مرة أخرى.';})
  .catch(function(){msg.textContent='تعذّر الاتصال. حاول مرة أخرى.';});
};
fetch('dw-community-live.js?v=715').then(function(r){return r.text()}).then(function(t){
  var mm=t.match(/sb_publishable_[A-Za-z0-9_\-]+/);if(!mm)throw new Error('key');
  var H={'apikey':mm[0],'Authorization':'Bearer '+s.access_token};
  function rows(path){return fetch(SB+'/rest/v1/'+path,{headers:H}).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]})}
  function count(table,extra){return fetch(SB+'/rest/v1/'+table+'?select='+(table==='dw_post_reactions'?'post_id':'id')+'&user_id=eq.'+s.user.id+(extra||'')+'&limit=1000',{headers:H}).then(function(r){if(!r.ok)return null;return r.json()}).then(function(rows){return Array.isArray(rows)?rows.length:null}).catch(function(){return null})}
  return Promise.all([
    fetch(SB+'/rest/v1/rpc/dw_weekly_ranking',{method:'POST',headers:Object.assign({'Content-Type':'application/json'},H),body:'{}'}).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]}),
    count('dw_posts','&status=eq.published'),count('dw_comments','&status=eq.published'),count('dw_post_reactions'),count('dw_predictions'),
    rows('dw_member_badges?select=badge_name&user_id=eq.'+s.user.id),
    rows('dw_community_profiles?select=*&user_id=eq.'+s.user.id)
  ]);
}).then(function(v){
  var ranking=v[0]||[];var mine=null,rank=null;
  var myName=(v[6]&&v[6][0]&&v[6][0].display_name)||name;ranking.forEach(function(x,i){if(x.user_id===s.user.id||(!x.user_id&&x.display_name===myName)){mine=x;rank=i+1}});
  var html='';
  var pts=mine?Number(mine.points):((v[1]===null||v[2]===null)?null:0);html+=stat('نقاط آخر 7 أيام',pts===null?'غير متاح':pts);
  html+=stat('ترتيبي هذا الأسبوع',rank?rank:(pts===0?'لا ترتيب بعد':'خارج أول 20'));
  html+=stat('منشورات منشورة',v[1]===null?'غير متاح':v[1]);
  html+=stat('تعليقات منشورة',v[2]===null?'غير متاح':v[2]);
  html+=stat('تفاعلاتي',v[3]===null?'غير متاح':v[3]);
  html+=stat('تكهناتي',v[4]===null?'غير متاح':v[4]);
  var badges=(v[5]||[]).map(function(b){return b.badge_name}).filter(Boolean);
  html+=stat('شاراتي',badges.length?badges.join('، '):'لا شارات بعد');
  document.getElementById('dwMemberStats686').innerHTML=html;
  var p=v[6]&&v[6][0];if(p&&p.display_name){document.getElementById('dwMemberName690').textContent=p.display_name;var inp=document.getElementById('dwEditName690');if(inp)inp.value=p.display_name;}var note=[];
  note.push('رقم العضوية: '+((p&&(p.member_number||p.membership_number))||'غير مسند بعد'));
  note.push('ختم الحضور: غير متاح بعد');
  if(p&&p.city)note.push('المدينة: '+p.city);
  document.getElementById('dwMemberNote686').textContent=note.join(' · ');
}).catch(function(){document.getElementById('dwMemberStats686').innerHTML=stat('النقاط','غير متاح الآن');});
})();
