/* dw-profile-679: current schema dw_posts/dw_comments/dw_post_reactions/dw_member_badges */
(function(){var SB='https://taoxmkpdijsscbzyzgtw.supabase.co';
function esc(s){return String(s||'').replace(/[<>&"]/g,function(c){return{'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]})}
function session(){try{var ks=['dw_account_session_v676'];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k))ks.push(k)}for(var j=0;j<ks.length;j++){var o=JSON.parse(localStorage.getItem(ks[j])||'null');var s=o&&(o.session||o);if(s&&s.access_token&&s.user)return s}}catch(e){}return null}
function key(){return fetch('dw-community-live.js?v=721').then(function(r){return r.text()}).then(function(t){var m=t.match(/sb_publishable_[A-Za-z0-9_\-]+/);return m?m[0]:''})}
function count(k,s,table,extra){return fetch(SB+'/rest/v1/'+table+'?select='+(table==='dw_post_reactions'?'post_id':'id')+'&user_id=eq.'+s.user.id+(extra||''),{headers:{'apikey':k,'Authorization':'Bearer '+s.access_token,'Prefer':'count=exact','Range':'0-0'}}).then(function(r){var cr=r.headers.get('content-range')||'';var n=parseInt(cr.split('/')[1],10);return isNaN(n)?0:n}).catch(function(){return 0})}
function rows(k,s,path){return fetch(SB+'/rest/v1/'+path,{headers:{'apikey':k,'Authorization':'Bearer '+s.access_token}}).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]})}
var box=document.getElementById('profileBox');var s=session();
if(!s){box.innerHTML='<p class="muted">أنت تتصفح كزائر. ادخل بحسابك القديم بنفس البريد وكلمة السر لتظهر لوحتك — لا تنشئ حسابًا آخر.</p><button data-dw-login="1" style="background:#c8102e;color:#fff;border:0;font-weight:900;padding:12px 20px;border-radius:12px;cursor:pointer">تسجيل / دخول بحسابي القديم</button>';return;}
var m=s.user.user_metadata||{};var name=m.display_name||m.full_name||m.name||(s.user.email||'').split('@')[0];
box.innerHTML='<div style="color:#7CFC9A;font-weight:800;font-size:13px">● مسجل الدخول</div><div style="font-size:26px;font-weight:900">'+esc(name)+'</div><div dir="ltr" style="text-align:right;color:#ddd">'+esc(s.user.email||'')+'</div><div id="profileMeta" class="muted"></div>';
key().then(function(k){if(!k)return;
  rows(k,s,'dw_community_profiles?select=*&user_id=eq.'+s.user.id).then(function(r){var p=r&&r[0];if(!p)return;var meta=[];
    if(p.display_name&&p.display_name!==name)meta.push('اسم المستخدم: '+p.display_name);
    if(p.city)meta.push('المدينة: '+p.city);if(p.username)meta.push('@'+p.username);if(p.bio)meta.push(p.bio);
    if(p.display_name){var pn=document.getElementById('dwProfileName690');if(pn)pn.textContent=p.display_name;}document.getElementById('profileMeta').textContent=meta.join(' · ');});
  Promise.all([count(k,s,'dw_posts','&status=eq.published'),count(k,s,'dw_comments','&status=eq.published'),count(k,s,'dw_post_reactions'),rows(k,s,'dw_member_badges?select=badge_name&user_id=eq.'+s.user.id)]).then(function(v){
    var labels=['منشورات منشورة','تعليقات منشورة','تفاعلاتي'];var html='';
    v.slice(0,3).forEach(function(n,i){html+='<div class="stat"><b>'+n+'</b>'+labels[i]+'</div>'});
    document.getElementById('profileStats').innerHTML=html;
    var ach=[];if(v[0]>=1)ach.push('أول منشور');if(v[0]>=5)ach.push('خمسة منشورات');if(v[1]>=1)ach.push('أول تعليق');if(v[1]>=10)ach.push('عشرة تعليقات');if(v[2]>=1)ach.push('أول تفاعل');if(v[2]>=20)ach.push('عشرون تفاعلًا');
    (v[3]||[]).forEach(function(b){if(b.badge_name)ach.push(b.badge_name)});
    if(ach.length){var a=document.getElementById('profileAch');a.style.display='block';a.innerHTML='<div style="font-weight:900;font-size:19px;margin-bottom:8px">إنجازاتي</div>'+ach.map(function(x){return'<span style="display:inline-block;margin:4px;padding:7px 13px;border:1px solid #f5c518;border-radius:999px;font-weight:800">'+esc(x)+'</span>'}).join('');}
    else if(!html){document.getElementById('profileStats').innerHTML='<div class="card muted">ابدأ بأول منشور أو تعليق في المجتمع لتظهر إنجازاتك هنا.</div>';}
  });});
})();
