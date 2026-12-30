/* dw-account-678: visible account state + one shared Supabase session (home/community/card/admin/site) */
(function(){
if(window.__dwAccount678) return; window.__dwAccount678=true;
var SB='https://taoxmkpdijsscbzyzgtw.supabase.co';
var KEY='sb_publishable_Bd2S7S_D8hTTUd7LzZD5Zw_pRRFglqo';
var SBKEY='sb-taoxmkpdijsscbzyzgtw-auth-token';
var OWN='dw_account_session_v676';
var session=null, profileName='', busy=false;
function parse(v){try{return JSON.parse(v)}catch(e){return null}}
function norm(o){
  if(!o) return null;
  var s=o.session||o.currentSession||o.data&&o.data.session||o;
  if(s&&s.access_token){ if(!s.user&&o.user)s.user=o.user; return s; }
  if(o.access_token) return o;
  if(o.user&&(o.token||o.jwt)) return {access_token:o.token||o.jwt,refresh_token:o.refresh_token||o.refreshToken||'',user:o.user};
  return null;
}
function readStored(){
  var keys=[]; try{for(var i=0;i<localStorage.length;i++)keys.push(localStorage.key(i));}catch(e){}
  keys.sort(function(a,b){return (a===OWN?-2:a===SBKEY?-1:0)-(b===OWN?-2:b===SBKEY?-1:0)});
  for(var j=0;j<keys.length;j++){var k=keys[j];
    if(k===OWN||k===SBKEY||/^sb-.*-auth-token$/.test(k)||/dw.*(session|auth|user)/i.test(k)){
      var s=norm(parse(localStorage.getItem(k)));
      if(s&&s.access_token&&(s.user&&s.user.email||s.refresh_token)) return s;
    }}
  return null;
}
function save(s){
  session=s;
  try{localStorage.setItem(OWN,JSON.stringify(s));localStorage.setItem(SBKEY,JSON.stringify(s));}catch(e){}
}
function clearAll(){
  session=null;profileName='';
  try{var ks=[];for(var i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));
  ks.forEach(function(k){if(k===OWN||/^sb-.*-auth-token$/.test(k))localStorage.removeItem(k)});}catch(e){}
}
function user(){return session&&session.user||null}
function label(){
  var u=user(); if(!u) return '';
  var m=u.user_metadata||{};
  return profileName||m.display_name||m.full_name||m.name||(u.email?u.email.split('@')[0]:'مكشّخ');
}
function shortEmail(){var u=user();return u&&u.email?u.email:''}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function api(path,opts){
  opts=opts||{};opts.headers=Object.assign({'apikey':KEY,'Content-Type':'application/json'},opts.headers||{});
  if(session&&session.access_token)opts.headers.Authorization='Bearer '+session.access_token;
  return fetch(SB+path,opts);
}
function refresh(){
  if(!session||!session.refresh_token) return Promise.resolve(false);
  return fetch(SB+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:session.refresh_token})})
  .then(function(r){return r.ok?r.json():null}).then(function(d){if(d&&d.access_token){save(d);return true}return false}).catch(function(){return false});
}
function validate(){
  if(!session) return Promise.resolve();
  var exp=session.expires_at?session.expires_at*1000:0;
  var p=(exp&&exp<Date.now()+60000)?refresh():Promise.resolve(true);
  return p.then(function(ok){
    if(!ok&&exp&&exp<Date.now()){/* keep identity visible until server says no; try user endpoint */}
    return api('/auth/v1/user').then(function(r){
      if(r.ok)return r.json().then(function(u){if(u&&u.id){session.user=u;save(session);fetchProfile();}});
      if(r.status===401)return refresh().then(function(ok2){if(!ok2){clearAll();render();}});
    }).catch(function(){});
  });
}
function fetchProfile(){
  var u=user(); if(!u||!u.id)return;
  api('/rest/v1/dw_community_profiles?select=display_name&user_id=eq.'+encodeURIComponent(u.id))
  .then(function(r){return r.ok?r.json():[]}).then(function(rows){if(rows&&rows[0]&&rows[0].display_name){profileName=rows[0].display_name;render();}}).catch(function(){});
}
function panelHTML(id){
  if(user()){
    return '<div class="dw-acc676" id="'+id+'" dir="rtl" style="margin:96px 10px 10px;padding:14px;border:2px solid #f5c518;border-radius:16px;background:linear-gradient(135deg,#2a0000,#111);color:#fff;font-family:inherit">'
    +'<div style="font-size:13px;color:#7CFC9A;font-weight:800">● مسجل الدخول</div>'
    +'<div style="font-size:20px;font-weight:900;margin:4px 0">'+esc(label())+'</div>'
    +(shortEmail()?'<div dir="ltr" style="text-align:right;font-size:13px;color:#ddd;word-break:break-all">'+esc(shortEmail())+'</div>':'')
    +'<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">'
    +'<a href="member.html" style="flex:1;text-align:center;background:#c8102e;color:#fff;text-decoration:none;font-weight:900;padding:11px;border-radius:12px">بطاقتي</a>'
    +'<a href="community.html" style="flex:1;text-align:center;background:#222;color:#f5c518;text-decoration:none;font-weight:900;padding:11px;border-radius:12px;border:1px solid #f5c518">المجتمع</a>'
    +'<button type="button" data-dw-logout="1" style="flex:1;background:#fff;color:#900;border:0;font-weight:900;padding:11px;border-radius:12px;cursor:pointer">خروج</button></div></div>';
  }
  return '<div class="dw-acc676" id="'+id+'" dir="rtl" style="margin:96px 10px 10px;padding:14px;border:1px solid #f5c518;border-radius:16px;background:#171717;color:#fff">'
  +'<div style="font-weight:900;font-size:17px">حسابي</div><div style="font-size:13px;color:#ccc;margin:4px 0 10px">أنت تتصفح كزائر. ادخل بحسابك القديم بنفس البريد وكلمة السر — لا تنشئ حسابًا آخر.</div>'
  +'<button type="button" data-dw-login="1" style="width:100%;background:#c8102e;color:#fff;border:0;font-weight:900;padding:12px;border-radius:12px;cursor:pointer">تسجيل / دخول بحسابي القديم</button></div>';
}
function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim()}
function all(sel){return Array.prototype.slice.call(document.querySelectorAll(sel))}
function hideGuest(){
  if(!user())return;
  var pats=['تسجيل / دخول','عندي حساب','إنشاء حساب','انشاء حساب','سجل حسابك','dw-legacy-removed','dw-legacy','كن من المكشّخين','تسجيل الدخول','دخول / تسجيل'];
  all('a,button,div,p,section,aside,li,span').forEach(function(el){
    if(el.closest('.dw-acc676')||el.closest('#dwTopNav')||el.closest('#dwAccModal676'))return;
    var t=txt(el);if(t.length>140||t.indexOf('خروج')>-1||t.indexOf('لوحة')>-1)return;
    if(pats.some(function(p){return t.indexOf(p)>-1})){
      var box=el.closest('li')||el; box.style.setProperty('display','none','important'); el.setAttribute('data-dw-hidden-guest','1');
    }});
  /* community/member auth form */
  ['dwEmail','dwPassword','dwAuthMode','dwAuthSubmit','dwName'].forEach(function(id){var e=document.getElementById(id);if(e){var w=e.closest('label')||e;w.style.setProperty('display','none','important');}});
  var st=document.getElementById('dwAuthState');
  if(st&&st.textContent.indexOf('مسجل')<0)st.textContent='مسجل الدخول: '+label()+(shortEmail()?' ('+shortEmail()+')':'');
}
function removeOldLinks(){all('nav').forEach(function(n){if(n.closest('#dwTopNav')||n.id==='dwTopNav')return;var t=txt(n);if(t.indexOf('بطاقتي')>-1&&(t.indexOf('الموقع')>-1||t.indexOf('مركز المباريات')>-1))n.remove();});
  var names=['مجتمع المكشخين','مجتمع المكشّخين','المباراة المباشرة','بطاقة العضو','بطاقتي'];
  all('a,button').forEach(function(el){
    if(el.closest('#dwTopNav')||el.closest('.dw-acc676')||el.classList.contains('card')||el.classList.contains('royal-card')||el.closest('#royalHome683')||el.closest('#dwQuick678')||el.closest('#dwAccModal676'))return;
    var t=txt(el); if(!names.some(function(n){return t.indexOf(n)>-1}))return;
    var href=el.getAttribute&&el.getAttribute('href')||'';
    var anc=el,old=false;
    for(var i=0;i<6&&anc;i++){var c=(anc.className&&anc.className.baseVal!==undefined?anc.className.baseVal:anc.className)||'';
      var cs='';try{cs=getComputedStyle(anc).position}catch(e){}
      if(/bottom|tabbar|tab-bar|dock|legacy|old-nav|footer/i.test(c)||anc.tagName==='FOOTER'||cs==='fixed'&&anc!==el)old=true;
      anc=anc.parentElement;}
    if(t.indexOf('\uFFFD')>-1||old){
      var nav=el.closest('nav,footer');
      if(nav&&!nav.closest('#dwTopNav')){var links=nav.querySelectorAll('a,button');var onlyOld=Array.prototype.every.call(links,function(x){var xt=txt(x);return names.some(function(n){return xt.indexOf(n)>-1})||xt.indexOf('\uFFFD')>-1});
        if(onlyOld){nav.remove();return;}}
      el.remove();
    }});
  /* any remaining tofu nav/footer */
  all('nav,footer').forEach(function(n){if(!n.closest('#dwTopNav')&&txt(n).indexOf('\uFFFD')>-1&&/مجتمع|المباراة|بطاقة/.test(txt(n)))n.remove();});
}
function insertPanels(){var isPage=/community\.html|member\.html|dw-admin\.html|hub\.html|profile\.html/.test(location.pathname);if(!isPage){
  /* menu drawer: anchor on the guest login button or حسابي والتطبيق */
  var anchors=all('a,button').filter(function(el){if(el.closest('.dw-acc676'))return false;var t=txt(el);return t.indexOf('تسجيل / دخول')>-1||t.indexOf('حسابي والتطبيق')>-1||t.indexOf('سجل حسابك')>-1});
  var menuBox=null;
  for(var i=0;i<anchors.length;i++){var c=anchors[i].closest('dialog,[role="dialog"],aside');if(c){menuBox=c;break;}}
  if(!menuBox&&anchors[0])menuBox=anchors[0].parentElement&&anchors[0].parentElement.parentElement;
  if(menuBox&&!menuBox.querySelector('#dwAccMenu676')){
    var d=document.createElement('div');d.innerHTML=panelHTML('dwAccMenu676');
    menuBox.insertBefore(d.firstChild,menuBox.firstChild);
  } else if(menuBox){
    var old=menuBox.querySelector('#dwAccMenu676');var tmp=document.createElement('div');tmp.innerHTML=panelHTML('dwAccMenu676');old.replaceWith(tmp.firstChild);
  }
  /* حسابي والتطبيق section content */
  var secBtn=all('a,button,summary,h2,h3').filter(function(el){return txt(el).indexOf('حسابي والتطبيق')>-1&&!el.closest('.dw-acc676')})[0];
  if(secBtn){
    var content=secBtn.nextElementSibling;
    if(content&&!content.querySelector('#dwAccSection676')){
      var d2=document.createElement('div');d2.innerHTML=panelHTML('dwAccSection676');content.insertBefore(d2.firstChild,content.firstChild);
    }else if(content){
      var o2=content.querySelector('#dwAccSection676');var t2=document.createElement('div');t2.innerHTML=panelHTML('dwAccSection676');o2.replaceWith(t2.firstChild);
    }
    if(user()&&content&&menuBox&&menuBox.contains(secBtn)){
      content.hidden=false;content.style.removeProperty('display');
      if(getComputedStyle(content).display==='none')content.style.display='block';
      secBtn.setAttribute('aria-expanded','true');
    }
  }
  } /* community / member / admin: status at top of main */
  if(/community\.html|member\.html|dw-admin\.html|hub\.html|profile\.html/.test(location.pathname)){
    var main=document.querySelector('main')||document.body;
    var ex=document.getElementById('dwAccPage676');
    var t3=document.createElement('div');t3.innerHTML=panelHTML('dwAccPage676');
    if(ex)ex.replaceWith(t3.firstChild);else main.insertBefore(t3.firstChild,main.firstChild);
  }
}
function markTopAccount(){
  all('a,button').forEach(function(el){
    var al=el.getAttribute&&el.getAttribute('aria-label')||'';
    if(al==='حسابي'||txt(el)==='حسابي'){
      el.style.position=el.style.position||'relative';
      var dot=el.querySelector('.dw-acc-dot676');
      if(user()){
        el.setAttribute('aria-label','حسابي — مسجل: '+label());el.title='مسجل: '+label()+(shortEmail()?' — '+shortEmail():'');
        if(!dot){dot=document.createElement('span');dot.className='dw-acc-dot676';dot.style.cssText='position:absolute;top:2px;inset-inline-end:2px;width:11px;height:11px;border-radius:50%;background:#22c55e;border:2px solid #fff;z-index:5';el.appendChild(dot);}
      }else if(dot)dot.remove();
    }});
}
function render(){try{removeOldLinks();insertPanels();hideGuest();markTopAccount();}catch(e){}}

