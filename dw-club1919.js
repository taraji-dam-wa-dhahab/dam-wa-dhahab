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
