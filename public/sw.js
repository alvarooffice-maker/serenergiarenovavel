// Guarda o site no aparelho de quem já visitou: na volta, a página abre na hora a partir do aparelho
// e a versão nova é buscada por trás (vale na visita seguinte). Página guardada há mais de 1 dia é buscada
// primeiro no servidor. Só o próprio site; outros domínios (Google, WhatsApp, Maps) passam direto.
// Para desligar em todos os aparelhos: publicar um sw.js que só faz self.registration.unregister().
const CACHE = 'site-v2';
const NAO_GUARDAR = ['/instagram/', '/vaga', '/portal.html'];
const UM_DIA = 86400000;
const MAX_ITENS = 120;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

const guardavel = (res) => res && res.ok && res.type === 'basic' && !res.redirected;

async function buscarEGuardar(req, cache) {
  const res = await fetch(req);
  if (guardavel(res)) {
    await cache.put(req, res.clone());
    const chaves = await cache.keys();
    for (const k of chaves.slice(0, Math.max(0, chaves.length - MAX_ITENS))) await cache.delete(k);
  }
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname === '/sw.js') return;
  if (NAO_GUARDAR.some((p) => url.pathname.startsWith(p))) return;

  // arquivos com nome único por versão: do aparelho direto
  if (url.pathname.startsWith('/_astro/')) {
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(req)) || buscarEGuardar(req, c)));
    return;
  }
  const pagina = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  const imagem = req.destination === 'image' || /\.(png|jpe?g|webp|avif|svg|ico)$/i.test(url.pathname);
  if (!pagina && !imagem) return;

  e.respondWith(caches.open(CACHE).then(async (c) => {
    const guardada = await c.match(req, { ignoreSearch: pagina });
    const nova = buscarEGuardar(req, c);
    if (!guardada) return nova;
    const idade = Date.now() - new Date(guardada.headers.get('date') || 0).getTime();
    if (pagina && idade > UM_DIA) return nova.catch(() => guardada);
    e.waitUntil(nova.catch(() => undefined));
    return guardada;
  }));
});
