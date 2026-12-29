/* DAM WA DHAHAB 4.5 — public shared-content reader.
   Reads only public tables using the publishable key; RLS controls visibility. */
(()=>{'use strict';
const CFG={url:"https://taoxmkpdijsscbzyzgtw.supabase.co",key:"sb_publishable_Bd2S7S_D8hTTUd7LzZD5Zw_pRRFglqo"};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date=v=>{try{return new Intl.DateTimeFormat('ar-TN',{dateStyle:'medium'}).format(new Date(v))}catch{return ''}};
function mount(){
 if(document.getElementById('dwSharedCloud'))return;
 const host=document.querySelector('main')||document.body;
 const box=document.createElement('section');box.id='dwSharedCloud';box.dir='rtl';
 box.innerHTML='<div class="dwsc-head"><div><small>DAM WA DHAHAB • LIVE PLATFORM</small><h2>منصة دم وذهب الموحدة</h2><p>آخر المستجدات المنشورة من المصدر المشترك</p></div><span class="dwsc-live">● LIVE</span></div><div class="dwsc-grid"><article><h3>📰 آخر الأخبار</h3><div id="dwsc-news" class="dwsc-list">جارٍ تحميل المحتوى…</div></article><article><h3>⚽ مركز المباريات</h3><div id="dwsc-matches" class="dwsc-list">جارٍ تحميل الروزنامة…</div></article><article><h3>👑 نادي 1919</h3><div id="dwsc-club" class="dwsc-list">جارٍ تحميل معلومات النادي…</div></article></div><p class="dwsc-foot" id="dwsc-status">الاتصال بالمصدر المشترك…</p>';
 const style=document.createElement('style');style.textContent=`#dwSharedCloud{margin:22px auto;padding:clamp(14px,3vw,24px);max-width:1160px;border:1px solid #8d6b22;border-radius:20px;background:radial-gradient(circle at 90% 0,#351014,#111 55%);color:#f8f3e6;font-family:inherit;box-sizing:border-box}#dwSharedCloud *{box-sizing:border-box}.dwsc-head{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid #59451d;padding-bottom:14px}.dwsc-head small{color:#e6bd4e;letter-spacing:1px}.dwsc-head h2{margin:5px 0;color:#f1c94f}.dwsc-head p,.dwsc-foot{color:#c5bda9;font-size:13px;margin:5px 0}.dwsc-live{color:#9ee0a8;font-weight:800;font-size:12px}.dwsc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;margin-top:15px}.dwsc-grid article{padding:14px;border:1px solid #49391b;border-radius:14px;background:#0b0b0bd9;min-width:0}.dwsc-grid h3{margin:0 0 10px;color:#f1c94f;font-size:17px}.dwsc-item{padding:10px 0;border-top:1px solid #302819}.dwsc-item:first-child{border-top:0}.dwsc-item strong{display:block;color:#fff;line-height:1.6}.dwsc-item p{margin:4px 0;color:#c8c1b1;font-size:13px;line-height:1.7}.dwsc-item small{color:#d9b84f}.dwsc-empty{color:#aaa;font-size:13px;line-height:1.8}.dwsc-item img{width:100%;max-height:150px;object-fit:cover;border-radius:9px;margin:5px 0}#dwSharedCloud a{color:#f1c94f}`;document.head.appendChild(style);
 if(host===document.body)host.insertBefore(box,host.firstChild);else host.appendChild(box);
}
async function get(path){const r=await fetch(CFG.url+'/rest/v1/'+path,{headers:{apikey:CFG.key,Authorization:'Bearer '+CFG.key}});if(!r.ok)throw Error('HTTP '+r.status);return r.json()}
function items(el,arr,kind){if(!arr?.length){el.innerHTML='<div class="dwsc-empty">لا يوجد محتوى منشور حاليًا.</div>';return}
 el.innerHTML=arr.slice(0,5).map(x=>{if(kind==='match'){const p=x.payload||{};const ms=Array.isArray(p.matches)?p.matches:[];return ms.slice(0,5).map(m=>`<div class="dwsc-item"><strong>${esc(m.home||m.homeTeam||m.team1||'الترجي')} × ${esc(m.away||m.awayTeam||m.team2||'المنافس')}</strong><p>${esc(m.competition||m.tournament||'')} ${esc(m.date||'')} ${esc(m.time||'')}</p></div>`).join('')||'<div class="dwsc-empty">لا توجد مباريات في الروزنامة السحابية بعد.</div>'}
 if(kind==='club')return `<div class="dwsc-item"><strong>${esc(x.name||'1919 MEMBERS CLUB')}</strong><p>الطاقة الاستيعابية: ${esc(x.member_limit||1919)} عضو</p><p>${esc(x.message||'')}</p></div>`;
 return `<div class="dwsc-item"><strong>${esc(x.title)}</strong>${x.image?`<img loading="lazy" src="${esc(x.image)}" alt="">`:''}<p>${esc(x.summary||'')}</p><small>${esc(x.type||'خبر')} · ${date(x.updated_at)}</small></div>`}).join('')}
async function start(){mount();const status=document.getElementById('dwsc-status');if(!CFG.url.startsWith('https://')||CFG.key.startsWith('YOUR_')){status.textContent='يلزم إعداد رابط Supabase والمفتاح العام في dw-public-live.js.';return}
 try{const [news,match,club]=await Promise.all([
 get('dw_content_items?select=id,type,title,summary,image,updated_at&status=eq.published&order=updated_at.desc&limit=5'),
 get('dw_matchday?select=payload& id=eq.main'.replace(' ','')),
 get('dw_club_settings?select=name,member_limit,message&id=eq.main')
 ]);items(document.getElementById('dwsc-news'),news,'news');items(document.getElementById('dwsc-matches'),match,'match');items(document.getElementById('dwsc-club'),club,'club');status.textContent='تم تحميل البيانات العامة من Supabase · '+new Date().toLocaleString('ar-TN');}
 catch(e){status.textContent='المصدر السحابي غير مفعّل أو لم تُطبّق ترحيلات 4.4 بعد. المحتوى الحالي للموقع والتطبيق يبقى كما هو. ('+e.message+')';}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();