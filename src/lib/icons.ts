/**
 * Ikon SVG inline, digambar sendiri dengan viewBox 24x24.
 *
 * Mockup awal memakai Material Symbols dari Google Fonts (font ikon
 * sekitar 300 KB dan memblokir render). Semua ikon di sini ditulis
 * langsung sebagai SVG, jadi tidak ada permintaan ke pihak ketiga
 * dan tidak ada font yang perlu dimuat.
 *
 * Ikon garis memakai stroke, ikon brand/penuh memakai fill.
 */
export type IconName =
  | 'whatsapp'
  | 'chat'
  | 'mail'
  | 'phone'
  | 'user'
  | 'play'
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-down'
  | 'shield-check'
  | 'check-circle'
  | 'clock'
  | 'smartphone'
  | 'storefront'
  | 'medical'
  | 'users'
  | 'support'
  | 'layout'
  | 'warning'
  | 'wrench'
  | 'chart'
  | 'book'
  | 'lock'
  | 'info'
  | 'film'
  | 'sparkle'
  | 'cash'
  | 'package'
  | 'receipt';

/** Ikon yang memakai fill, bukan stroke. */
export const FILLED_ICONS: IconName[] = ['whatsapp', 'play', 'check-circle'];

/** Isi dalam <svg> untuk setiap ikon. */
export const icons: Record<IconName, string> = {
  whatsapp:
    '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.16 8.16 0 0 1-1.25-4.37c0-4.54 3.69-8.25 8.24-8.25Zm-2.52 3.67c-.17 0-.44.06-.66.31-.22.24-.86.84-.86 2.05 0 1.21.89 2.39 1.01 2.55.12.16 1.74 2.77 4.28 3.76.58.25 1.03.4 1.39.52.59.18 1.12.16 1.54.1.47-.07 1.45-.59 1.65-1.17.21-.57.21-1.06.15-1.16-.06-.1-.22-.16-.46-.28-.24-.12-1.45-.71-1.68-.8-.23-.08-.39-.12-.56.13-.16.24-.64.79-.78.95-.15.17-.29.19-.53.07-.24-.13-1.03-.38-1.96-1.22-.72-.65-1.21-1.44-1.35-1.69-.14-.24-.01-.37.11-.49.11-.11.24-.29.36-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.84-.2-.48-.4-.41-.55-.42h-.47Z"/>',
  chat:
    '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>',
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="m2.5 7 9.5 6.4L21.5 7"/>',
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
  user:
    '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  play: '<path d="M8 5.14v13.72L19 12 8 5.14Z"/>',
  'arrow-right': '<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>',
  'arrow-left': '<path d="M20 12H5"/><path d="m11 18-6-6 6-6"/>',
  'arrow-down': '<path d="M12 4v15"/><path d="m18 13-6 6-6-6"/>',
  'shield-check':
    '<path d="M12 22s8-3.6 8-9.5V5.2L12 2.4 4 5.2v7.3C4 18.4 12 22 12 22Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  'check-circle':
    '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.5 14.4-4.2-4.2 1.5-1.4 2.7 2.7 5.6-5.6 1.5 1.4-7.1 7.1Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
  smartphone:
    '<path d="M7 2.5h10a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z"/><path d="M10.8 18.4h2.4"/>',
  storefront:
    '<path d="M3.5 4.2h17l1.4 4.9a3 3 0 0 1-5.6 1.4 3 3 0 0 1-5.6 0 3 3 0 0 1-5.6-1.4l1.4-4.9Z"/><path d="M5.6 11.3V20h12.8v-8.7"/><path d="M9.8 20v-5.2h4.4V20"/>',
  medical:
    '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M12 8.2v7.6M8.2 12h7.6"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  support:
    '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 13.5h1.6a1 1 0 0 1 1 1v3.9a1 1 0 0 1-1 1H4.8a.8.8 0 0 1-.8-.8Z"/><path d="M20 13.5h-1.6a1 1 0 0 0-1 1v3.9a1 1 0 0 0 1 1h.8a.8.8 0 0 0 .8-.8Z"/><path d="M18 19.4v.6a2 2 0 0 1-2 2h-2"/>',
  layout: '<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 9.2h17"/><path d="M9.4 9.2V20"/>',
  warning:
    '<path d="M10.3 3.9 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9.2v4.4"/><path d="M12 17.1h.01"/>',
  wrench:
    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/>',
  chart: '<path d="M3.5 3.5v17h17"/><path d="m7.5 15 4-5 3 3 4.5-6.5"/>',
  book:
    '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7.6a4 4 0 0 1 8 0v2.9"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16.5v-5"/><path d="M12 7.8h.01"/>',
  film:
    '<rect x="3" y="5" width="11.5" height="14" rx="2"/><path d="m15.5 10.8 5.5-3.1v8.6l-5.5-3.1Z"/>',
  sparkle:
    '<path d="m12 2.6 2.3 6 6 2.3-6 2.3-2.3 6-2.3-6-6-2.3 6-2.3 2.3-6Z"/>',
  cash:
    '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19"/><path d="M6.2 14.6h4.1"/><circle cx="17.5" cy="14.6" r="1.3"/>',
  package:
    '<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 12v9.5"/>',
  receipt:
    '<path d="M5.5 2.5h13a1 1 0 0 1 1 1v18l-2.5-1.6-2.5 1.6-3-1.6-3 1.6L5 21.5l-2.5 1.6v-17.6a1 1 0 0 1 1-1Z"/><path d="M8.5 8h7"/><path d="M8.5 12h7"/><path d="M8.5 16h4"/>',
};
