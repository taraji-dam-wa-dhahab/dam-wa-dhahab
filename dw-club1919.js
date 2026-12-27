(function(){
  if(window.__dwClub1919)return;window.__dwClub1919=1;
  var SB='https://taoxmkpdijsscbzyzgtw.supabase.co/rest/v1/votes';
  var KEY='sb_publishable_Bd2S7S_D8hTTUd7LzZD5Zw_pRRFglqo';
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
  function uid(){var id=ls('dw1919_device');if(!id){id='d-'+Math.random().toString(36).slice(2)+Date.now().toString(36);ls('dw1919_device',id);}return id;}
  function memberNo(){var n=ls('dw1919_member_no');if(!n){var h=0,s=uid();for(var i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))>>>0;n='DW-1919-'+String(h%900000+100000);ls('dw1919_member_no',n);}return n;}
  function headers(extra){var h={apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'};if(extra)for(var k in extra)h[k]=extra[k];return h;}
  var AUTH=null;function session(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('auth-token')>-1){var v=JSON.parse(localStorage.getItem(k));var s=v.currentSession||v;if(s&&s.access_token&&s.user)return s;}}}catch(e){}return null;}function ensureAuth(){AUTH=session();return Promise.resolve(AUTH);}function get(q){return fetch(SB+'?'+q,{headers:headers()}).then(function(r){return r.ok?r.json():[];}).catch(function(){return[];});}
  function post(row){return ensureAuth().then(function(s){if(!s){var m=document.getElementById('dw1919-msg');if(m)m.textContent='سجّل الدخول في التطبيق لتأكيد العضوية والدعوات';return;}row.user_id=s.user.id;var h=headers({Prefer:'return=minimal'});h.Authorization='Bearer '+s.access_token;return fetch(SB,{method:'POST',headers:h,body:JSON.stringify(row)});}).catch(function(){});}
  function mount(){
    if(document.getElementById('dw-club1919'))return true;
    var host=null;
    document.querySelectorAll('section,article,div').forEach(function(e){var t=e.textContent||'';if(!host&&/أول 100 مكشخ/.test(t)&&t.length<2500)host=e;});
    var sec=document.createElement('section');sec.id='dw-club1919';sec.dir='rtl';
    sec.style.cssText='background:linear-gradient(135deg,#050505,#171106);border:2px solid #d9a521;border-radius:22px;padding:22px;margin:18px auto;max-width:980px;color:#fff;box-shadow:0 12px 40px rgba(0,0,0,.45)';
    var no=memberNo(),link=location.origin+location.pathname+'?ref='+encodeURIComponent(no);
    sec.innerHTML='<h2 style="color:#f5c542;margin:0 0 8px">🏆 نادي 1919 — بطاقة مكشخ</h2>'
      +'<p style="color:#e8dcc0">رقم العضوية الثابت: <b dir="ltr" style="color:#f5c542">'+no+'</b></p>'
      +'<p>عدّاد الأعضاء نحو 1919: <b id="dw1919-count">…</b> / 1919</p>'
      +'<div style="background:#2a2110;border-radius:99px;height:14px;overflow:hidden"><div id="dw1919-bar" style="background:linear-gradient(90deg,#c8102e,#f5c542);height:100%;width:0%"></div></div>'
      +'<p>الدعوات المؤكدة: <b id="dw1919-invites">…</b> · النقاط: <b id="dw1919-points">…</b> (50 نقطة لكل دعوة مؤكدة)</p>'
      +'<p id="dw1919-rank">الرتبة: …</p>'
      +'<button id="dw1919-share" style="background:#d9a521;color:#111;border:0;border-radius:12px;padding:12px 20px;font-weight:800;cursor:pointer">مشاركة دعوتي</button> '
      +'<button id="dw1919-copy" style="background:#222;color:#f5c542;border:1px solid #d9a521;border-radius:12px;padding:12px 20px;font-weight:800;cursor:pointer">نسخ رابط الدعوة</button>'
      +'<p id="dw1919-msg" style="color:#b7f0c2"></p>';
    if(host&&host.parentNode){host.parentNode.insertBefore(sec,host);host.remove();}
    else{var main=document.querySelector('main')||document.body;main.appendChild(sec);}
    function msg(t){var m=document.getElementById('dw1919-msg');if(m)m.textContent=t;}
    document.getElementById('dw1919-share').onclick=function(){var data={title:'نادي 1919 — دم وذهب',text:'انضم إلى نادي 1919 في تطبيق دم وذهب',url:link};if(navigator.share)navigator.share(data).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(link).then(function(){msg('تم نسخ رابط الدعوة');});};
    document.getElementById('dw1919-copy').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(link).then(function(){msg('تم نسخ رابط الدعوة: '+link);});};
    var ref=new URLSearchParams(location.search).get('ref');
    var jobs=[];
    if(!ls('dw1919_registered'))jobs.push(post({category:'club1919_member',choice:no,user_id:uid()}).then(function(){ls('dw1919_registered','1');}));
    if(ref&&ref!==no&&!ls('dw1919_invited_by'))jobs.push(post({category:'club1919_invite',choice:ref,user_id:uid()}).then(function(){ls('dw1919_invited_by',ref);}));
    Promise.all(jobs).then(function(){
      return Promise.all([
        get('select=choice,created_at&category=eq.club1919_member&order=created_at.asc&limit=1919'),
        get('select=id&category=eq.club1919_invite&choice=eq.'+encodeURIComponent(no))
      ]);
    }).then(function(res){
      var members=res[0]||[],invites=(res[1]||[]).length;
      var seen={},uniq=[];members.forEach(function(m){if(!seen[m.choice]){seen[m.choice]=1;uniq.push(m.choice);}});
      var count=Math.max(uniq.length,1),rank=uniq.indexOf(no)+1;
      var c=document.getElementById('dw1919-count');if(c)c.textContent=count;
      var b=document.getElementById('dw1919-bar');if(b)b.style.width=Math.min(100,count/1919*100)+'%';
      var iv=document.getElementById('dw1919-invites');if(iv)iv.textContent=invites;
      var pt=document.getElementById('dw1919-points');if(pt)pt.textContent=invites*50;
      var rk=document.getElementById('dw1919-rank');if(rk)rk.innerHTML=rank>0?('الرتبة: <b>'+rank+'</b>'+(rank<=100?' · 🏅 من أول 100 مكشخ':'')):'الرتبة: تُحسب بعد التسجيل';
    });
    return true;
  }
  var tries=0,iv=setInterval(function(){if(mount()||++tries>30)clearInterval(iv);},700);
  if(document.readyState!=='loading')mount();else document.addEventListener('DOMContentLoaded',mount);
})();

