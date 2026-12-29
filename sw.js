// Guarda só a tela do Axis Manager, para abrir sem internet. Nenhum dado da loja nem resposta da IA fica guardado aqui.
const V='axis-1.3.1',L=['./','config.js','api.js','ajuda.js','aparencia.js','app/vidro.css','app/vidro.js','app/entrada.js','app/logo.js','app/icones.js','app/manifest.webmanifest','app/icone-192.png','app/icone-512.png','app/icone-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(L)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('axis-')&&k!=V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url),tela=e.request.mode=='navigate',raiz=new URL('./',registration.scope).pathname;if(e.request.method!='GET'||u.origin!=location.origin||!(tela&&u.pathname==raiz||u.pathname.startsWith(raiz+'app/')||/\/(config|api|ajuda|aparencia)\.js$/.test(u.pathname)))return;
 const chave=tela?new URL('./',registration.scope).href:e.request;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(chave,c)))}return r}).catch(()=>caches.match(chave)))});