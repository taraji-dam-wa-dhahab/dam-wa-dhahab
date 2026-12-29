/* dw-fan-rank: live RPC dw_weekly_ranking (posts10 comments5 reactions2 predictions3) */
(function(){var SB='https://taoxmkpdijsscbzyzgtw.supabase.co';var box=document.getElementById('rankBox');
function esc(s){return String(s||'').replace(/[<>&"]/g,function(c){return{'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]})}
fetch('dw-community-live.js?v=680').then(function(r){return r.text()}).then(function(t){
  var m=t.match(/sb_publishable_[A-Za-z0-9_\-]+/);if(!m)throw new Error('key');
  var headers={'apikey':m[0],'Content-Type':'application/json'};
  try{var ks=['dw_account_session_v676'];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k))ks.push(k)}for(var j=0;j<ks.length;j++){var o=JSON.parse(localStorage.getItem(ks[j])||'null');var s=o&&(o.session||o);if(s&&s.access_token){headers.Authorization='Bearer '+s.access_token;break}}}catch(e){}
  return fetch(SB+'/rest/v1/rpc/dw_weekly_ranking',{method:'POST',headers:headers,body:'{}'});
}).then(function(r){if(!r.ok)throw new Error('rpc '+r.status);return r.json()}).then(function(rows){
  rows=(rows||[]).filter(function(x){return Number(x.points)>0});
  if(!rows.length){box.innerHTML='<p class="muted">لا نشاط محسوب هذا الأسبوع بعد. شارك في المجتمع لتظهر في الترتيب.</p>';return;}
  box.innerHTML=rows.map(function(x,i){
    var details=[];if(Number(x.posts)>0)details.push(x.posts+' منشور');if(Number(x.comments)>0)details.push(x.comments+' تعليق');
    if(Number(x.reactions)>0)details.push(x.reactions+' تفاعل');if(Number(x.predictions)>0)details.push(x.predictions+' تكهن');
    return '<div class="row'+(i<3?' top':'')+'"><div class="pos">'+(i+1)+'</div><div><div class="name">'+esc(x.display_name||'مكشّخ')+'</div><div class="small">'+esc(details.join(' · '))+'</div></div><div class="pts">'+Number(x.points)+' نقطة</div></div>';}).join('');
}).catch(function(){box.innerHTML='<p class="muted">تعذّر تحميل الترتيب الآن. حاول مرة أخرى بعد قليل.</p>';});
})();