/* dw1919 luxury card: QR invite, PNG download, copy number, share (no DB change) */
(function(){
var QR=null,NO='',LINK='';
function msg(t){var m=document.getElementById('dw1919-msg');if(m)m.textContent=t;}
function drawQR(cv,size){if(!QR||!cv)return;var n=QR.getModuleCount(),ctx=cv.getContext('2d'),cell=size/(n+8);cv.width=size;cv.height=size;ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);ctx.fillStyle='#111';for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(QR.isDark(r,c))ctx.fillRect((c+4)*cell,(r+4)*cell,Math.ceil(cell),Math.ceil(cell));}
function txt(id){var e=document.getElementById(id);return e?e.textContent.trim():'…';}
function downloadPNG(){var cv=document.createElement('canvas');cv.width=1080;cv.height=1350;var x=cv.getContext('2d');var g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,'#050505');g.addColorStop(.55,'#2a0a0a');g.addColorStop(1,'#171106');x.fillStyle=g;x.fillRect(0,0,1080,1350);x.strokeStyle='#d9a521';x.lineWidth=10;x.strokeRect(36,36,1008,1278);x.textAlign='center';x.fillStyle='#f5c542';x.font='bold 92px sans-serif';x.fillText('نادي 1919',540,180);x.fillStyle='#fff';x.font='bold 64px sans-serif';x.fillText('بطاقة مكشخ الفاخرة',540,280);x.fillStyle='#f5c542';x.font='bold 58px monospace';x.fillText(NO,540,390);x.fillStyle='#e8dcc0';x.font='44px sans-serif';x.fillText('الأعضاء: '+txt('dw1919-count')+' / 1919',540,480);x.fillText('النقاط: '+txt('dw1919-points')+' · الدعوات: '+txt('dw1919-invites'),540,555);var rk=document.getElementById('dw1919-rank');x.fillText(rk?rk.textContent.trim():'',540,630);if(QR){var q=document.createElement('canvas');drawQR(q,440);x.drawImage(q,320,690,440,440);}x.fillStyle='#f5c542';x.font='bold 40px sans-serif';x.fillText('امسح QR للانضمام إلى نادي 1919',540,1210);x.fillStyle='#fff';x.font='32px sans-serif';x.fillText('دم وذهب — الترجي الرياضي التونسي',540,1270);var a=document.createElement('a');a.download='club1919-'+NO+'.png';a.href=cv.toDataURL('image/png');a.click();msg('تم تحميل بطاقة PNG');}
function add(){var sec=document.getElementById('dw-club1919');if(!sec)return false;if(document.getElementById('dw1919-luxury'))return true;var m=(sec.textContent||'').match(/DW-1919-\d+/);if(!m)return false;NO=m[0];LINK=location.origin+location.pathname+'?ref='+encodeURIComponent(NO);sec.style.background='linear-gradient(145deg,#050505,#2a0a0a 55%,#171106)';sec.style.boxShadow='0 18px 55px rgba(217,165,33,.35)';var d=document.createElement('div');d.id='dw1919-luxury';d.style.cssText='text-align:center;margin-top:18px;padding:18px;border:1px solid #d9a521;border-radius:18px;background:rgba(0,0,0,.35)';d.innerHTML='<h3 style="color:#f5c542;margin:0 0 10px">✨ بطاقة 1919 الفاخرة</h3><canvas id="dw1919-qr" width="220" height="220" style="background:#fff;border-radius:14px;padding:8px;max-width:70vw;height:auto" aria-label="QR دعوة نادي 1919"></canvas><p style="color:#e8dcc0">امسح QR لدعوة مكشخ جديد — كل دعوة مؤكدة = 50 نقطة</p><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center"><button id="dw1919-png" style="background:#f5c542;color:#111;border:0;border-radius:12px;padding:12px 18px;font-weight:800;cursor:pointer">⬇ تحميل PNG</button><button id="dw1919-copyno" style="background:#222;color:#f5c542;border:1px solid #d9a521;border-radius:12px;padding:12px 18px;font-weight:800;cursor:pointer">نسخ رقم العضوية</button><button id="dw1919-share2" style="background:#c8102e;color:#fff;border:0;border-radius:12px;padding:12px 18px;font-weight:800;cursor:pointer">مشاركة الدعوة</button></div>';var msgEl=document.getElementById('dw1919-msg');if(msgEl)sec.insertBefore(d,msgEl);else sec.appendChild(d);document.getElementById('dw1919-png').onclick=downloadPNG;document.getElementById('dw1919-copyno').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(NO).then(function(){msg('تم نسخ رقم العضوية: '+NO);});};document.getElementById('dw1919-share2').onclick=function(){var data={title:'نادي 1919 — دم وذهب',text:'انضم إلى نادي 1919 في تطبيق دم وذهب — بطاقتي '+NO,url:LINK};if(navigator.share)navigator.share(data).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(data.text+' '+LINK).then(function(){msg('تم نسخ رابط الدعوة: '+LINK);});};var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';s.onload=function(){try{QR=qrcode(10,'M');QR.addData(LINK);QR.make();drawQR(document.getElementById('dw1919-qr'),440);}catch(e){msg('تعذر إنشاء QR');}};s.onerror=function(){msg('تعذر تحميل QR');};document.head.appendChild(s);return true;}
var n=0,iv=setInterval(function(){if(add()||++n>40)clearInterval(iv);},700);add();
})();
