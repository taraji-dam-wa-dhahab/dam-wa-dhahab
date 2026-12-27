const fs=require('fs'),vm=require('vm'),assert=require('assert');
const handlers={};let deleted=[];let online=true;
class Cache{constructor(){this.map=new Map();}async add(url){const r=await sandbox.fetch(url);if(!r.ok)throw new Error(url);this.map.set(String(url),r);}async put(req,res){this.map.set(String(req.url||req),res);}async match(req){const k=String(req.url||req);return this.map.get(k)||this.map.get('./index.html')&&k.includes('index.html')?this.map.get('./index.html'):undefined;}}
const stores=new Map();stores.set('previous-cache',new Cache());stores.get('previous-cache').map.set('./index.html',{ok:true,body:'previous'});
const sandbox={console,URL,Promise,setTimeout};
sandbox.self=sandbox;sandbox.location={origin:'https://example.test'};
sandbox.addEventListener=(n,f)=>handlers[n]=f;sandbox.skipWaiting=async()=>{};
sandbox.clients={claim:async()=>{},matchAll:async()=>[],openWindow:async()=>{}};
sandbox.registration={showNotification:async()=>{}};
sandbox.caches={open:async(n)=>{if(!stores.has(n))stores.set(n,new Cache());return stores.get(n);},keys:async()=>[...stores.keys()],delete:async(n)=>{deleted.push(n);return stores.delete(n);},match:async(req)=>{for(const c of stores.values()){const r=await c.match(req);if(r)return r;}return undefined;}};
sandbox.fetch=async(req)=>{if(!online)throw new Error('offline');const url=String(req.url||req);return {ok:true,url,body:'net:'+url,clone(){return this;}};};
vm.createContext(sandbox);vm.runInContext(fs.readFileSync('sw.js','utf8'),sandbox);
(async()=>{
  let p;handlers.install({waitUntil:(x)=>p=x});await p;
  const core=[...stores.values()].flatMap(c=>[...c.map.keys()]);
  for(const f of ['./index.html','./manifest.webmanifest','./dw-final-553.js','./matchday.json','./icons/icon-192.png'])assert(core.includes(f),'missing core '+f);
  handlers.activate({waitUntil:(x)=>p=x});await p;
  assert.deepStrictEqual(deleted,[],'activate must not delete previous caches');
  assert(stores.has('previous-cache'),'previous cache kept');
  online=false;let response;
  handlers.fetch({request:{method:'GET',url:'https://example.test/index.html',mode:'navigate'},respondWith:(x)=>response=x});
  const res=await response;assert(res,'offline response');
  console.log('OFFLINE TEST PASS core=',core.length,'previous kept, offline shell served');
})().catch(e=>{console.error(e);process.exit(1);});
