// Guarda a Central no celular para abrir sem internet e recebe arquivos enviados por outros aplicativos.
const VERSAO='cc6d3ce7a6f7',CASA='central-'+VERSAO,ARQUIVOS=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-cheio-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CASA);
 await c.addAll(ARQUIVOS.map(x=>new Request(x,{cache:'reload'})));
 await self.skipWaiting();
})()));
// Só apaga versões antigas da própria Central. O endereço pode ter outras páginas do mesmo dono.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(/^central-[0-9a-f]{12}$/.test(k)&&k!==CASA)await caches.delete(k);
 await self.clients.claim();
})()));
async function receber(pedido){
 let raw='';
 try{const f=(await pedido.formData()).get('arquivo');if(f&&f.size<=2000000)raw=await f.text()}catch{}
 await (await caches.open('central-recebido')).put('arquivo',new Response(raw));
 return Response.redirect('./?recebido',303);
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(u.origin!==location.origin)return;
 if(r.method==='POST'&&u.pathname.endsWith('/receber'))return e.respondWith(receber(r));
 if(r.method!=='GET')return;
 e.respondWith((async()=>{const c=await caches.open(CASA);return await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})||fetch(r)})());
});