function resolveEmail(identifier){
  identifier=String(identifier||'').trim();
  if(identifier.indexOf('@')>-1)return Promise.resolve(identifier);
  return fetch(SB+'/rest/v1/rpc/dw_email_for_username',{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify({p_username:identifier})})
  .then(function(r){return r.ok?r.json():null}).then(function(v){return typeof v==='string'?v:null}).catch(function(){return null});
}
function forgotPassword(identifier,msg){
  resolveEmail(identifier).then(function(email){
    var done=function(){msg.style.color='#7CFC9A';msg.textContent='إذا كان الحساب موجودًا، سيصلك رابط استرجاع إلى بريدك المسجل. تحقق من البريد والرسائل غير المرغوبة.';};
    if(!email){done();return;}
    fetch(SB+'/auth/v1/recover',{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify({email:email,redirect_to:location.origin+location.pathname})}).then(done).catch(done);
  });
}
function recoveryCheck(){
  var h=location.hash||'';if(h.indexOf('type=recovery')<0||h.indexOf('access_token=')<0)return;
  var q=new URLSearchParams(h.slice(1));var token=q.get('access_token');var refresh=q.get('refresh_token')||'';
  closeModal();
  var w=document.createElement('div');w.id='dwAccModal676';w.dir='rtl';
  w.style.cssText='position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:16px';
  w.innerHTML='<form id="dwRecForm689" style="background:#151515;color:#fff;border:2px solid #f5c518;border-radius:20px;padding:22px;width:min(420px,100%)"><div style="font-size:22px;font-weight:900">تعيين كلمة سر جديدة</div><label style="display:block;font-weight:800;margin:14px 0 6px">كلمة السر الجديدة</label><input id="dwRecPass1" type="password" autocomplete="new-password" required minlength="6" dir="ltr" style="width:100%;box-sizing:border-box;padding:13px;border-radius:12px;border:1px solid #555;background:#fff;color:#111;font-size:16px"><label style="display:block;font-weight:800;margin:12px 0 6px">تأكيد كلمة السر</label><input id="dwRecPass2" type="password" autocomplete="new-password" required minlength="6" dir="ltr" style="width:100%;box-sizing:border-box;padding:13px;border-radius:12px;border:1px solid #555;background:#fff;color:#111;font-size:16px"><div id="dwRecMsg" style="min-height:22px;color:#ffb3b3;margin:10px 0"></div><button type="submit" style="width:100%;background:#c8102e;color:#fff;border:0;font-weight:900;font-size:17px;padding:14px;border-radius:12px;cursor:pointer">حفظ والدخول</button></form>';
  document.body.appendChild(w);
  document.getElementById('dwRecForm689').addEventListener('submit',function(e){e.preventDefault();
    var p1=document.getElementById('dwRecPass1').value;var p2=document.getElementById('dwRecPass2').value;var msg=document.getElementById('dwRecMsg');
    if(p1!==p2){msg.textContent='كلمتا السر غير متطابقتين.';return;}
    fetch(SB+'/auth/v1/user',{method:'PUT',headers:{'apikey':KEY,'Authorization':'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({password:p1})})
    .then(function(r){return r.json().then(function(u){return{ok:r.ok,u:u}})})
    .then(function(x){if(x.ok){save({access_token:token,refresh_token:refresh,token_type:'bearer',user:x.u});history.replaceState(null,'',location.pathname+location.search);closeModal();render();fetchProfile();}
      else msg.textContent='تعذّر تعيين كلمة السر. اطلب رابط استرجاع جديدًا.';})
    .catch(function(){msg.textContent='تعذّر الاتصال. حاول مرة أخرى.';});
  });
}
function openModal(){closeModal();try{document.querySelectorAll('dialog[open]').forEach(function(d){try{d.close()}catch(e){d.removeAttribute('open')}})}catch(e){}
  var w=document.createElement('div');w.id='dwAccModal676';w.dir='rtl';
  w.style.cssText='position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px';
  w.innerHTML='<form id="dwAccForm676" style="background:#151515;color:#fff;border:2px solid #f5c518;border-radius:20px;padding:22px;width:min(420px,100%);font-family:inherit">'
  +'<div style="font-size:22px;font-weight:900">الدخول بحسابك القديم</div>'
  +'<p style="color:#ddd;font-size:14px;line-height:1.7">استعمل اسم المستخدم أو نفس البريد، مع كلمة السر. حسابك وصلاحياتك يبقيان كما هما — لا تنشئ حسابًا جديدًا.</p>'
  +'<label style="display:block;font-weight:800;margin:12px 0 6px">اسم المستخدم أو البريد</label>'
  +'<input id="dwAccEmail676" type="text" autocomplete="username" required dir="ltr" style="width:100%;box-sizing:border-box;padding:13px;border-radius:12px;border:1px solid #555;background:#fff;color:#111;font-size:16px">'
  +'<label style="display:block;font-weight:800;margin:12px 0 6px">كلمة السر</label>'
  +'<input id="dwAccPass676" type="password" autocomplete="current-password" required dir="ltr" style="width:100%;box-sizing:border-box;padding:13px;border-radius:12px;border:1px solid #555;background:#fff;color:#111;font-size:16px">'
  +'<div id="dwAccMsg676" style="min-height:22px;color:#ffb3b3;font-size:14px;margin:10px 0"></div>'
  +'<button id="dwAccGo676" type="submit" style="width:100%;background:#c8102e;color:#fff;border:0;font-weight:900;font-size:17px;padding:14px;border-radius:12px;cursor:pointer">دخول</button>'
  +'<button type="button" id="dwAccForgot689" style="width:100%;margin-top:9px;background:transparent;color:#f5c518;border:0;font-weight:900;padding:8px;cursor:pointer">نسيت كلمة السر؟</button>'
            +'<button type="button" id="dwAccClose676" style="width:100%;margin-top:9px;background:transparent;color:#fff;border:1px solid #666;font-weight:800;padding:11px;border-radius:12px;cursor:pointer">إغلاق</button></form>';
  document.body.appendChild(w);
  document.getElementById('dwAccClose676').onclick=closeModal;var fg=document.getElementById('dwAccForgot689');if(fg)fg.onclick=function(){var id=document.getElementById('dwAccEmail676').value.trim();var msg=document.getElementById('dwAccMsg676');if(!id){msg.textContent='اكتب اسم المستخدم أو البريد أولًا، ثم اضغط نسيت كلمة السر.';return;}forgotPassword(id,msg);};
  w.addEventListener('click',function(e){if(e.target===w)closeModal()});
  document.getElementById('dwAccForm676').addEventListener('submit',function(e){
    e.preventDefault();if(busy)return;busy=true;
    var msg=document.getElementById('dwAccMsg676');msg.textContent='جارٍ الدخول…';
    var identifier=document.getElementById('dwAccEmail676').value.trim();
    var pass=document.getElementById('dwAccPass676').value;
    resolveEmail(identifier).then(function(email){if(!email)throw new Error('generic');return fetch(SB+'/auth/v1/token?grant_type=password',{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify({email:email,password:pass})})})
    .then(function(r){return r.json().then(function(d){return{ok:r.ok,d:d}})})
    .then(function(x){
      busy=false;
      if(x.ok&&x.d.access_token){save(x.d);profileName='';closeModal();render();fetchProfile();
        setTimeout(render,300);setTimeout(render,1200);}
      else{msg.textContent='تعذّر الدخول: تأكد من اسم المستخدم أو البريد وكلمة السر، ثم حاول مرة أخرى.';}
    }).catch(function(){busy=false;msg.textContent='تعذّر الاتصال. تحقق من الإنترنت ثم حاول مرة أخرى.';});
  });
  setTimeout(function(){var e=document.getElementById('dwAccEmail676');if(e)e.focus()},50);
}
function closeModal(){var m=document.getElementById('dwAccModal676');if(m)m.remove();}
function logout(){
  var done=function(){clearAll();render();setTimeout(render,300);};
  if(session&&session.access_token){api('/auth/v1/logout',{method:'POST'}).then(done).catch(done);}else done();
}
document.addEventListener('click',function(e){
  var t=e.target;
  if(t.closest&&t.closest('[data-dw-logout]')){e.preventDefault();e.stopPropagation();logout();return;}
  if(t.closest&&t.closest('[data-dw-login]')){e.preventDefault();e.stopPropagation();openModal();return;}
  var btn=t.closest&&t.closest('a,button');
  if(btn&&!btn.closest('.dw-acc676')&&!btn.closest('#dwAccModal676')){
    var bt=txt(btn);
    if(!user()&&(/تسجيل \/ دخول|عندي حساب|إنشاء حساب|انشاء حساب|سجل حسابك|تسجيل الدخول/.test(bt))){
      /* community/member keep their own working form */
      if(!/community\.html|member\.html/.test(location.pathname)){e.preventDefault();e.stopPropagation();openModal();return;}
    }
  }
  setTimeout(render,250);setTimeout(render,900);
},true);
window.addEventListener('storage',function(){var s=readStored();if(s)session=s;render();});
document.addEventListener('visibilitychange',function(){if(!document.hidden){var s=readStored();if(s)session=s;render();}});
session=readStored();recoveryCheck();
if(session)save(session);
render();
validate().then(render);
fetchProfile();
setInterval(function(){var s=readStored();if(s&&(!session||s.access_token!==session.access_token))session=s;render();},2000);
document.addEventListener('click',function(){setTimeout(function(){try{hideGuest()}catch(e){}},30);setTimeout(function(){try{hideGuest()}catch(e){}},150);},true);/*dw726*/})();
