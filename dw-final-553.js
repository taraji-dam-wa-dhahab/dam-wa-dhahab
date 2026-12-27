(function(){
  function dark(){var st=document.getElementById('dw-dark-553');if(!st){st=document.createElement('style');st.id='dw-dark-553';(document.head||document.documentElement).appendChild(st);}st.textContent=':root{color-scheme:dark;--dw-bg:#0b1220;--dw-surface:#131c2e;--dw-text:#f3f6fb;--dw-muted:#aeb9cc;--dw-gold:#d9a521;--dw-red:#c8102e}html,body{background-color:#0b1220!important;background-image:none!important;color:#f3f6fb}body::before,body::after{background-image:none!important}';}
  var R=[['matchdays.js','matchday.js'],['البنزرتي أتليتيكو','بيترو أتلتيكو'],['أتليتيكو','أتلتيكو'],['الترجي الرياضي المنافس','المنافس'],['الجولة 13: النجم الساحلي','الجولة 16: النجم الساحلي']];
  function keep(t){return /بطاقة البنزرتي|أرقام الترجي|الأساسيات|الأرقام المحدثة/.test(t);}
  function clean(){
    dark();
    document.querySelectorAll('script[src*="matchdays.js"]').forEach(function(e){e.remove();});
    var w=document.createTreeWalker(document.body||document.documentElement,NodeFilter.SHOW_TEXT),n;
    while(n=w.nextNode()){var v=n.nodeValue;R.forEach(function(r){v=v.split(r[0]).join(r[1]);});if(/البنزرتي/.test(v))v=v.split('الجولة 16').join('الجولة 13');if(v!==n.nodeValue)n.nodeValue=v;}
    var els=[].slice.call(document.querySelectorAll('article,section,details,li,div,p,button,a,h3,span'));
    els.sort(function(a,b){return (a.textContent||'').length-(b.textContent||'').length;});
    els.forEach(function(e){
      if(!e.isConnected)return;
      var t=(e.textContent||'').replace(/\s+/g,' ').trim();
      if(e.tagName==='ARTICLE'&&!e.querySelector('h1,h2,h3')){e.remove();return;}
      var bad=(/صوت المدرجات/.test(t)&&/الجمعة/.test(t)&&/19:00/.test(t))||/اليوم الجمعة/.test(t)||(/ريل اليوم/.test(t)&&/الجمعة/.test(t));
      if(bad&&t.length<300&&!keep(t))e.remove();
    });
  }
  var busy=false;function run(){if(busy)return;busy=true;try{clean();}catch(e){}busy=false;}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  var i=0,iv=setInterval(function(){run();if(++i>40)clearInterval(iv);},1000);
  try{new MutationObserver(function(){setTimeout(run,60);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});}catch(e){}
})();
