/**
 * Tracking Meta Pixel + UTM.
 *
 * Semua tracking di-inline sebagai satu file JS kecil (tanpa pustaka).
 * Kalau `metaPixelId` kosong, funcs ini mengembalikan string kosong:
 * tidak ada script Meta yang dimuat, tidak ada permintaan jaringan,
 * dan tidak ada error di console.
 *
 * Cara kerja: setiap elemen Tombol WA diberi atribut
 * `data-wa` + `data-wa-source` (+ `data-wa-project` opsional).
 * Satu listener globalangkap semua klik itu, jadi tidak perlu
 * menuliskan pemanggilan tracking di tiap komponen.
 */
export function trackingScript(pixelId: string): string {
  if (!pixelId) return '';

  return `
(function () {
  var PIXEL_ID = ${JSON.stringify(pixelId)};

  /* ---------- 1. Simpan parameter kampanye (UTM / fbclid) ---------- */
  var UTM_KEYS = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid'];
  var STORAGE_KEY = 'avral_utm';
  var utm = {};

  function readQuery() {
    var out = {};
    try {
      var search = new URLSearchParams(window.location.search);
      UTM_KEYS.forEach(function (key) {
        var value = search.get(key);
        if (value) out[key] = value;
      });
    } catch (e) { /* browser sangat tua, abaikan */ }
    return out;
  }

  function readStored() {
    try {
      var raw = window.sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }

  function writeStored(value) {
    try { window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value)); } catch (e) {}
  }

  var fromQuery = readQuery();
  utm = readStored();
  Object.keys(fromQuery).forEach(function (key) { utm[key] = fromQuery[key]; });
  if (Object.keys(fromQuery).length) writeStored(fromQuery);

  /* ---------- 2. Muat pustaka fbevents.js ---------- */
  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  window.fbq('init', PIXEL_ID);
  window.fbq('track', 'PageView');

  /* ---------- 3. API pelacak ---------- */
  window.avralTrack = function (eventName, params) {
    if (typeof window.fbq !== 'function') return;
    var payload = {};
    var key;
    for (key in utm) if (Object.prototype.hasOwnProperty.call(utm, key)) payload[key] = utm[key];
    for (key in params || {}) {
      if (Object.prototype.hasOwnProperty.call(params, key)) payload[key] = params[key];
    }
    try { window.fbq('trackCustom', eventName, payload); } catch (e) {}
  };

  /* ---------- 4. Klik tombol WhatsApp ---------- */
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var el = target.closest('[data-wa]');
    if (!el) return;
    window.avralTrack('WhatsAppClick', {
      wa_source: el.getAttribute('data-wa-source') || 'unknown',
      wa_project: el.getAttribute('data-wa-project') || '',
    });
  }, true);

  /* ---------- 5. Video: mulai, selesai, gagal ---------- */
  function bindVideos(root) {
    var nodes = (root || document).querySelectorAll('[data-track-video]');
    Array.prototype.forEach.call(nodes, function (video) {
      if (video.getAttribute('data-track-bound')) return;
      video.setAttribute('data-track-bound', '1');
      var name = video.getAttribute('data-track-video');
      var startSent = false;

      video.addEventListener('play', function () {
        if (startSent) return;
        startSent = true;
        window.avralTrack('VideoStart', { content_name: name, content_type: 'video' });
      }, true);

      video.addEventListener('ended', function () {
        window.avralTrack('VideoComplete', { content_name: name, content_type: 'video' });
      }, true);

      video.addEventListener('error', function () {
        window.avralTrack('VideoError', { content_name: name });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { bindVideos(document); });
  } else {
    bindVideos(document);
  }
})();
`.trim();
}
