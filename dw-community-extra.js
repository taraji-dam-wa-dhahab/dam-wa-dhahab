/* DAM WA DHAHAB | notifications + weekly ranking (2026-12-29) */
(function(){
'use strict';
const CFG={url:'https://taoxmkpdijsscbzyzgtw.supabase.co',key:'sb_publishable_Bd2S7S_D8hTTUd7LzZD5Zw_pRRFglqo'};
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let sb=null,session=null;
function sdk(){return new Promise((ok,no)=>{if(window.supabase?.createClient)return ok();let s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.onload=()=>window.supabase?.createClient?ok():no(Error('sdk'));s.onerror=()=>no(Error('net'));document.head.appendChild(s)})}
async function ranking(){let box=$('dwWeekly');if(!box||!sb)return;let r=await sb.rpc('dw_weekly_ranking');
 if(r.error){box.innerHTML='<p class="dw-empty">تعذّر تحميل الترتيب حاليًا.</p>';return}
 if(!r.data?.length){box.innerHTML='<p class="dw-empty">لا نشاط منشور في آخر 7 أيام بعد. كن أول من يشارك.</p>';return}
 box.innerHTML='<ol class="dw-rank">'+r.data.map((x,i)=>'<li><span>'+(i+1)+'. '+esc(x.display_name)+'</span><b>'+x.points+' نقطة</b><small>منشورات '+x.posts+' - تعليقات '+x.comments+' - تفاعلات '+x.reactions+' - توقعات '+x.predictions+'</small></li>').join('')+'</ol>'}
async function notifications(){let box=$('dwNotifications');if(!box||!sb)return;
 if(!session){box.innerHTML='<p class="dw-empty">سجّل الدخول لترى إشعاراتك.</p>';return}
 let r=await sb.from('dw_notifications').select('id,title,body,is_read,created_at').order('created_at',{ascending:false}).limit(30);
 if(r.error){box.innerHTML='<p class="dw-empty">تعذّر تحميل الإشعارات حاليًا.</p>';return}
 let unread=(r.data||[]).filter(x=>!x.is_read).length;
 if($('dwNotifCount'))$('dwNotifCount').textContent=unread?('('+unread+' جديد)'):'';
 box.innerHTML=(r.data||[]).map(x=>'<article class="dw-notif'+(x.is_read?'':' dw-unread')+'"><b>'+esc(x.title)+'</b><p>'+esc(x.body)+'</p><time>'+new Date(x.created_at).toLocaleString('ar-TN')+'</time></article>').join('')||'<p class="dw-empty">لا إشعارات بعد. تصلك هنا التعليقات والتفاعلات ونشر منشوراتك.</p>'}
async function readAll(){if(!session)return;await sb.from('dw_notifications').update({is_read:true}).eq('user_id',session.user.id).eq('is_read',false);notifications()}
document.addEventListener('DOMContentLoaded',async()=>{try{await sdk();sb=window.supabase.createClient(CFG.url,CFG.key);
 let r=await sb.auth.getSession();session=r.data.session;
 sb.auth.onAuthStateChange((_e,s)=>{session=s;notifications()});
 if($('dwNotifReadAll'))$('dwNotifReadAll').onclick=readAll;
 ranking();notifications();}catch(e){}});
})();
