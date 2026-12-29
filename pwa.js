// Значок на экране телефона и работа без интернета
window.PWA = { ev: null };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.PWA.ev = e; });
addEventListener('appinstalled', () => { const e = document.getElementById('inst'); if (e) e.hidden = true; navigator.storage?.persist?.().catch(() => 0); });
if ('serviceWorker' in navigator && isSecureContext) addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(() => { if (navigator.standalone || matchMedia('(display-mode:standalone)').matches) navigator.storage?.persist?.().catch(() => 0); }).catch(() => 0));
