/* Service worker do Baseus: permite instalar como app e, na próxima etapa, receber avisos com o app fechado.
   Não guarda cópia das páginas: o app sempre abre a versão mais nova publicada. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
