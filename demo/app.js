/* Sis — working prototype. Vanilla JS + Supabase (database, live updates) + Leaflet (OpenStreetMap). */
'use strict';

/* ---------------- icons & helpers ---------------- */
const P = {
  home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
  moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  shieldok:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="8.5 12 11 14.5 15.5 9.5"/>',
  heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  car:'<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M5 12h14"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/>',
  nav:'<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  alert:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  threads:'<path d="M16 11.5c0-3-1.8-4.5-4.2-4.5S8 8.7 8 12s1.6 5 4 5 4-1.6 4-5.5V12c0 2 .8 3 2 3s2-1.4 2-3.5C20 6.8 16.6 3.5 12 3.5S3.5 7 3.5 12s3.6 8.5 8.5 8.5c2 0 3.6-.5 5-1.5"/>',
  tiktok:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.3 5 4.5"/>',
  facebook:'<path d="M15 3h-2a4 4 0 0 0-4 4v14"/><path d="M6 11h9"/>',
  linkedin:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-7M12 13.5a2.5 2.5 0 0 1 5 0V17"/>',
  spark:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/><path d="M19 3v4M17 5h4M5 17v4M3 19h4"/>',
  locate:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="8"/>',
  end:'<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/>'
};
const SOCIAL = [
  { k: 'instagram', n: 'Instagram', u: 'https://www.instagram.com/yoursis.app/' },
  { k: 'threads', n: 'Threads', u: 'https://www.threads.net/@yoursis.app' },
  { k: 'tiktok', n: 'TikTok', u: 'https://www.tiktok.com/@yoursis.app' },
  { k: 'facebook', n: 'Facebook', u: 'https://www.facebook.com/profile.php?id=61597210627214' },
  { k: 'linkedin', n: 'LinkedIn', u: 'https://www.linkedin.com/company/145590052/' },
];
const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const LOGO = (w = 34, h = 24) => `<svg viewBox="0 0 34 24" width="${w}" height="${h}" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent)"/><circle cx="22" cy="12" r="10" fill="var(--green)" opacity=".88"/></svg>`;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const COLORS = ['#C2557A', '#3E8E8A', '#7B5CC4', '#D0843A', '#4F76C9', '#B4536A', '#5B9A55', '#9A6A3E', '#6A3FD0'];
const colorFor = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
const avatar = (name, cls = '') => `<span class="av ${cls}" style="background:${colorFor(name)}">${esc((name || '?').trim()[0]?.toUpperCase() || '?')}</span>`;
const fmtTime = (d) => d ? new Date(d).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '--:--';
const mmss = (s) => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
function ago(ts) { if (!ts) return ''; const m = Math.round((Date.now() - new Date(ts)) / 60000); if (m < 1) return 'just now'; if (m < 60) return `${m} min ago`; const h = Math.round(m / 60); if (h < 24) return `${h} h ago`; const d = Math.floor(m / 1440); if (d === 1) return 'yesterday'; if (d < 7) return `${d} days ago`; return new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }
const ls = {
  get(k) { try { return localStorage.getItem('sis.' + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('sis.' + k, v); } catch (e) { /* storage blocked */ } }
};
const mapsLink = (lat, lng) => `https://www.google.com/maps?q=${lat},${lng}`;
function distM(a, b) { const R = 6371e3, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r; const x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }

/* ---------------- state ---------------- */
const CFG = window.SIS_CONFIG || {};
let sb = null;
const S = {
  user: null, name: '', phone: '', mode: 'day', auto: true, tab: 'home',
  groups: [], gid: null, group: null, members: [],
  places: [], placeFilter: 'All', q: '', events: [], threads: [], seg: '', admin: false, adminChecked: false,
  watchId: null, lastSent: null, alerted: new Set(), wake: null, addMode: false, review: null
};
const GOOD_TAGS = ['Staff responsive', 'Well-lit street', 'Taxi or transport nearby', 'Angel Shot available', 'Women-friendly crowd', 'Security at door'];
const BAD_TAGS = ['Poorly lit street', 'Staff ignored a complaint', 'Crowded exit', 'Pushy guests', 'Long walk to transport'];
const TALLINN = [59.437, 24.7453];

/* ---------------- sunset (NOAA approximation) for Tallinn ---------------- */
function sunTime(date, rise, lat = 59.437, lng = 24.7536) {
  const r = Math.PI / 180, start = new Date(date.getFullYear(), 0, 0), N = Math.floor((date - start) / 864e5), lh = lng / 15;
  const t = N + (((rise ? 6 : 18) - lh) / 24), M = 0.9856 * t - 3.289;
  const L = (M + 1.916 * Math.sin(M * r) + 0.02 * Math.sin(2 * M * r) + 282.634 + 360) % 360;
  let RA = (Math.atan(0.91764 * Math.tan(L * r)) / r + 360) % 360;
  RA = (RA + (Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90)) / 15;
  const sd = 0.39782 * Math.sin(L * r), cd = Math.cos(Math.asin(sd));
  const ch = (Math.cos(90.833 * r) - sd * Math.sin(lat * r)) / (cd * Math.cos(lat * r));
  if (ch > 1 || ch < -1) return null;
  let H = Math.acos(ch) / r; H = (rise ? 360 - H : H) / 15;
  const UT = ((H + RA - 0.06571 * t - 6.622 - lh) % 24 + 24) % 24;
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) + UT * 36e5);
}
function autoMode() { const n = new Date(), ss = sunTime(n, false), sr = sunTime(n, true); if (!ss || !sr) return 'day'; return (n > ss || n < sr) ? 'night' : 'day'; }

/* ---------------- UI primitives ---------------- */
let toastT;
function toast(msg, icon = 'check') { const t = $('#toast'); t.innerHTML = ic(icon) + `<span>${esc(msg)}</span>`; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3000); }
function openSheet(html) { if (window.sisStopNearbyDemo) window.sisStopNearbyDemo(); $('#sheet').innerHTML = '<div class="grab"></div>' + html; $('#sheet').classList.toggle('full', html.includes('class="chat"')); $('#sheet').classList.add('on'); $('#scrim').classList.add('on'); $('#sheet').scrollTop = 0; S.sheetBack = null; backGuard.open(); }
function closeSheet() { clearInterval(S.chatT); S.jump = null; const wasChat = !!S.chat; S.chat = null; S.chatShown = null; if (wasChat) setTimeout(() => { try { render(); } catch (e) { /* ignore */ } }, 0); if (window.sisStopNearbyDemo) window.sisStopNearbyDemo(); $('#sheet').classList.remove('on'); $('#scrim').classList.remove('on'); S.addMode = false; if (S.rideMap) { try { S.rideMap.remove(); } catch (e) { /* ignore */ } S.rideMap = null; } S.sheetBack = null; backGuard.settle(); }
/* close button and scrim: a sheet opened from another one (the review editor from a place) goes back to it */
function sheetBackOrClose() { const f = S.sheetBack; S.sheetBack = null; if (typeof f === 'function') f(); else closeSheet(); }
/* the phone's Back (Android button or gesture, iPhone edge swipe in Safari) closes the open photo or sheet.
   Without this, Back left the app and testers landed on the start page (feedback 14 Dec). */
const backGuard = {
  skip: 0,
  on: () => !!(document.querySelector('.imgview') || ($('#sheet') && $('#sheet').classList.contains('on'))),
  open() { if (history.state && history.state.sisOverlay) return; try { history.pushState({ ...(history.state || {}), sisOverlay: 1 }, ''); } catch (e) { /* history not available */ } },
  settle() { setTimeout(() => { if (this.on() || !(history.state && history.state.sisOverlay)) return; this.skip++; history.back(); }, 0); }
};
window.addEventListener('popstate', () => {
  if (backGuard.skip) { backGuard.skip--; return; }
  const v = document.querySelectorAll('.imgview');
  if (v.length) { v.forEach((x) => x.remove()); if (backGuard.on()) backGuard.open(); return; }
  if ($('#sheet') && $('#sheet').classList.contains('on')) sheetBackOrClose();
});
const sheetHead = (title) => `<div class="row between"><h2>${title}</h2><button class="btn ghost sm" data-act="close" aria-label="Close">${ic('x')}</button></div>`;
function fail(e) {
  console.error(e);
  if (e && e.code === 'P0001' && /rate_limited/.test(e.message || '')) { toast(e.hint === 'minute' ? 'Slow down a little, sis. Try again in a minute.' : e.hint === 'hour' ? "You've posted a lot this hour. Please try again later." : "You've reached today's limit. Please try again tomorrow.", 'clock'); return; }
  if (e && e.code === 'P0001' && /^blocked$/.test(e.message || '')) { toast("You can't message each other: one of you blocked the other.", 'lock'); return; }
  if (e && e.code === '23503' && /profiles_id_fkey/.test(e.message || '')) { toast('Your sign-in is out of date. Signing you out.', 'alert'); sb.auth.signOut().finally(() => setTimeout(() => location.reload(), 1200)); return; }
  toast('Something went wrong. Please try again, or write to us at yoursis.app@gmail.com', 'alert');
}

/* ---------------- demo data: opens without sign-up (add ?live=1 for the real database) ---------------- */
// config.js mode: 'demo' (the public demo, never signs in) or 'live' (the tester app with Google sign-in).
const SIS_MODE = (window.SIS_CONFIG || {}).mode;
const LIVE = SIS_MODE === 'live' || (SIS_MODE !== 'demo' && /[?&](live|join)=/.test(location.search));
// Embedded in the landing page phone (/demo/?embed=1): the demo never asks for the real location,
// it always sits at the demo spot in Tallinn. Only in demo mode, never in the live app.
const EMBED = SIS_MODE === 'demo' && /[?&]embed=1/.test(location.search);
if (EMBED) {
  const fakePos = () => ({ coords: { latitude: 59.4372, longitude: 24.7454, accuracy: 20, speed: null, heading: null, altitude: null, altitudeAccuracy: null }, timestamp: Date.now() });
  const watchers = {}; let watchSeq = 0;
  try {
    Object.defineProperty(navigator, 'geolocation', { configurable: true, value: {
      getCurrentPosition: (ok) => { setTimeout(() => ok(fakePos()), 120); },
      watchPosition: (ok) => { const id = ++watchSeq; setTimeout(() => ok(fakePos()), 120); watchers[id] = setInterval(() => ok(fakePos()), 5000); return id; },
      clearWatch: (id) => { clearInterval(watchers[id]); delete watchers[id]; }
    } });
  } catch (e) { /* keep the browser's own geolocation */ }
}
function demoDb() {
  const now = Date.now(), iso = (min) => new Date(now + min * 60000).toISOString();
  // keep the made-up walks running: a deadline close to passing moves 30 min on
  setInterval(() => { (T.group_members || []).forEach((m) => { if (m.user_id !== 'me' && m.status === 'on_way' && m.walk_deadline && new Date(m.walk_deadline).getTime() - Date.now() < 5 * 60000) m.walk_deadline = new Date(Date.now() + 30 * 60000).toISOString(); }); }, 60000);
  const at = (north, east) => ({ lat: 59.4372 + north / 111320, lng: 24.7454 + east / 56640 });
  const member = (gid, uid, name, extra) => ({ group_id: gid, user_id: uid, name, phone: null, status: 'out', place: null, walk_to: null, walk_deadline: null, sos: false, sos_at: null, lat: null, lng: null, accuracy: null, located_at: null, sharing: false, updated_at: iso(-5), ...extra });
  const review = (place_id, author, feel, good, bad, body, min) => ({ id: 'r' + Math.random().toString(36).slice(2, 9), place_id, user_id: 'u-' + author.toLowerCase(), author, feel, good, bad, body, created_at: iso(-min) });
  const place = (id, name, kind, area, north, east) => ({ id, name, kind, area, ...at(north, east), created_at: iso(-60 * 24 * 7) });
  const T = {
    profiles: [{ id: 'me', name: ls.get('name') || 'Iana', phone: null }],
    groups: [
      { id: 'g1', code: 'DEMO01', name: 'My sisters', ends_at: null, created_by: 'me' },
      { id: 'g2', code: 'NIGHT7', name: 'Friday night out', ends_at: iso(300), created_by: 'u-eva' }
    ],
    group_members: [
      member('g1', 'me', ls.get('name') || 'Iana', {}),
      member('g1', 'u-reem', 'Nika', { status: 'on_way', walk_to: 'Home', walk_deadline: iso(38), sharing: true, ...at(120, -90), accuracy: 12, located_at: iso(-1) }),
      member('g1', 'u-swathi', 'Swathi', { place: 'Old Town', sharing: true, ...at(-180, 160), accuracy: 15, located_at: iso(-3) }),
      member('g2', 'me', ls.get('name') || 'Iana', {}),
      member('g2', 'u-swathi', 'Swathi', { place: 'Kuu Bar', sharing: true, ...at(-30, 40), accuracy: 15, located_at: iso(-2) })
    ],
    places: [
      place('p1', 'Café Lumi', 'Café', 'Kalamaja', 650, -1150),
      place('p2', 'Kuu Bar', 'Bar', 'Old Town', -20, 30),
      place('p3', 'Northlight Club', 'Club', 'Rotermann', 300, 600),
      place('p4', 'Velvet Lounge', 'Bar', 'Kesklinn', -350, 380),
      place('p5', 'Moonrise Bistro', 'Restaurant', 'Kadriorg', 150, 2500),
      place('p6', 'Harbour promenade', 'Street', 'Kesklinn', 1050, 500),
      place('p7', 'Hotel Tähe', 'Hotel', 'Kesklinn', -580, 250),
      place('p8', 'Telliskivi tram stop', 'Transport', 'Kalamaja', 300, -1500)
    ],
    reviews: [
      review('p1', 'Mari', 'safe', ['Staff responsive', 'Women-friendly crowd'], [], 'Cosy and calm, staff walked me to the door when it got late.', 300),
      review('p1', 'Kadri', 'safe', ['Well-lit street', 'Women-friendly crowd'], [], 'My go-to place to work alone in the evening.', 2000),
      review('p1', 'Sofia', 'safe', ['Staff responsive'], [], '', 5000),
      review('p2', 'Eva', 'safe', ['Angel Shot available', 'Security at door'], [], 'Ask for the Angel Shot at the bar, they know what it means.', 90),
      review('p2', 'Liis', 'safe', ['Security at door', 'Taxi or transport nearby'], [], '', 1500),
      review('p2', 'Katrin', 'mixed', ['Staff responsive'], ['Crowded exit'], 'Great staff, but the exit gets packed after midnight.', 4000),
      review('p3', 'Anna', 'mixed', ['Security at door'], ['Pushy guests'], 'Fun music. Go with friends and stay together.', 600),
      review('p3', 'Maria', 'unsafe', [], ['Pushy guests', 'Long walk to transport'], 'Someone kept following me around the dance floor.', 3000),
      review('p3', 'Kristi', 'mixed', ['Security at door'], ['Long walk to transport'], '', 6000),
      review('p4', 'Liis', 'safe', ['Taxi or transport nearby', 'Staff responsive'], [], 'Taxis wait right outside.', 800),
      review('p4', 'Sofia', 'safe', ['Women-friendly crowd'], [], '', 2500),
      review('p5', 'Mari', 'safe', ['Well-lit street', 'Staff responsive'], [], 'Lovely for a first date, very visible spot.', 1200),
      review('p5', 'Kadri', 'safe', ['Women-friendly crowd'], [], '', 4500),
      review('p5', 'Eva', 'safe', ['Taxi or transport nearby'], [], '', 7000),
      review('p6', 'Anna', 'mixed', ['Women-friendly crowd'], ['Poorly lit street'], 'Beautiful in daylight, dark stretch after 22:00.', 1000),
      review('p6', 'Katrin', 'mixed', [], ['Poorly lit street'], '', 3500),
      review('p7', 'Maria', 'safe', ['Security at door', 'Staff responsive'], [], 'Night reception is very helpful.', 2200),
      review('p8', 'Kristi', 'mixed', ['Taxi or transport nearby'], ['Poorly lit street'], 'Wait inside the café across the street.', 400)
    ],
    events: [
      { id: 'e1', created_by: 'u-kati', organizer: 'Kati', title: 'Sunday walk in Kadriorg', kind: 'walk', starts_at: iso(2 * 1440), place: 'Kadriorg Park, main entrance', capacity: 10, description: 'Easy 5 km, all paces welcome. Coffee afterwards.', created_at: iso(-300) },
      { id: 'e2', created_by: 'u-liis', organizer: 'Liis', title: 'Book club: first meeting', kind: 'meetup', starts_at: iso(4 * 1440), place: 'Café Lumi, Kalamaja', capacity: 8, description: 'One book a month, tea or wine.', created_at: iso(-200) },
      { id: 'e3', created_by: 'u-kati', organizer: 'Kati', title: 'Weekend in Riga', kind: 'trip', starts_at: iso(9 * 1440), place: 'Riga, bus from Tallinn', capacity: null, description: 'Christmas market and a spa day. Looking for company.', created_at: iso(-100) }
    ],
    event_members: [],
    threads: [
      { id: 'th1', created_by: 'u-kati', author: 'Kati', title: 'Safe ways to get home after a late event?', body: 'What do you do when the last tram is gone? Taxi apps, walking with a friend, something else?', created_at: iso(-1500), last_reply_at: iso(-200) },
      { id: 'th2', created_by: 'u-liis', author: 'Liis', title: 'New in Tallinn: where do you meet people?', body: null, created_at: iso(-3000), last_reply_at: iso(-2600) }
    ],
    thread_replies: [
      { id: 'tr1', thread_id: 'th1', created_by: 'u-maria', author: 'Maria', body: 'I share my ride with my circle and text when I am home.', created_at: iso(-900) },
      { id: 'tr2', thread_id: 'th1', created_by: 'u-sofia', author: 'Sofia', body: 'Walk me home with a friend on the phone works for me.', created_at: iso(-200) },
      { id: 'tr3', thread_id: 'th2', created_by: 'u-kati', author: 'Kati', body: 'The Sunday walk in Kadriorg is a good start.', created_at: iso(-2600) }
    ],
    hazards: [
      { id: 'hz1', kind: 'lighting', note: 'Street lamps out behind the park', ...at(250, -120), created_at: iso(-60 * 24 * 3), expires_at: iso(60 * 24 * 27) },
      { id: 'hz2', kind: 'group', note: 'Loud group outside the bar', ...at(-60, 140), created_at: iso(-40), expires_at: iso(140) },
      { id: 'hz3', kind: 'empty', note: 'Very quiet after 22:00', ...at(320, 260), created_at: iso(-60 * 24 * 10), expires_at: iso(60 * 24 * 20) },
      { id: 'hz4', kind: 'following', note: null, ...at(-300, -200), created_at: iso(-25), expires_at: iso(155) }
    ],
    hazard_votes: []
  };
  ['p1', 'p2', 'p5', 'p7'].forEach((id) => { T.places.find((x) => x.id === id).badge = true; });
  [['e1', ['Kati', 'Maria', 'Sofia']], ['e2', ['Liis']], ['e3', ['Kati']]].forEach(([eid, names]) => names.forEach((n) => T.event_members.push({ event_id: eid, user_id: 'u-' + n.toLowerCase() + eid, name: n })));

  /* richer demo data: a lived-in account */
  const myName = ls.get('name') || 'Iana';
  T.group_members.push(
    member('g1', 'u-mia', 'Mia', { place: 'Café Lumi', sharing: true, ...at(90, 170), accuracy: 14, located_at: iso(-2) }),
    member('g1', 'u-sofia', 'Sofia', { place: 'Gym' }),
    member('g2', 'u-mia', 'Mia', { place: 'Kuu Bar', sharing: true, ...at(-10, 60), accuracy: 12, located_at: iso(-4) })
  );
  T.places.push(place('p9', 'Balti jaam station', 'Transport', 'Kalamaja', 290, -500), place('p10', 'Noblessner promenade', 'Street', 'Kalamaja', 520, -1250), place('p11', 'Café Kohv & Raamat', 'Café', 'Rotermann', 380, 720));
  T.reviews.push(
    review('p9', 'Mari', 'safe', ['Well-lit street', 'Taxi or transport nearby'], [], 'Busy and bright until late, felt calm even at 21:00.', 500),
    review('p9', 'Anna', 'mixed', ['Taxi or transport nearby'], ['Crowded exit'], 'Watch your bag in rush hour.', 2600),
    review('p10', 'Kadri', 'safe', ['Well-lit street', 'Women-friendly crowd'], [], 'Lovely evening walk by the sea, lots of people around.', 1700),
    review('p11', 'Liis', 'safe', ['Staff responsive', 'Women-friendly crowd'], [], 'Calm corner for a book, staff were really kind.', 900),
    review('p11', 'Sofia', 'safe', ['Well-lit street'], [], '', 3300)
  );
  ['p9', 'p10'].forEach((id) => { T.places.find((x) => x.id === id).badge = true; });
  T.events.push(
    { id: 'e4', created_by: 'u-mia', organizer: 'Mia', title: 'Evening walk, Kalamaja', kind: 'walk', starts_at: iso(26 * 60), place: 'Balti jaam, main entrance', capacity: 8, description: 'Tea at the market, then a slow walk through Kalamaja. We walk home together after.', created_at: iso(-400) },
    { id: 'e5', created_by: 'u-nika', organizer: 'Nika', title: 'Yoga in the park', kind: 'meetup', starts_at: iso(3 * 1440 + 600), place: 'Kadriorg, rose garden', capacity: 12, description: 'Beginners welcome, bring a mat.', created_at: iso(-700) },
    { id: 'e6', created_by: 'u-anna', organizer: 'Anna', title: 'Board games night', kind: 'meetup', starts_at: iso(6 * 1440 + 300), place: 'Café Lumi, Kalamaja', capacity: 10, description: 'Snacks, games and good company.', created_at: iso(-90) }
  );
  [['e1', ['Anna', 'Nika']], ['e4', ['Mia', 'Sofia', 'Anna', 'Kati']], ['e5', ['Nika', 'Mari']], ['e6', ['Anna', 'Liis', 'Kadri']]].forEach(([eid, names]) => names.forEach((n) => T.event_members.push({ event_id: eid, user_id: 'u-' + n.toLowerCase() + eid, name: n })));
  ['e1', 'e4'].forEach((eid) => T.event_members.push({ event_id: eid, user_id: 'me', name: myName }));
  const em = (id, eid, by, author, body, min, reply) => ({ id, event_id: eid, created_by: by, author, body, reply_to: reply || null, created_at: iso(-min) });
  T.event_messages = [
    em('em1', 'e4', 'u-mia', 'Mia', 'We meet at the main entrance at 19:00. Who is bringing tea?', 300),
    em('em2', 'e4', 'u-sofia', 'Sofia', 'I will! Thermos for everyone.', 280),
    em('em3', 'e4', 'me', myName, 'Perfect, I will bring cookies.', 250, 'em1'),
    em('em4', 'e4', 'u-anna', 'Anna', 'Walking home together after? I live near Telliskivi.', 120),
    em('em5', 'e4', 'u-mia', 'Mia', 'Yes! We will share our walks in sis. so everyone gets home safe.', 90, 'em4'),
    em('em6', 'e4', 'u-kati', 'Kati', 'Count me in, see you there.', 30),
    em('em7', 'e1', 'u-kati', 'Kati', 'Easy pace, we stop for coffee at the Kadriorg café.', 600),
    em('em8', 'e1', 'u-nika', 'Nika', 'Can I bring my dog?', 400),
    em('em9', 'e1', 'u-kati', 'Kati', 'Of course, dogs are very welcome.', 380, 'em8'),
    em('em10', 'e1', 'u-anna', 'Anna', 'Weather looks good for Sunday!', 60)
  ];
  T.threads.push(
    { id: 'th3', created_by: 'u-mari', author: 'Mari', title: 'Favourite cafés that stay open late?', body: 'Looking for calm places to sit with a book after 21:00.', created_at: iso(-500), last_reply_at: iso(-60) },
    { id: 'th4', created_by: 'u-nika', author: 'Nika', title: 'Self-defence classes in Tallinn', body: null, created_at: iso(-4000), last_reply_at: iso(-1000) }
  );
  T.thread_replies.push(
    { id: 'tr4', thread_id: 'th3', created_by: 'u-kadri', author: 'Kadri', body: 'Café Lumi is open until 23:00 and the staff are lovely.', created_at: iso(-300) },
    { id: 'tr5', thread_id: 'th3', created_by: 'u-liis', author: 'Liis', body: 'Seconded! The window seats are the best.', created_at: iso(-60) },
    { id: 'tr6', thread_id: 'th4', created_by: 'u-sofia', author: 'Sofia', body: 'I went to a beginners class near Telliskivi, it was great.', created_at: iso(-1000) }
  );
  T.thread_pins = [{ thread_id: 'th3', user_id: 'me' }];
  T.hazards.push(
    { id: 'hz5', kind: 'lighting', note: 'Dark underpass near the station', ...at(150, -380), created_at: iso(-60 * 24 * 2), expires_at: iso(60 * 24 * 28) },
    { id: 'hz6', kind: 'group', note: null, ...at(210, 310), created_at: iso(-70), expires_at: iso(110) }
  );
  T.dm_threads = [{ id: 'd1', other: 'u-kati', other_name: 'Kati' }, { id: 'd2', other: 'u-nika', other_name: 'Nika' }];
  const dmm = (id, dm, by, body, min) => ({ id, dm_id: dm, created_by: by, body, reply_to: null, created_at: iso(-min) });
  T.dm_messages = [
    dmm('dm1', 'd1', 'u-kati', 'Hi! Are you joining the Kadriorg walk on Sunday?', 180),
    dmm('dm2', 'd1', 'me', 'Yes, see you at the entrance!', 170),
    dmm('dm3', 'd1', 'u-kati', 'Wonderful, I will save you a coffee.', 160),
    dmm('dm4', 'd2', 'u-nika', 'Home safe, thank you for walking with me.', 1500),
    dmm('dm5', 'd2', 'me', 'Sleep well!', 1490)
  ];
  let seq = 0;
  const newId = () => 'x' + (++seq) + Math.random().toString(36).slice(2, 6);
  const code = () => Math.random().toString(16).slice(2, 8).toUpperCase();
  function expand(table, row, sel) {
    const r = { ...row };
    if (table === 'group_members' && /groups\(/.test(sel)) r.groups = T.groups.find((g) => g.id === row.group_id) || null;
    if (table === 'places' && /reviews/.test(sel)) r.reviews = T.reviews.filter((x) => x.place_id === row.id).map((x) => ({ ...x }));
    if (table === 'threads' && /thread_replies/.test(sel)) r.thread_replies = T.thread_replies.filter((x) => x.thread_id === row.id).map((x) => ({ id: x.id }));
    if (table === 'events' && /event_members/.test(sel)) r.event_members = T.event_members.filter((x) => x.event_id === row.id).map((x) => ({ user_id: x.user_id, name: x.name }));
    return r;
  }
  function run(st) {
    const match = (row) => st.filters.every(([k, v]) => row[k] === v);
    const rows = T[st.table] || (T[st.table] = []);
    let out;
    if (st.op === 'insert') {
      out = [].concat(st.payload).map((p) => ({ id: newId(), created_at: new Date().toISOString(), user_id: 'me', ...p }));
      rows.push(...out);
      if (st.table === 'hazards') out.forEach((r) => { r.expires_at = new Date(Date.now() + (['lighting', 'empty'].includes(r.kind) ? 30 * 864e5 : 3 * 36e5)).toISOString(); });
      if (st.table === 'thread_replies') out.forEach((r) => { const th = T.threads.find((x) => x.id === r.thread_id); if (th) th.last_reply_at = r.created_at; });
    } else if (st.op === 'update') {
      out = rows.filter(match); out.forEach((r) => Object.assign(r, st.payload));
    } else if (st.op === 'upsert') {
      out = [].concat(st.payload).map((p) => {
        const found = rows.find((r) => st.conflict.every((k) => r[k] === p[k]));
        if (found) return Object.assign(found, p);
        const row = { id: newId(), created_at: new Date().toISOString(), ...p }; rows.push(row); return row;
      });
    } else if (st.op === 'delete') {
      out = rows.filter(match); T[st.table] = rows.filter((r) => !match(r));
    } else {
      if (st.table === 'group_members') {
        const reem = rows.find((r) => r.user_id === 'u-reem' && r.status === 'on_way');
        if (reem) { reem.lat -= 0.00004; reem.lng += 0.00006; reem.located_at = new Date().toISOString(); }
      }
      out = rows.filter(match);
    }
    if (st.table === 'hazard_votes' && st.op === 'upsert') out.forEach((v) => { if (T.hazard_votes.filter((x) => x.hazard_id === v.hazard_id && x.still === false).length >= 2) T.hazards = T.hazards.filter((h) => h.id !== v.hazard_id); });
    if (st.order) { const [k, asc] = st.order; out = [...out].sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * (asc ? 1 : -1)); }
    if (st.limit) out = out.slice(0, st.limit);
    out = out.map((r) => expand(st.table, r, st.sel || ''));
    return { data: st.single || st.maybe ? (out[0] || null) : out, error: null };
  }
  function from(table) {
    const st = { table, op: 'select', filters: [], sel: '*' };
    const b = {
      select(sel) { st.sel = sel || '*'; return b; },
      insert(p) { st.op = 'insert'; st.payload = p; return b; },
      update(p) { st.op = 'update'; st.payload = p; return b; },
      upsert(p, o) { st.op = 'upsert'; st.payload = p; st.conflict = ((o && o.onConflict) || 'id').split(','); return b; },
      delete() { st.op = 'delete'; return b; },
      eq(k, v) { st.filters.push([k, v]); return b; },
      order(k, o) { st.order = [k, !o || o.ascending !== false]; return b; },
      limit(n) { st.limit = n; return b; },
      single() { st.single = true; return b; },
      maybeSingle() { st.maybe = true; return b; },
      then(ok, bad) { return Promise.resolve().then(() => run(st)).then(ok, bad); }
    };
    return b;
  }
  const session = { user: { id: 'me' } };
  const offsets = { 'u-reem': [120, -90], 'u-swathi': [-180, 160], 'u-mia': [90, 170] };
  return {
    from,
    demoAnchor(o) {
      const cos = Math.max(0.001, Math.abs(Math.cos(o.lat * Math.PI / 180)));
      T.group_members.forEach((m) => {
        const off = offsets[m.user_id];
        if (!off || m.lat == null) return;
        m.lat = o.lat + off[0] / 111320; m.lng = o.lng + off[1] / (111320 * cos);
      });
    },
    async rpc(name, a) {
      if (name === 'create_group') {
        const g = { id: newId(), code: code(), name: a.p_name, ends_at: a.p_hours ? new Date(Date.now() + a.p_hours * 3600e3).toISOString() : null, created_by: 'me' };
        T.groups.push(g); T.group_members.push(member(g.id, 'me', a.p_member_name, {}));
        return { data: { ...g }, error: null };
      }
      if (name === 'create_circle_invite') {
        const c = Array.from({ length: 8 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('');
        (T.circle_invites = T.circle_invites || []).push({ code: c, group_id: a.p_group, used: false });
        return { data: [{ code: c, expires_at: new Date(Date.now() + 7 * 864e5).toISOString() }], error: null };
      }
      if (name === 'circle_invites_open') return { data: (T.circle_invites || []).filter((i) => i.group_id === a.p_group && !i.used).length, error: null };
      if (name === 'cancel_circle_invites') { const open = (T.circle_invites || []).filter((i) => i.group_id === a.p_group && !i.used); open.forEach((i) => { i.used = true; }); return { data: open.length, error: null }; }
      if (name === 'join_group') {
        const c = String(a.p_code).toUpperCase().replace(/[^A-Z0-9]/g, '');
        const inv = (T.circle_invites || []).find((i) => i.code === c && !i.used);
        const g = T.groups.find((x) => (inv ? x.id === inv.group_id : x.code === c));
        if (inv && g) inv.used = true;
        if (!g) return { data: null, error: { message: 'code not found' } };
        if (!T.group_members.some((m) => m.group_id === g.id && m.user_id === 'me')) T.group_members.push(member(g.id, 'me', a.p_member_name, {}));
        return { data: { ...g }, error: null };
      }
      if (name === 'join_event') {
        const ev = T.events.find((x) => x.id === a.p_event);
        if (!ev) return { data: null, error: { message: 'event not found' } };
        const there = T.event_members.some((m) => m.event_id === ev.id && m.user_id === 'me');
        if (!there && ev.capacity && T.event_members.filter((m) => m.event_id === ev.id).length >= ev.capacity) return { data: null, error: { message: 'event is full' } };
        if (!there) T.event_members.push({ event_id: ev.id, user_id: 'me', name: a.p_name });
        return { data: null, error: null };
      }
      if (name === 'my_dms') {
        const rows = T.dm_threads.map((t) => { const ms = T.dm_messages.filter((m) => m.dm_id === t.id).sort((x, y) => (x.created_at > y.created_at ? 1 : -1)); const l = ms[ms.length - 1]; return { id: t.id, other: t.other, other_name: t.other_name, last_body: l ? l.body : null, last_at: l ? l.created_at : new Date().toISOString() }; });
        rows.sort((x, y) => (x.last_at < y.last_at ? 1 : -1));
        return { data: rows, error: null };
      }
      if (name === 'search_people') {
        const q = String(a.p_q || '').trim().toLowerCase(), seen = {};
        [...T.event_members, ...T.group_members].forEach((m) => { if (m.user_id && m.user_id !== 'me' && m.name && !Object.values(seen).includes(m.name)) seen[m.user_id] = m.name; });
        return { data: q.length < 2 ? [] : Object.entries(seen).filter(([, n]) => n.toLowerCase().includes(q)).slice(0, 10).map(([id, n]) => ({ id, name: n })), error: null };
      }
      if (name === 'start_dm') {
        let t = T.dm_threads.find((x) => x.other === a.p_other);
        if (!t) { const nm = String(a.p_other).replace(/^u-/, '').replace(/e\d+$/, ''); t = { id: newId(), other: a.p_other, other_name: nm.charAt(0).toUpperCase() + nm.slice(1) }; T.dm_threads.push(t); }
        return { data: t.id, error: null };
      }
      return { data: null, error: { message: 'Unknown action' } };
    },
    auth: {
      async getSession() { return { data: { session } }; },
      async signInAnonymously() { return { data: { session }, error: null }; },
      async signOut() { return { error: null }; }
    },
    channel() { return { on() { return this; }, subscribe() { return this; } }; },
    removeChannel() {}
  };
}

/* ---------------- start ---------------- */
async function init() {
  $('#logo').innerHTML = LOGO();
  S.auto = ls.get('auto') !== '0';
  S.mode = S.auto ? autoMode() : (ls.get('mode') || 'day');
  applyMode();
  if (!LIVE) {
    if (document.readyState === 'loading') await new Promise((r) => document.addEventListener('DOMContentLoaded', r));
    sb = demoDb(); return afterAuth({ id: 'me' }).catch(fail);
  }
  if (!CFG.supabaseUrl || !CFG.supabaseAnonKey || !window.supabase) return renderSetup();
  sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } });
  const authErr = new URLSearchParams(location.hash.replace(/^#/, '') + '&' + location.search.slice(1)).get('error_description');
  if (authErr) history.replaceState(null, '', `${location.pathname}?live=1`);
  try {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { renderWelcome(); if (authErr) { const m = String(authErr); toast(/signups? not allowed|access_denied/i.test(m) ? 'This beta is invite-only right now. Write to us at yoursis.app@gmail.com to get access.' : 'Sign-in failed: ' + m.slice(0, 160), 'alert'); } return; }
    await afterAuth(session.user);
  } catch (e) { fail(e); renderWelcome(); }
}

function renderSetup() {
  $('#main').innerHTML = `<section class="screen"><h1>Almost there</h1>
  <p>Sis needs its database. Open <b>config.js</b> and paste your Supabase project URL and anon key, then upload the folder again.</p>
  <pre class="code">window.SIS_CONFIG = {
  supabaseUrl: "https://xxxx.supabase.co",
  supabaseAnonKey: "eyJ..."
};</pre><p class="small muted">The setup guide (SETUP.md) walks through it step by step.</p></section>`;
}

function renderWelcome(user) {
  $('#tabs').hidden = true;
  const head = `<div class="logo-big">${LOGO(120, 86)}</div>
    <div class="stack"><p class="eyebrow">Sis · beta</p><h1>Step out bravely, with people you trust</h1>
    <p class="muted">Check in on each other, pick places other women rate as safe, and find your circle.</p></div>`;
  const beta = `<div class="note info">${ic('shieldok')}<span>This is a test version. sis. is not an emergency service: if you are in danger, call 112.</span></div><p class="small muted">By continuing you confirm you are 18 or older and agree to our <a href="../terms/" target="_blank" rel="noopener">terms of use</a> and <a href="../privacy/" target="_blank" rel="noopener">privacy policy</a>.</p>`;
  if (!user) {
    $('#main').innerHTML = `<section class="screen" style="padding-top:12px">${head}
    <button class="btn block" data-act="google">Continue with Google</button>${beta}</section>`;
    return;
  }
  const meta = user.user_metadata || {};
  const guess = ls.get('name') || String(meta.full_name || meta.name || '').split(' ')[0];
  $('#main').innerHTML = `<section class="screen" style="padding-top:12px">${head}
    <div class="field"><label for="wName">Your first name</label><input id="wName" maxlength="40" autocomplete="given-name" placeholder="e.g. Jana" value="${esc(guess)}"></div>
    <div class="field"><label for="wPhone">Phone (optional, so your sisters can call you)</label><input id="wPhone" type="tel" maxlength="30" autocomplete="tel" placeholder="+372 ..."></div>
    <button class="btn block" data-act="welcome">Continue</button>${beta}
  </section>`;
}

function renderInvite(user) {
  $('#tabs').hidden = true;
  const fromUrl = new URLSearchParams(location.search).get('code'); if (fromUrl) S.invCode = fromUrl;
  $('#main').innerHTML = `<section class="screen" style="padding-top:12px"><div class="logo-big">${LOGO(120, 86)}</div>
    <div class="stack"><p class="eyebrow">Sis · private test</p><h1>Hi sis!</h1>
    <p class="muted">We're in a small private test right now. Enter your invite code to come in.</p></div>
    <div class="field"><label for="invCode">Invite code</label><input id="invCode" maxlength="40" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Your code" value="${esc(S.invCode || '')}"></div>
    <button class="btn block" data-act="invite-go">Continue</button>
    <p class="small muted">No code yet? Ask the sister who invited you, or write to us at <a href="mailto:yoursis.app@gmail.com?subject=sis.%20invite">yoursis.app@gmail.com</a>.</p>
    <button class="btn ghost block" data-act="invite-out">Sign out</button></section>`;
}
/* ---------------- moderation: warnings and paused accounts ---------------- */
async function myModeration() {
  if (!LIVE) return [];
  const r = await sb.rpc('my_moderation'); return r.error ? [] : (r.data || []);
}
const fmtDay = (ts) => new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
function renderPaused(p) {
  $('#tabs').hidden = true;
  $('#main').innerHTML = `<section class="screen" style="padding-top:12px"><div class="logo-big">${LOGO(120, 86)}</div>
    <div class="stack"><p class="eyebrow">sis. team</p><h1>Your account is paused</h1>
    <p class="muted">${p.until ? `Until ${esc(fmtDay(p.until))}.` : 'Until the team reviews it again.'} While it is paused you can't use sis., and your location is not shared.</p></div>
    <div class="note info">${ic('alert')}<span><b>Reason:</b> ${esc(p.reason)}</span></div>
    <p class="small muted">Think this is a mistake? Write to us and tell us why. We reply to every appeal within 14 days. See section 4 of our <a href="../terms/" target="_blank" rel="noopener">terms of use</a>.</p>
    <a class="btn block" href="mailto:yoursis.app@gmail.com?subject=${encodeURIComponent('Appeal: paused sis. account')}">Appeal by email</a>
    <button class="btn ghost block" data-act="invite-out">Sign out</button></section>`;
}
function warningSheet(w) {
  openSheet(`${sheetHead('A note from the sis. team')}
    <p class="muted">One of your posts or messages went against our community rules, so we're letting you know before anything else happens.</p>
    <div class="note info">${ic('alert')}<span><b>Reason:</b> ${esc(w.reason)}</span></div>
    <p class="small muted">If it happens again, we may pause your account. Questions, or think we got it wrong? Write to <a href="mailto:yoursis.app@gmail.com">yoursis.app@gmail.com</a>. Read the <a href="../terms/" target="_blank" rel="noopener">community rules</a>.</p>
    <button class="btn block" data-act="warn-ack:${esc(w.id)}">I understand</button>`);
}
async function doInvite() {
  const code = ($('#invCode').value || '').trim();
  if (!code) return toast('Enter your invite code', 'alert');
  const btn = document.querySelector('[data-act="invite-go"]'); btn.disabled = true;
  try {
    const { data, error } = await sb.rpc('redeem_invite', { p_code: code });
    if (error) { btn.disabled = false; if (error.code === 'P0001') return toast(/too_many/.test(error.message || '') ? 'Too many tries. Please wait an hour or ask for a new code.' : "That code didn't work. Check it and try again.", 'alert'); return fail(error); }
    if (data !== true) { btn.disabled = false; return toast("That code didn't work. Check it and try again.", 'alert'); }
    await afterAuth(S.user);
  } catch (e) { btn.disabled = false; fail(e); }
}

const inviteLink = (code) => `${location.origin}${location.pathname}?live=1&code=${encodeURIComponent(code)}`;
async function appInviteSheet() {
  openSheet(`${sheetHead('Invite a sister')}<p class="muted">Loading…</p>`);
  const { data, error } = await sb.rpc('my_invites');
  if (error) { closeSheet(); return fail(error); }
  const rows = data || [];
  // Each person's limit comes from the database (my_invite_limit); 3 if it isn't set up yet.
  const lim = await sb.rpc('my_invite_limit');
  const max = !lim.error && Number.isFinite(lim.data) ? lim.data : 3;
  const left = Math.max(0, max - rows.length);
  const list = rows.map((r) => `<div class="item"><span class="grow"><span class="t">${esc(r.code)}</span><br><span class="s">${r.used ? 'She joined' : 'Waiting for her'}</span></span>${r.used ? `<span class="pill safe">${ic('check')}Joined</span>` : `<button class="btn sm" data-act="invite-share:${esc(r.code)}">Share</button>`}</div>`).join('');
  openSheet(`${sheetHead('Invite a sister' + qh('app-invite'))}
    <p class="small muted">sis. is a private test. Each invite is for one woman you trust. You can still create ${left} invite${left === 1 ? '' : 's'}.</p>
    ${list ? `<div class="list">${list}</div>` : ''}
    ${left ? '<button class="btn block" data-act="invite-new">Create an invite</button>' : ''}`);
}
async function shareInvite(code) {
  const url = inviteLink(code);
  const text = "I'm inviting you to sis., a private safety app where women look out for each other. Open this link to come in:";
  if (navigator.share) { try { await navigator.share({ title: 'Join me on sis.', text, url }); return; } catch (err) { if (err && err.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); toast('Link copied', 'link'); } catch (e) { toast('Copy this link: ' + url, 'link'); }
}

async function doGoogle() {
  const join = new URLSearchParams(location.search).get('join');
  if (join) ls.set('pendingJoin', join);
  const inv = new URLSearchParams(location.search).get('code'); if (inv) ls.set('inviteCode', inv);
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}${location.pathname}?live=1` } });
  if (error) fail(error);
}

async function doWelcome() {
  const name = $('#wName').value.trim(), phone = $('#wPhone').value.trim() || null;
  if (!name) return toast('Add your first name', 'alert');
  const btn = document.querySelector('[data-act="welcome"]'); btn.disabled = true;
  try {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return renderWelcome();
    const { error } = await sb.from('profiles').upsert({ id: session.user.id, name, phone });
    if (error) throw error;
    ls.set('name', name);
    await afterAuth(session.user);
  } catch (e) { fail(e); btn.disabled = false; }
}

async function afterAuth(user) {
  S.user = user;
  /* the profile request runs at the same time as the access check */
  let profP = Promise.resolve(sb.from('profiles').select('name, phone').eq('id', user.id).maybeSingle()); profP.catch(() => {});
  if (LIVE) {
    /* private test: only invited people get in (allowed email or invite code) */
    let { data: ok, error: accErr } = await sb.rpc('has_access');
    if (!accErr && ok === false) {
      const saved = ls.get('inviteCode');
      if (saved) {
        ls.set('inviteCode', ''); S.invCode = saved;
        const r = await sb.rpc('redeem_invite', { p_code: saved });
        if (!r.error && r.data === true) { ok = true; profP = Promise.resolve(sb.from('profiles').select('name, phone').eq('id', user.id).maybeSingle()); }
        else if (r.error && r.error.code !== 'P0001') throw r.error;
      }
      if (ok === false) { const mod = await myModeration(); const p = mod.find((x) => x.kind === 'suspension'); return p ? renderPaused(p) : renderInvite(user); }
    }
    if (accErr && accErr.code !== 'PGRST202' && accErr.code !== '42883') throw accErr;
  }
  const { data: p, error } = await profP;
  if (error) throw error;
  if (!p) return renderWelcome(user);
  S.name = p.name; S.phone = p.phone || '';
  await Promise.all([loadGroups(), LIVE ? chatSync.pull() : null]);
  const join = new URLSearchParams(location.search).get('join') || ls.get('pendingJoin');
  ls.set('pendingJoin', '');
  if (LIVE) history.replaceState(null, '', `${location.pathname}?live=1`);
  $('#tabs').hidden = false;
  render();
  // A circle link only opens the join sheet: joining shares your location with strangers, so it always needs a tap
  if (join) joinSheet(join);
  setTimeout(maybeTour, 900);
  if (LIVE) myModeration().then((m) => { const w = m.find((x) => x.kind === 'warning'); if (w) setTimeout(() => warningSheet(w), 1200); });
  const me = myRow();
  if (me && me.sharing) startSharing(true);
  setInterval(tick, 1000);
  setInterval(() => { if (S.gid && !document.hidden) fetchMembers(); }, 60000); // realtime handles live updates; this is only a safety net
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S.gid) fetchMembers(); });
  if (LIVE) { refreshDms(); setInterval(() => { if (!document.hidden) refreshDms(); }, 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDms(); }); }
}

/* ---------------- groups & members ---------------- */
let chan = null;
async function loadGroups() {
  const { data, error } = await sb.from('group_members').select('group_id, groups(id, code, name, ends_at, created_by)').eq('user_id', S.user.id);
  if (error) return fail(error);
  S.groups = (data || []).map((r) => r.groups).filter(Boolean);
  const saved = ls.get('gid');
  await selectGroup(S.groups.find((g) => g.id === saved) ? saved : (S.groups[0]?.id || null));
}
async function selectGroup(id) {
  if (chan) { sb.removeChannel(chan); chan = null; }
  S.gid = id; S.group = S.groups.find((g) => g.id === id) || null; S.members = [];
  ls.set('gid', id || '');
  if (!id) return;
  await fetchMembers();
  chan = sb.channel('group-' + id)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'group_members', filter: 'group_id=eq.' + id }, () => fetchMembers())
    .subscribe();
}
async function fetchMembers() {
  if (!S.gid) return;
  const gid = S.gid;
  const { data, error } = await sb.from('group_members').select('*').eq('group_id', gid);
  if (error || gid !== S.gid) return;
  const prev = new Map((S.members || []).map((m) => [m.user_id, m.status]));
  S.members = data || [];
  // A sister just got home: say so while the app is open (push covers it when closed).
  if (prev.size) for (const m of others()) if (m.status === 'home' && prev.has(m.user_id) && prev.get(m.user_id) !== 'home') homeBanner(m.user_id, m.name);
  if (LIVE && S.user && !S.members.some((m) => m.user_id === S.user.id)) {
    S.groups = S.groups.filter((g) => g.id !== gid); stopSharing(true);
    toast('You are no longer in this circle', 'users');
    await selectGroup(S.groups[0]?.id || null); render(); return;
  }
  checkAlerts(); refreshLive();
}
const myRow = () => S.members.find((m) => m.user_id === S.user?.id);
const others = () => S.members.filter((m) => m.user_id !== S.user?.id);
const groupEnded = () => !!(S.group?.ends_at && Date.now() > new Date(S.group.ends_at).getTime());

async function createGroup(name, hours) {
  const { data, error } = await sb.rpc('create_group', { p_name: name, p_member_name: S.name, p_phone: S.phone || null, p_hours: hours });
  if (error) return fail(error);
  S.groups.push(data); await selectGroup(data.id); closeSheet(); render();
  toast('Circle created', 'users');
  inviteSheet();
}
async function joinGroup(code) {
  const { data, error } = await sb.rpc('join_group', { p_code: code, p_member_name: S.name, p_phone: S.phone || null });
  if (error) { toast(/too_many_attempts/.test(error.message) ? 'Too many tries. Please wait an hour and check the code with your friend.' : error.message.includes('code not found') ? 'That code does not exist. Check it with your friend.' : error.message, 'alert'); return; }
  if (!data || !data.id) { toast("That invite didn't work. Each invite works once and for 7 days, so ask your friend for a new one.", 'alert'); return; }
  if (!S.groups.find((g) => g.id === data.id)) S.groups.push(data);
  await selectGroup(data.id); closeSheet(); render(); toast(`You joined ${data.name}`, 'users'); maybeAskPhone();
}
async function leaveGroup(id) {
  if (id === S.gid) stopSharing(true);
  const { error } = await sb.from('group_members').delete().eq('group_id', id).eq('user_id', S.user.id);
  if (error) return fail(error);
  S.groups = S.groups.filter((g) => g.id !== id);
  if (id === S.gid) await selectGroup(S.groups[0]?.id || null);
  render(); toast('You left the circle');
}
async function updateMe(patch) {
  if (!S.gid || !S.user) return false;
  const gid = S.gid, uid = S.user.id;
  try {
    const { data, error } = await sb.from('group_members')
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq('group_id', gid).eq('user_id', uid)
      .select('user_id').maybeSingle();
    if (error) throw error;
    if (!data) throw new Error('Could not update your circle status. Rejoin and try again.');
    if (gid === S.gid) {
      const me = myRow();
      if (me) Object.assign(me, patch);
      refreshLive();
    }
    return true;
  } catch (error) {
    fail(error);
    return false;
  }
}
function needGroup() { if (S.gid && !groupEnded()) return false; groupSheet(); return true; }

/* ---------------- location ---------------- */
function startSharing(silent) {
  if (!S.gid) return;
  if (!('geolocation' in navigator)) { toast('Location is not available on this device', 'alert'); return; }
  if (S.watchId != null) return;
  S.watchId = navigator.geolocation.watchPosition(sendPos, (err) => {
    if (err.code === 1) { if (!S.locHelpAt || Date.now() - S.locHelpAt > 60000) { S.locHelpAt = Date.now(); locBlockedSheet(); } } else toast('Could not get your location', 'alert');
    if (err.code === 1) stopSharing(false);
  }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 30000 });
  keepAwake(true);
  if (!silent) toast('Finding your GPS position. Sharing begins when a location is available.', 'locate');
}
/* ---------------- auto "I'm home" when you reach your saved Home spot ---------------- */
const HOME_RADIUS_M = 75;
// Auto "I'm home" waits until you have stayed at Home this long (then a 30 s countdown).
// The manual "I'm home" button is still instant.
const HOME_DWELL_MS = 5 * 60000;
function checkArrivedHome(lat, lng, accuracy, speed) {
  const me = myRow();
  if (!me || me.status !== 'on_way' || !me.walk_deadline) { S.homeIn = null; return; }
  if (S.homeAsk || Date.now() < (S.homeSnooze || 0)) return;
  let home = null; try { home = JSON.parse(ls.get('home') || 'null'); } catch (e) { /* no home saved */ }
  let rd = null; try { rd = JSON.parse(ls.get('rideDest') || 'null'); } catch (e) { /* none */ }
  if (rd && Number.isFinite(rd.lat) && Number.isFinite(rd.lng) && Date.now() < rd.until && /^(Taxi |In a taxi)/.test(me.place || '')) home = rd;
  if (!home || !Number.isFinite(home.lat) || !Number.isFinite(home.lng)) { S.homeIn = null; return; }
  if (!(accuracy <= 50)) return;
  if (distM({ lat, lng }, home) > HOME_RADIUS_M || (Number.isFinite(speed) && speed > 1.5)) { S.homeIn = null; return; }
  const now = Date.now();
  if (!S.homeIn) S.homeIn = { t: now, n: 0 };
  S.homeIn.n++;
  if (S.homeIn.n >= 3 && now - S.homeIn.t >= HOME_DWELL_MS) showHomeAsk();
}
function showHomeAsk() {
  const ph = document.getElementById('phone'); if (!ph || S.homeAsk) return;
  const el = document.createElement('div'); el.id = 'homeAsk'; el.className = 'homeask';
  let left = 30;
  const paint = () => { el.innerHTML = `<b>${/^(Taxi |In a taxi)/.test((myRow() || {}).place || '') ? 'Looks like you arrived' : "Looks like you're home"}</b><p class="small muted">Sharing stops and your circle is told in <b>${left}</b> s.</p><div class="row"><button class="btn safe" style="flex:1" data-act="home-now">${/^(Taxi |In a taxi)/.test((myRow() || {}).place || '') ? 'I arrived' : "I'm home"}</button><button class="btn ghost" data-act="home-wait">Not yet</button></div>`; };
  paint(); ph.appendChild(el);
  try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* no vibration */ }
  S.homeAsk = setInterval(() => {
    const me = myRow();
    if (!me || me.status !== 'on_way') { closeHomeAsk(); return; }
    left--; if (left <= 0) { arriveHome(true); return; }
    paint();
  }, 1000);
}
function closeHomeAsk() { clearInterval(S.homeAsk); S.homeAsk = null; S.homeIn = null; const el = document.getElementById('homeAsk'); if (el) el.remove(); }
async function arriveHome(auto) {
  closeHomeAsk();
  if (needGroup()) return;
  if (!await updateMe({ status: 'home', walk_deadline: null, walk_to: null, ride_link: null, sos: false, place: null })) return;
  stopSharing(true); render();
  toast(auto ? "Looks like you're home. Your circle knows." : 'Home status saved to your circle', 'home');
}
async function sendPos(pos) {
  if (S.watchId == null) return;
  const { latitude: lat, longitude: lng, accuracy } = pos.coords, now = Date.now();
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
  checkArrivedHome(lat, lng, accuracy, pos.coords.speed);
  if (S.lastSent && now - S.lastSent.t < 15000 && distM(S.lastSent, { lat, lng }) < 25) return;
  const ok = await updateMe({ lat, lng, accuracy: Math.round(accuracy), located_at: new Date().toISOString(), sharing: true });
  if (S.watchId == null) { if (ok) updateMe({ sharing: false, lat: null, lng: null, accuracy: null, located_at: null }); return; }
  if (ok) S.lastSent = { t: now, lat, lng };
}
function stopSharing(clear) {
  if (S.watchId != null) navigator.geolocation.clearWatch(S.watchId);
  S.watchId = null; S.lastSent = null; keepAwake(false);
  const off = { sharing: false, lat: null, lng: null, accuracy: null, located_at: null };
  const row = myRow(); if (row) Object.assign(row, off);
  if (S.gid) updateMe(off);
}
function locateOnce() {
  return new Promise((res) => {
    if (!('geolocation' in navigator)) return res(null);
    navigator.geolocation.getCurrentPosition((p) => res({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: Math.round(p.coords.accuracy) }), () => res(null), { enableHighAccuracy: true, timeout: 20000, maximumAge: 30000 });
  });
}
async function keepAwake(on) {
  try {
    if (on && !S.wake && navigator.wakeLock) { S.wake = await navigator.wakeLock.request('screen'); S.wake.addEventListener('release', () => { S.wake = null; }); }
    if (!on && S.wake) { await S.wake.release(); S.wake = null; }
  } catch (e) { S.wake = null; }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.watchId != null) keepAwake(true); });

/* ---------------- alerts ---------------- */
/* in the demo the made-up sisters are never late: Nika's walk is due 38 min after the page loads,
   so a landing page left open longer showed a "Nika hasn't checked in" alarm (seen 14 Dec) */
const overdue = (m) => !!(m.walk_deadline && (LIVE || m.user_id === S.user?.id) && Date.now() > new Date(m.walk_deadline).getTime() + 60000);
function dismissedAlerts() { try { return new Set(JSON.parse(ls.get('dismissed') || '[]')); } catch (e) { return new Set(); } }
function dismissAlert(key) { const s = dismissedAlerts(); s.add(key); ls.set('dismissed', JSON.stringify([...s].slice(-50))); }
function alertsList() {
  const out = [], gone = dismissedAlerts();
  for (const m of others()) {
    let a = null;
    if (m.sos) a = { kind: 'sos', key: `sos:${m.user_id}:${m.sos_at}`, m };
    else if (overdue(m) && Date.now() < new Date(m.walk_deadline).getTime() + 6 * 3600000) a = { kind: 'late', key: `late:${m.user_id}:${m.walk_deadline}`, m };
    if (a && !gone.has(a.key)) out.push(a);
  }
  return out;
}
let audioCtx = null;
function beep() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach((t) => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(audioCtx.destination); g.gain.setValueAtTime(0.25, audioCtx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + t + 0.25); o.start(audioCtx.currentTime + t); o.stop(audioCtx.currentTime + t + 0.3); });
  } catch (e) { /* sound unavailable */ }
}
function checkAlerts() {
  for (const a of alertsList()) {
    if (S.alerted.has(a.key)) continue;
    S.alerted.add(a.key);
    const title = a.kind === 'sos' ? `${a.m.name} sent an SOS` : `${a.m.name} hasn't checked in`;
    const body = a.kind === 'sos' ? 'Open Sis to see where she is and call her.' : `She was due by ${fmtTime(a.m.walk_deadline)}${a.m.walk_to ? ' (' + a.m.walk_to + ')' : ''}.${/^(Taxi |In a taxi)/.test(a.m.place || '') ? ' ' + a.m.place + '.' : ''}`;
    toast(title, 'alert');
    // Native SOS sound is possible while Sis is open and detects this group's
    // event. This is NOT push while the app is terminated or the phone is offline.
    const nightSos = a.kind === 'sos' && S.mode === 'night';
    const freshSos = a.m.sos_at && Date.now() >= Date.parse(a.m.sos_at) &&
      Date.now() - Date.parse(a.m.sos_at) < 5 * 60000;
    const nativeSos = nightSos && freshSos &&
      window.SisNativeNotifications && typeof window.SisNativeNotifications.groupSos === 'function';
    if (nativeSos) {
      try { window.SisNativeNotifications.groupSos(a.m.name || 'A circle member'); }
      catch (e) { console.warn('Native SOS notification failed:', e); beep(); }
    } else if (a.kind !== 'sos' || nightSos) {
      beep();
    }
    if (a.kind !== 'sos' || nightSos) {
      try { navigator.vibrate && navigator.vibrate([300, 150, 300, 150, 300]); } catch (e) { /* unavailable */ }
      if (!nativeSos) {
        try { if ('Notification' in window && Notification.permission === 'granted') new Notification(title, { body, icon: 'icon.svg', tag: a.key, requireInteraction: true }); } catch (e) { /* notifications unavailable */ }
      }
    }
  }
}
// A sister got home: a clear card at the top of the screen with a soft chime, so it is
// seen while the app is open (iPhone does not show the push banner over the open app).
function homeBanner(uid, name) {
  const key = 'home:' + (uid || name);
  S.homeSeen = S.homeSeen || {};
  if (Date.now() - (S.homeSeen[key] || 0) < 60000) return;
  S.homeSeen[key] = Date.now();
  const ph = document.getElementById('phone') || document.body;
  const old = document.getElementById('homeBanner'); if (old) old.remove();
  const el = document.createElement('button'); el.id = 'homeBanner'; el.className = 'homebanner';
  el.innerHTML = `${ic('check')}<span><b>${esc(name || 'A sister')} is home</b><small>Home safe. Sharing stopped.</small></span>`;
  el.onclick = () => el.remove();
  ph.appendChild(el);
  requestAnimationFrame(() => el.classList.add('on'));
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [[660, 0], [880, 0.18]].forEach(([f, t]) => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = f; o.connect(g); g.connect(audioCtx.destination); g.gain.setValueAtTime(0.2, audioCtx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + t + 0.35); o.start(audioCtx.currentTime + t); o.stop(audioCtx.currentTime + t + 0.4); });
  } catch (e) { /* sound unavailable */ }
  try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* unavailable */ }
  setTimeout(() => { el.classList.remove('on'); setTimeout(() => el.remove(), 400); }, 10000);
}
// A new chat message while the app is open. iPhone now shows the system banner over the open app,
// so the app adds no card of its own (Jana, 12 Dec: no duplicates). It only reloads an open topic,
// because topic chats do not poll. DM, event and Tester chats poll by themselves.
// id: a DM or event id, 'tester', or 'topic-<thread id>'.
function chatOnScreen(id) {
  if (document.querySelector('.imgview')) return false; // a full-screen photo covers the chat
  const sh = $('#sheet'); if (!sh || !sh.classList.contains('on')) return false;
  if (id === 'tester') return !!$('#bugMsg');
  if (id.indexOf('topic-') === 0) return !!sh.querySelector(`[data-act="reply-send:${id.slice(6)}"]`);
  return !!(S.chat && S.chat.id === id && $('#chatMsg'));
}
function onMsgPush(id, mid) {
  refreshDms();
  if (id.indexOf('topic-') === 0 && chatOnScreen(id)) { setJump(mid); openThread(id.slice(6), true); }
}
function bannersHTML() {
  return alertsList().map(({ kind, key, m }) => {
    const seen = m.lat != null ? `<button class="btn sm white" data-act="see-member:${m.user_id}">${ic('pin')}See on map</button>` : '<span class="small">No location shared</span>';
    const call = m.phone ? `<a class="btn sm white" href="tel:${esc(m.phone)}" aria-label="Call ${esc(m.name)}">${ic('phone')}Call</a>` : '';
    const bolt = boltOk(m) ? `<a class="btn sm white" href="${esc(m.ride_link)}" target="_blank" rel="noopener">Bolt ride</a>` : '';
    return `<div class="banner ${kind === 'late' ? 'late' : ''}" role="alert">
      <div class="row between"><div class="row">${ic('alert')}<b>${kind === 'sos' ? `${esc(m.name)} sent an SOS` : `${esc(m.name)} hasn't checked in`}</b></div><button class="bx" data-act="alert-hide:${esc(key)}" aria-label="Dismiss">×</button></div>
      <span class="small">${kind === 'sos' ? `${ago(m.sos_at)}${m.located_at ? ' · location updated ' + ago(m.located_at) : ''}` : `Due by ${fmtTime(m.walk_deadline)}${m.walk_to ? ' · ' + esc(m.walk_to) : ''}`}</span>
      <div class="row" style="flex-wrap:wrap;gap:6px">${seen}${call}${bolt}</div></div>`;
  }).join('');
}

/* ---------------- maps ---------------- */
const maps = {};
// The Home and Places maps are kept alive between tab switches and put back into the
// page, instead of being rebuilt every time (rebuilding reloaded all tiles and made
// switching tabs stutter, most of all on iPhone).
const keptMaps = {};
function destroyMaps() { for (const k of Object.keys(maps)) { if (keptMaps[k] !== maps[k]) maps[k].map.remove(); delete maps[k]; } }
function mountMap(key, el, keep) {
  if (!el || !window.L) return null;
  const kept = keep && keptMaps[key];
  if (kept) {
    el.replaceWith(kept.el);
    kept.reused = true; maps[key] = kept;
    kept.map.invalidateSize({ animate: false });
    return kept;
  }
  const map = L.map(el, { zoomControl: false, attributionControl: true }).setView(TALLINN, 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
  el.classList.add('carto');
  const layer = L.layerGroup().addTo(map);
  maps[key] = { map, layer, fitted: false, el, reused: false };
  if (keep) keptMaps[key] = maps[key];
  setTimeout(() => { if (maps[key] && maps[key].map === map) map.invalidateSize(); }, 150);
  return maps[key];
}
function personIcon(name, color, sos) {
  return L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="mk ${sos ? 'is-sos' : ''}"><span class="pd" style="background:${color}">${esc(name[0]?.toUpperCase() || '?')}</span><span class="pl">${esc(name)}</span></div>` });
}
function updateGroupMap() {
  if (maps.around) updateHzMap();
  const M = maps.group; if (!M) return;
  M.layer.clearLayers();
  const pts = [];
  for (const m of S.members) {
    if (m.lat == null) continue;
    const mine = m.user_id === S.user.id;
    L.marker([m.lat, m.lng], { icon: personIcon(mine ? 'You' : m.name, mine ? 'var(--accent)' : colorFor(m.name), m.sos) }).addTo(M.layer);
    if (m.accuracy && m.accuracy < 500) L.circle([m.lat, m.lng], { radius: m.accuracy, color: colorFor(m.name), weight: 1, fillOpacity: 0.08 }).addTo(M.layer);
    pts.push([m.lat, m.lng]);
  }
  if (pts.length && !M.fitted) { M.map.fitBounds(pts, { padding: [40, 40], maxZoom: 16 }); M.fitted = true; }
}
function placeColor(p) { const s = placeScore(p); return s == null ? '#8A84A0' : s >= 4.5 ? '#2E8B66' : s >= 3.5 ? '#C98A12' : '#CF3540'; }
function updatePlacesMap() {
  const M = maps.places; if (!M) return;
  M.layer.clearLayers();
  for (const p of filteredPlaces()) {
    const s = placeScore(p);
    const icon = L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="mk"><span class="pd" style="background:${placeColor(p)};width:28px;height:28px;font-size:10px">${s == null ? '–' : s.toFixed(1)}</span></div>` });
    L.marker([p.lat, p.lng], { icon, title: p.name }).on('click', () => placeSheet(p.id)).addTo(M.layer);
  }
  if (!M.clickBound) {
    M.clickBound = true;
    M.map.on('click', (e) => { if (S.addMode) { S.addMode = false; addPlaceSheet(e.latlng.lat, e.latlng.lng); return; } dropPin(M, e.latlng, [['Add a place here', 'plus', (lat, lng) => { S.draftPlace = null; addPlaceSheet(lat, lng); }]]); });
  }
}

/* ---------------- screens ---------------- */
function statusPill(m) {
  if (m.sos) return `<span class="pill danger"><span class="dot live"></span>SOS</span>`;
  if (overdue(m)) return `<span class="pill danger">${ic('alert')}Not checked in</span>`;
  if (m.status === 'home') return `<span class="pill safe">${ic('check')}Home</span>`;
  if (m.status === 'on_way') return `<span class="pill warn"><span class="dot live"></span>On the way</span>`;
  return `<span class="pill acc">Out</span>`;
}
function memberSub(m) {
  const bits = [];
  if (m.place) bits.push(esc(m.place));
  if (m.walk_deadline) bits.push(`${m.walk_to ? esc(m.walk_to) + ', ' : ''}check-in by ${fmtTime(m.walk_deadline)}`);
  bits.push(m.lat != null ? `location ${ago(m.located_at)}` : 'location off');
  return bits.join(' · ');
}
const BOLT_RE = /^https:\/\/ride\.bolt\.eu\//;
const boltOk = (m) => !!(m && m.ride_link && BOLT_RE.test(m.ride_link));
function boltParse(text) {
  const s = String(text || '');
  const link = (s.match(/https:\/\/ride\.bolt\.eu\/[^\s]*/i) || [])[0] || null;
  if (!link) return null;
  const eta = s.match(/Estimated arrival:\s*(\d{1,2}):(\d{2})/i), drop = s.match(/Dropoff:\s*([^\n]+)/i), veh = s.match(/Vehicle:\s*([^\n]+)/i);
  let plate = null;
  if (veh) { const parts = veh[1].split(',').map((x) => x.trim()); const p = (parts[parts.length - 1] || '').toUpperCase(); if (/^[A-Z0-9][A-Z0-9 -]{1,11}$/.test(p)) plate = p; }
  let min = null;
  if (eta) { const d = new Date(); d.setHours(+eta[1], +eta[2], 0, 0); const diff = Math.round((d - Date.now()) / 60000); if (diff >= 1) min = Math.min(90, diff); }
  return { link: link.slice(0, 200), plate, to: drop ? drop[1].split(',')[0].trim().slice(0, 60) : '', min };
}
function membersHTML() {
  if (!S.members.length) return '<p class="muted small">Loading…</p>';
  const sorted = [...S.members].sort((a, b) => (b.user_id === S.user.id) - (a.user_id === S.user.id) || a.name.localeCompare(b.name));
  return sorted.map((m) => {
    const mine = m.user_id === S.user.id;
    return `<div class="item">${avatar(m.name, 'sm')}<span class="grow"><span class="t">${mine ? 'You' : esc(m.name)}</span><br><span class="s">${memberSub(m)}</span></span>${statusPill(m)}
      ${!mine && boltOk(m) ? `<a class="btn sm ghost" href="${esc(m.ride_link)}" target="_blank" rel="noopener" aria-label="Open ${esc(m.name)}'s Bolt ride">Bolt</a>` : ''}
      ${!mine && m.phone ? `<a class="btn sm ghost" href="tel:${esc(m.phone)}" aria-label="Call ${esc(m.name)}">${ic('phone')}</a>` : ''}
      ${!mine && S.group && S.group.created_by === S.user.id ? `<button class="btn sm ghost" data-act="member-remove:${m.user_id}">Remove</button>` : ''}</div>`;
  }).join('') + (S.members.length === 1 ? `<div class="item"><span class="grow small muted">Nobody else here yet. Send the invite link to your friends.</span><button class="btn sm" data-act="invite">${ic('link')}Invite</button></div>` : '');
}
function groupCardHTML(withMap) {
  if (!S.group) return `<div class="card stack"><div class="row">${ic('users')}<h2>Your circle of trust</h2></div>
    <p class="small muted">Create a circle for an evening or for your closest friends. They join with a code and see each other's check-ins.</p>
    <div class="row"><button class="btn" style="flex:1" data-act="group-new">${ic('plus')}Create</button><button class="btn ghost" style="flex:1" data-act="group-join">Join with code</button></div></div>`;
  const ended = groupEnded();
  return `<div class="card stack">
    <div class="row between"><div class="grow"><p class="eyebrow">${S.group.ends_at ? (ended ? 'Ended' : 'Temporary circle · ends ' + fmtTime(S.group.ends_at)) : 'Circle of trust'}</p><h2>${esc(S.group.name)}</h2></div>
      <button class="btn sm ghost" data-act="invite">${ic('link')}Invite</button></div>
    ${ended ? `<p class="small muted">This circle has ended and location sharing is off.</p><button class="btn ghost" data-act="group-new">${ic('plus')}Start a new one</button>` : ''}
    ${withMap ? '<div class="map" id="groupMap"></div>' : ''}
    <div class="list" id="memberList" style="box-shadow:none">${membersHTML()}</div>
    ${S.groups.length > 1 ? `<button class="link" style="align-self:flex-start" data-act="tab:me">Switch group</button>` : ''}
    ${LIVE ? `<div class="row">${S.group.created_by === S.user.id ? '<button class="btn sm ghost" style="flex:1" data-act="circle-delete">Delete circle</button>' : '<button class="btn sm ghost" style="flex:1" data-act="circle-leave">Leave circle</button>'}</div>` : ''}
  </div>`;
}
function sosOverHTML() {
  const me = myRow(); if (!me || !me.sos) return '';
  return `<div class="sosover" role="alert"><div class="row"><span class="dot live"></span><b>SOS is on</b><span class="small">Your sisters see you live</span></div>
    <div class="row"><button class="btn danger" style="flex:1" data-act="call-112">${ic('phone')}Call 112</button><button class="btn safe" style="flex:1" data-act="sos-cancel">${ic('check')}I'm safe now</button></div></div>`;
}
function myCardHTML() {
  const me = myRow(); if (!me) return '';
  if (me.sos) return '';
  if (!me.walk_deadline) return '';
  const dl = new Date(me.walk_deadline).getTime(), now = Date.now();
  if (now < dl) {
    return `<div class="card stack" id="walkCard"><div class="row between"><span class="pill acc"><span class="dot live"></span>${me.status === 'on_way' ? 'On my way' : 'Check-in set'}</span><span class="small muted">${esc(me.walk_to || '')}</span></div>
      <div class="timer" id="walkTime">${mmss((dl - now) / 1000)}</div>
      <div class="row"><button class="btn safe" style="flex:1" data-act="${me.status === 'on_way' ? 'home' : 'ok'}">${ic('check')}${me.status === 'on_way' ? (/^(Taxi |In a taxi)/.test(me.place || '') ? 'I arrived' : "I'm home") : "I'm OK"}</button><button class="btn ghost" data-act="add5">+5 min</button></div></div>`;
  }
  if (now < dl + 60000) return `<div class="card stack alertcard" id="walkCard"><div class="row" style="color:var(--danger)">${ic('alert')}<h2>Are you OK, ${esc(S.name)}?</h2></div>
      <p>Confirm you're safe or your circle gets an alert in <b id="confirmTime">${mmss((dl + 60000 - now) / 1000)}</b>.</p>
      <div class="row"><button class="btn safe" style="flex:1" data-act="${me.status === 'on_way' ? 'home' : 'ok'}">${ic('check')}I'm OK</button><button class="btn ghost" data-act="add5">5 more min</button></div></div>`;
  return `<div class="card stack alertcard" id="walkCard"><div class="row" style="color:var(--danger)">${ic('bell')}<h2>Your circle was alerted</h2></div>
      <p class="small">They can see your last location and may call you.</p><button class="btn safe block" data-act="${me.status === 'on_way' ? 'home' : 'ok'}">${ic('check')}I'm safe, tell them</button></div>`;
}
/* ---------------- web push: alerts even when the app is closed ---------------- */
const VAPID_PUBLIC = (window.SIS_CONFIG || {}).vapidPublicKey || '';
const b64uToBytes = (s) => { const raw = atob((s + '='.repeat((4 - (s.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(raw, (c) => c.charCodeAt(0)); };
async function pushEnable() {
  if (!LIVE || !VAPID_PUBLIC || !S.user || !('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window) || Notification.permission !== 'granted') return false;
  try {
    const reg = await navigator.serviceWorker.register('sw.js');
    await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBytes(VAPID_PUBLIC) });
    const j = sub.toJSON();
    const { error } = await sb.from('push_subscriptions').upsert({ user_id: S.user.id, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth }, { onConflict: 'endpoint' });
    if (error) throw error;
    return true;
  } catch (e) { console.warn('Push setup failed:', e); return false; }
}
function notifyPromptHTML() {
  if (EMBED) return '';
  if (!('Notification' in window) || Notification.permission !== 'default' || !S.gid) return '';
  return `<button class="note info notifyprompt" data-act="notify" style="text-align:left">${ic('bell')}<span><b>Turn on alerts</b><small>So your phone buzzes when a sister writes or needs you</small></span><em>Turn on</em></button>`;
}

/* ---------------- hazard marks (Waze-style) ---------------- */
const HZ = {
  lighting: { label: 'Bad lighting', color: '#C98A12', icon: 'moon' },
  group: { label: 'Drunk or aggressive group', color: '#CF3540', icon: 'users' },
  following: { label: 'Following or harassment', color: '#CF3540', icon: 'alert' },
  empty: { label: 'Empty street', color: '#6A3FD0', icon: 'pin' },
  cool: { label: 'Extremely cool event', color: '#E0479E', icon: 'spark' },
  other: { label: 'Something else', color: '#8A84A0', icon: 'bell' }
};
const hzLive = () => (S.hz || []).filter((h) => new Date(h.expires_at).getTime() > Date.now());
function hzLeft(h) {
  const m = Math.max(1, Math.round((new Date(h.expires_at).getTime() - Date.now()) / 60000));
  return m >= 2880 ? Math.round(m / 1440) + ' days' : m >= 90 ? Math.round(m / 60) + ' hours' : m + ' min';
}
async function loadHazards() {
  const [h, v] = await Promise.all([
    sb.from('hazards').select('id, kind, note, lat, lng, created_at, expires_at').limit(300),
    sb.from('hazard_votes').select('hazard_id, still').eq('user_id', S.user.id)
  ]);
  if (h.error) return console.error(h.error);
  S.hz = h.data || []; S.hzVotes = {};
  (v.data || []).forEach((x) => { S.hzVotes[x.hazard_id] = x.still; });
  if (LIVE && !S.adminChecked) { const a = await sb.rpc('is_admin'); S.admin = a.data === true; S.adminChecked = true; }
  updateHzMap();
}
async function hzLocate(quiet) {
  const p = await locateOnce(); if (!p) return null;
  S.hzMe = p; const M = maps.around;
  if (M && !quiet) M.map.setView([p.lat, p.lng], 15);
  updateHzMap(); return p;
}
function updateHzMap() {
  const M = maps.around; if (!M) return;
  M.layer.clearLayers();
  if (S.hzMe) L.circle([S.hzMe.lat, S.hzMe.lng], { radius: 300, color: '#7C4DFF', weight: 1.5, dashArray: '6 6', fillColor: '#7C4DFF', fillOpacity: 0.05, interactive: false }).addTo(M.layer);
  if (S.hzMe) L.circleMarker([S.hzMe.lat, S.hzMe.lng], { radius: 8, color: '#fff', weight: 2, fillColor: '#7C4DFF', fillOpacity: 1 }).addTo(M.layer);
  for (const m of others()) { if (m.lat != null) L.marker([m.lat, m.lng], { icon: personIcon(m.name, colorFor(m.name), m.sos), title: m.name, interactive: false }).addTo(M.layer); }
  const hm = getHome();
  if (hm) L.marker([hm.lat, hm.lng], { icon: L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="mk"><span class="pd hzpin" style="background:var(--accent)">${ic('home')}</span></div>` }), interactive: false }).addTo(M.layer);
  for (const h of hzLive()) {
    const k = HZ[h.kind] || HZ.other;
    const icon = L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="mk"><span class="hzsym" style="color:${k.color}">${ic(k.icon)}</span></div>` });
    L.marker([h.lat, h.lng], { icon, title: k.label }).on('click', () => hzInfoSheet(h.id)).addTo(M.layer);
  }
}
function hzMount() {
  const M = mountMap('around', $('#aroundMap'), true); if (!M) return;
  if (M.reused) { updateHzMap(); loadHazards(); return; }
  M.map.setView(S.hzMe ? [S.hzMe.lat, S.hzMe.lng] : TALLINN, 15);
  if (!S.hzMe && !S.hzAsked) { S.hzAsked = true; hzLocate(); }
  M.map.on('click', (e) => { if (S.homePick) { S.homePick = false; ls.set('home', JSON.stringify({ lat: e.latlng.lat, lng: e.latlng.lng })); updateHzMap(); toast('Home saved on this phone only', 'home'); return; } if (S.hzPick && S.hzDraft) { S.hzPick = false; S.hzDraft.pt = { lat: e.latlng.lat, lng: e.latlng.lng }; hzSheet(); return; } dropPin(M, e.latlng, [['Report something here', 'alert', (lat, lng) => { S.hzDraft = { kind: null, note: '', pt: { lat, lng } }; hzSheet(); }], ['Add a place here', 'plus', (lat, lng) => { S.draftPlace = null; addPlaceSheet(lat, lng); }]]); });
  updateHzMap(); loadHazards();
}
/* a plain tap on a map drops a pin with what you can do at that spot (Mia's idea, 14 Dec).
   A tap elsewhere while the pin is open just takes it away. */
function dropPin(M, latlng, acts) {
  if (M.drop) { M.map.removeLayer(M.drop); M.drop = null; return; }
  if (Date.now() - (M.dropGone || 0) < 400) return;
  const box = document.createElement('div'); box.className = 'droppop';
  const mk = L.marker(latlng, { icon: L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="mk"><span class="pd hzpin droppin">${ic('pin')}</span></div>` }) });
  acts.forEach(([label, icon, fn]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm'; b.innerHTML = ic(icon) + esc(label);
    b.onclick = (e) => { e.stopPropagation(); M.map.removeLayer(mk); M.drop = null; fn(latlng.lat, latlng.lng); };
    box.appendChild(b);
  });
  mk.on('popupclose', () => { if (M.drop === mk) { M.map.removeLayer(mk); M.drop = null; M.dropGone = Date.now(); } });
  mk.addTo(M.map).bindPopup(box, { closeButton: false, offset: [0, -16], autoPanPaddingTopLeft: [20, 90], autoPanPaddingBottomRight: [20, 160] }).openPopup();
  M.drop = mk;
}
function hzSheet() {
  const d = S.hzDraft || (S.hzDraft = { kind: null, note: '', pt: null });
  openSheet(`${sheetHead('Report something' + qh('report'))}
    <p class="small muted">Tell other sisters what to watch out for. Marks fade on their own and show no names.</p>
    <div class="hzkinds">${Object.entries(HZ).map(([k, v]) => `<button class="hzk${d.kind === k ? ' on' : ''}" data-act="hz-kind:${k}"><span class="hzdot" style="background:${v.color}"></span>${v.label}</button>`).join('')}</div>
    <div class="field"><label for="hzNote">A few words (optional)</label><input id="hzNote" maxlength="80" placeholder="e.g. near the bus stop" value="${esc(d.note)}"></div>
    <div class="field"><span class="lab">Where?</span><p class="small" id="hzWhere">${d.pt ? ic('check') + ' Spot set' : 'Not set yet'}</p>
      <div class="row"><button class="btn ghost sm" data-act="hz-here">${ic('locate')}I'm here now</button><button class="btn ghost sm" data-act="hz-pick">${ic('pin')}Pick on map</button></div></div>
    <p class="small muted">Please don't write names or describe individuals. In an emergency call 112 or your local number: sis. does not replace emergency services.</p>
    <button class="btn block" data-act="hz-save">Add to the map</button>`);
}
function hzInfoSheet(id) {
  const h = (S.hz || []).find((x) => x.id === id); if (!h) return;
  const k = HZ[h.kind] || HZ.other, mine = (S.hzVotes || {})[id];
  openSheet(`${sheetHead(esc(k.label))}
    <p class="small muted">Reported ${ago(h.created_at)} · fades in ${hzLeft(h)}</p>
    ${h.note ? `<p>${esc(h.note)}</p>` : ''}
    <p><b>Is it still there?</b></p>
    <div class="row"><button class="btn grow${mine === true ? '' : ' ghost'}" data-act="hz-vote:${id}:1">Still here</button><button class="btn grow${mine === false ? '' : ' ghost'}" data-act="hz-vote:${id}:0">Gone now</button></div>
    <div class="row"><button class="btn ghost sm" data-act="report:hazard:${id}">Report</button>${S.admin ? `<button class="btn ghost sm" data-act="mod-del:hazard:${id}">Remove (moderator)</button>` : ''}</div>
    <p class="small muted">In an emergency call 112 or your local number.</p>`);
}
function aroundCardHTML() {
  return `<div class="card hzcard"><div class="hzmap"><div class="map big" id="aroundMap"></div>
    <div id="banners" class="stack">${bannersHTML()}</div>
    <div id="sosOver">${sosOverHTML()}</div>
    <button class="hzloc" data-act="around-locate" aria-label="Show my location">${ic('locate')}</button>
    <div class="hzbar${ls.get('hzcol') === '1' ? ' col' : ''}"${ls.get('hzbarY') ? ` style="top:${parseInt(ls.get('hzbarY'), 10) || 0}px;bottom:auto"` : ''}>
      <div class="hzmore">
        <button data-act="hz-new" aria-label="Report a hazard" title="Report">${ic('plus')}<span>Report</span></button>
        <button data-act="date" aria-label="Date check-in" title="Date check-in">${ic('heart')}<span>Date</span></button>
        <button data-act="ride" aria-label="Share my ride" title="Share my ride">${ic('car')}<span>Ride</span></button>
        <button data-act="fakecall" aria-label="Fake call" title="Fake call">${ic('phone')}<span>Fake call</span></button>
        <button class="hzq" data-help-menu="1" aria-label="Help: how sis. works" title="Help">?</button>
      </div>
      <button class="hzt" data-act="hz-fold" aria-label="Show or hide buttons. Drag to move." title="Tap to fold, drag to move"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
    <button class="hzwalk" data-act="walk">${ic('nav')}<span>Walk me home</span></button>
  </div></div>`;
}
function homeScreen() {
  return `<section class="screen homemap">
    <div id="myCard">${myCardHTML()}</div>
    ${aroundCardHTML()}
    ${LIVE ? `<button class="card row between" style="width:100%;text-align:left" data-act="invite-open"><span class="grow"><b>Invite a sister</b><br><span class="small muted">Share a personal invite link to sis.</span></span>${ic('link')}</button>` : ''}
    ${firstSisterCardHTML() || notifyPromptHTML()}
  </section>`;
}

/* a woman's own 1-5 score; older notes without one count by how it felt (safe 5, mixed 3, unsafe 1) */
function reviewScore(x) { return x.rating || (x.feel === 'safe' ? 5 : x.feel === 'mixed' ? 3 : 1); }
const feelOf = (n) => (n >= 4 ? 'safe' : n === 3 ? 'mixed' : 'unsafe');
function placeScore(p) { const r = p.reviews || []; if (!r.length) return null; return Math.round(r.reduce((a, x) => a + reviewScore(x), 0) / r.length * 10) / 10; }
function placeLevel(s) { return s == null ? ['plain', 'No notes yet'] : s >= 4.5 ? ['safe', 'Felt safe'] : s >= 3.5 ? ['warn', 'Mostly safe'] : ['danger', 'Mixed reports']; }
function tagCounts(p) { const g = {}, b = {}; for (const r of p.reviews || []) { (r.good || []).forEach((t) => g[t] = (g[t] || 0) + 1); (r.bad || []).forEach((t) => b[t] = (b[t] || 0) + 1); } return [g, b]; }
function filteredPlaces() {
  const q = S.q.toLowerCase();
  return S.places.filter((p) => (S.placeFilter === 'All' || tagCounts(p)[0][S.placeFilter]) && (`${p.name} ${p.area || ''} ${p.kind || ''}`).toLowerCase().includes(q));
}
function placeListHTML() {
  const l = filteredPlaces();
  if (!S.places.length) return `<div class="empty">${ic('pin')}<b>No places yet</b><span class="small">Add the first bar, café or street and say how safe it felt.</span><button class="btn sm" data-act="add-place">${ic('plus')}Add a place</button></div>`;
  if (!l.length) return '<p class="muted">Nothing matches. Try another tag.</p>';
  return l.map((p) => {
    const s = placeScore(p), [k, lab] = placeLevel(s), [g, b] = tagCounts(p);
    const top = Object.entries(g).sort((a, c) => c[1] - a[1]).slice(0, 2), neg = Object.entries(b).sort((a, c) => c[1] - a[1]).slice(0, 1);
    return `<button class="card stack" style="text-align:left;width:100%" data-act="place:${p.id}">
      <span class="row between" style="width:100%"><span class="grow"><h3>${esc(p.name)}</h3><span class="small muted">${esc([p.kind, p.area].filter(Boolean).join(' · ') || 'Tallinn')} · ${(p.reviews || []).length} notes</span>${p.badge ? `<br><span class="pill safe" style="margin-top:6px">${ic('shieldok')}Trained staff</span>` : ''}</span>
      <span style="text-align:right"><span class="score" style="color:var(--${k === 'plain' ? 'muted' : k})">${s == null ? '–' : s.toFixed(1)}</span><br><span class="pill ${k}">${lab}</span></span></span>
      ${top.length || neg.length ? `<span class="tags">${top.map(([t, n]) => `<span class="pill plain">${esc(t)} · ${n}</span>`).join('')}${neg.map(([t, n]) => `<span class="pill warn">${esc(t)} · ${n}</span>`).join('')}</span>` : ''}</button>`;
  }).join('');
}
function placesScreen() {
  return `<section class="screen">
    <div><div class="row between"><h1>Places</h1><button class="btn sm" data-act="add-place">${ic('plus')}Add</button></div>
      <p class="muted" style="margin-top:4px">Rated by women on how safe they felt, not on the cocktails.</p></div>
    <label class="search">${ic('search')}<input id="q" placeholder="Search a bar, café, area" value="${esc(S.q)}" autocomplete="off"></label>
    <div class="chips">${['All', ...GOOD_TAGS].map((f) => `<button class="chip ${S.placeFilter === f ? 'on' : ''}" data-act="filter:${esc(f)}">${esc(f)}</button>`).join('')}</div>
    <div class="map tall" id="placesMap"></div>
    <div id="placeList" class="stack">${placeListHTML()}</div>
  </section>`;
}

function fmtWhen(d) { return new Date(d).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
const EVENT_KINDS = { meetup: 'Meetup', walk: 'Walk', trip: 'Trip' };
function upcomingEvents() { const cut = Date.now() - 3 * 3600e3; return S.events.filter((e) => new Date(e.starts_at).getTime() >= cut).sort((a, b) => new Date(a.starts_at) - new Date(b.starts_at)); }
function eventSpotsLeft(e) { return e.capacity ? Math.max(0, e.capacity - (e.event_members || []).length) : null; }
function eventCountLine(e) { const n = (e.event_members || []).length, left = eventSpotsLeft(e); return `${n} going${left !== null ? ` · ${left} ${left === 1 ? 'spot' : 'spots'} left` : ''}`; }
const STAR = (on) => `<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
/* ---------------- chat list: archive, delete, full-screen chats ---------------- */
const chatState = {
  get() { try { return JSON.parse(ls.get('chatstate') || '{}'); } catch (e) { return {}; } },
  set(o) { ls.set('chatstate', JSON.stringify(o)); }
};
function chatSt(id) { return chatState.get()[id] || {}; }
function chatPut(id, patch) { const o = chatState.get(); o[id] = { ...(o[id] || {}), ...patch }; chatState.set(o); chatSync.mark(id); }
/* read time, delete, archive and pin are also kept in the database, so they survive reinstalling the icon or signing in on another phone */
const chatSync = {
  timer: null,
  dirty() { try { return JSON.parse(ls.get('chatdirty') || '[]'); } catch (e) { return []; } },
  setDirty(a) { ls.set('chatdirty', JSON.stringify(a)); },
  mark(id) {
    if (!LIVE || !S.user || id === 'tester') return;
    const d = this.dirty(); if (!d.includes(id)) { d.push(id); this.setDirty(d); }
    clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 800);
  },
  async push() {
    if (!LIVE || !S.user) return;
    const ids = this.dirty(); if (!ids.length) return;
    const o = chatState.get();
    const rows = ids.map((id) => { const x = o[id] || {}; return { user_id: S.user.id, chat_id: id, s: x.s ?? null, d: x.d ?? null, a: x.a ?? null, p: x.p ?? null, updated_at: new Date().toISOString() }; });
    try {
      const { error } = await sb.from('chat_state').upsert(rows, { onConflict: 'user_id,chat_id' });
      if (!error) this.setDirty(this.dirty().filter((id) => !ids.includes(id)));
    } catch (e) { /* offline: stays marked and is sent next time */ }
  },
  async pull() {
    if (!LIVE || !S.user) return;
    try {
      const { data, error } = await sb.from('chat_state').select('chat_id, s, d, a, p');
      if (error) return;
      const o = chatState.get(), dirty = this.dirty(), remote = new Set();
      (data || []).forEach((r) => { remote.add(r.chat_id); if (!dirty.includes(r.chat_id)) o[r.chat_id] = { s: r.s, d: r.d, a: r.a, p: r.p }; });
      const only = Object.keys(o).filter((id) => !remote.has(id) && id !== 'tester');
      if (only.length) { const d = this.dirty(); only.forEach((id) => { if (!d.includes(id)) d.push(id); }); this.setDirty(d); }
      chatState.set(o);
      if (this.dirty().length) this.push();
    } catch (e) { /* offline: the phone copy is used */ }
  }
};
function chatWhen(ts) {
  const d = new Date(ts), now = new Date();
  if (d.toDateString() === now.toDateString()) return fmtTime(d);
  const days = (now - d) / 864e5;
  if (days < 7) return d.toLocaleDateString('en-GB', { weekday: 'short' });
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}
const BACK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>';
const chatHead = (title, sub, who, extra) => `<div class="chathead"><button class="btn ghost sm" data-act="close" aria-label="Back">${BACK}</button>${who ? avatar(who) : ''}<div class="grow"><b>${title}</b>${sub ? `<span class="small muted">${sub}</span>` : ''}</div>${extra || ''}</div>`;
function dmUnread(d) {
  const st = chatSt(d.id), at = d.last_at ? new Date(d.last_at).getTime() : 0;
  if (!at || (st.d && at <= st.d) || (st.a && at <= st.a)) return false;
  return st.s ? at > st.s : Date.now() - at < 864e5;
}
/* new messages per chat since I last read it: { key: { n, at, body } } for DMs, event chats, the tester chat and my topics.
   Testers got a push but could not tell which chat it was for (feedback 14 Dec), so every chat with new messages
   now shows how many, not only DMs. */
const unr = (key) => (S.unr || {})[key] || null;
const myEventIds = () => (S.events || []).filter((e) => (e.event_members || []).some((x) => x.user_id === S.user.id)).map((e) => e.id);
const myTopic = (th) => th.created_by === S.user.id || (S.pins || new Set()).has(th.id) || (Array.isArray(th.members) && th.members.includes(S.user.id)) || (th.thread_replies || []).some((r) => r.created_by === S.user.id);
async function refreshUnread() {
  if (!LIVE || !S.user) return;
  const me = S.user.id, since = new Date(Date.now() - 14 * 864e5).toISOString(), out = {};
  const add = (key, m) => {
    if (!key || m.created_by === me) return;
    const t = new Date(m.created_at).getTime(), st = chatSt(key);
    if ((st.d && t <= st.d) || (st.s ? t <= st.s : Date.now() - t >= 864e5)) return;
    const o = out[key] || (out[key] = { n: 0, at: 0, body: '' }); o.n++;
    if (t > o.at) { o.at = t; o.body = m.body || ''; }
  };
  const recent = (table, col, ids) => (ids && !ids.length) ? Promise.resolve()
    : (ids ? sb.from(table).select(`${col}, created_at, created_by, body`).in(col, ids) : sb.from(table).select('created_at, created_by, body'))
      .gt('created_at', since).order('created_at', { ascending: false }).limit(300)
      .then((r) => { (r.data || []).forEach((m) => add(col ? m[col] : 'tester', m)); }, () => {});
  await Promise.all([
    recent('dm_messages', 'dm_id', (S.dms || []).map((d) => d.id)),
    recent('event_messages', 'event_id', myEventIds()),
    recent('thread_replies', 'thread_id', (S.threads || []).filter(myTopic).map((t) => t.id)),
    recent('bug_messages', null, null)
  ]);
  const sig = (o) => Object.keys(o).sort().map((k) => k + ':' + o[k].n).join(',');
  const changed = sig(out) !== sig(S.unr || {});
  S.unr = out; updateBadges();
  if (changed && S.tab === 'sisterhood' && !S.chat && !$('#sheet').classList.contains('on')) render();
}
function unreadChatN() {
  const dm = (S.dms || []).filter(dmUnread).length;
  const ev = myEventIds().filter((id) => unr(id) && !(chatSt(id).a && unr(id).at <= chatSt(id).a)).length;
  return dm + ev + (unr('tester') ? 1 : 0);
}
const unreadTopicN = () => (S.threads || []).filter((th) => unr(th.id)).length;
function updateBadges() {
  if (!LIVE || !S.user) return;
  const n = unreadChatN() + unreadTopicN(), c = $('#tabs') && $('#tabs').querySelector('[data-tab="sisterhood"]');
  if (c) {
    let b = c.querySelector('.ncount');
    if (n) { if (!b) { c.insertAdjacentHTML('beforeend', '<span class="ncount"></span>'); b = c.querySelector('.ncount'); } b.textContent = n > 9 ? '9+' : String(n); }
    else if (b) b.remove();
  }
  try { if (navigator.setAppBadge) { if (n) navigator.setAppBadge(n); else navigator.clearAppBadge(); } } catch (e) { /* badge not supported */ }
}
async function refreshDms() {
  if (!LIVE || !S.user) return;
  const dm = await sb.rpc('my_dms'); if (dm.error) return;
  const sig = (x) => (x || []).map((d) => d.id + ':' + d.last_at).join(',');
  const changed = sig(dm.data) !== sig(S.dms);
  S.dms = dm.data || [];
  /* a chat whose last message is mine is not "new": mark it read (checked once per message) */
  S.lastBy = S.lastBy || {};
  const marked = Promise.all(S.dms.map(async (d) => {
    const at = d.last_at ? new Date(d.last_at).getTime() : 0, st = chatSt(d.id);
    if (!at || (st.d && at <= st.d) || (st.a && at <= st.a) || (st.s ? at <= st.s : Date.now() - at >= 864e5)) return;
    const k = d.id + ':' + d.last_at;
    if (!(k in S.lastBy)) {
      const { data: lm } = await sb.from('dm_messages').select('created_by').eq('dm_id', d.id).order('created_at', { ascending: false }).limit(1);
      S.lastBy[k] = lm && lm[0] ? lm[0].created_by : null;
    }
    if (S.lastBy[k] === S.user.id) { chatPut(d.id, { s: at + 1 }); return true; }
  }));
  updateBadges();
  marked.then((r) => { if (r.some(Boolean)) { updateBadges(); if (S.tab === 'sisterhood' && !S.chat && !$('#sheet').classList.contains('on')) render(); } }).catch(() => {});
  if (changed && S.tab === 'sisterhood' && !S.chat && !$('#sheet').classList.contains('on')) render();
  refreshUnread();
}
function chatRows() {
  const out = [];
  (S.dms || []).forEach((d) => {
    const st = chatSt(d.id), at = d.last_at ? new Date(d.last_at).getTime() : 0;
    if (st.d && at <= st.d) return;
    out.push({ key: d.id, kind: 'dm', act: `dm-open:${d.id}:${d.other}:${esc(d.other_name || 'Sister')}`, name: d.other_name || 'Sister', preview: d.last_body || 'Say hello', at, when: at ? chatWhen(at) : '', av: avatar(d.other_name || 'S'), unread: dmUnread(d), n: dmUnread(d) ? Math.max(1, unr(d.id)?.n || 0) : 0, archived: !!(st.a && at <= st.a) });
  });
  S.events.filter((e) => (e.event_members || []).some((x) => x.user_id === S.user.id)).forEach((e) => {
    const st = chatSt(e.id), t = new Date(e.starts_at), u = unr(e.id);
    if (st.d) return;
    out.push({ key: e.id, kind: 'event', act: `event-chat:${e.id}`, name: e.title, preview: u ? (u.body || 'New message') : eventCountLine(e), at: u ? u.at : 0, when: t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), av: `<div class="datebox"><b>${t.getDate()}</b><span>${t.toLocaleDateString('en-GB', { month: 'short' })}</span></div>`, unread: !!u, n: u ? u.n : 0, archived: !!(st.a && (!u || u.at <= st.a)) });
  });
  if (LIVE) { const u = unr('tester'); out.push({ key: 'tester', kind: 'tester', act: 'bug-open', name: 'Tester chat', preview: u ? (u.body || 'New screenshot') : 'Report a bug or share a screenshot', at: 0, when: u ? chatWhen(u.at) : '', av: avatar('Tester'), unread: !!u, n: u ? u.n : 0, archived: false, top: true }); }
  out.forEach((r) => { r.pinned = r.kind === 'tester' || !!chatSt(r.key).p; });
  return out.sort((x, y) => (y.top ? 1 : 0) - (x.top ? 1 : 0) || (y.pinned ? 1 : 0) - (x.pinned ? 1 : 0) || (y.at || 0) - (x.at || 0));
}
function chatMenuSheet(r) {
  openSheet(`${sheetHead(esc(r.name))}
    <div class="list">
      <button class="item" data-act="chat-menu-do:pin:${r.key}"><span class="grow"><span class="t">${r.pinned ? 'Unpin' : 'Pin to the top'}</span></span></button>
      <button class="item" data-act="chat-menu-do:arch:${r.key}"><span class="grow"><span class="t">${r.archived ? 'Move back to chats' : 'Archive'}</span><br><span class="s">A new message brings it back</span></span></button>
      <button class="item" data-act="chat-menu-do:del:${r.key}"><span class="grow"><span class="t" style="color:var(--danger)">Delete chat</span></span></button>
    </div>`);
}
function chatDeleteSheet(r) {
  const dm = r.kind === 'dm';
  openSheet(`${sheetHead('Delete chat')}
    <p class="small muted">${dm ? 'How should we delete this chat with ' + esc(r.name) + '?' : 'This removes the chat from your list. The other people in it keep it.'}</p>
    <div class="stack">
      <button class="btn block" data-act="chat-del-me:${r.key}">Delete for me</button>
      ${dm ? `<button class="btn ghost block" style="color:var(--danger)" data-act="chat-del-both:${r.key}">Delete for both of us</button><p class="small muted">${ic('alert')} Delete for both of us removes every message for you and ${esc(r.name)}. It cannot be undone.</p>` : ''}
    </div>`);
}
const PINSVG = '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true" style="vertical-align:-1px"><path d="M16 3l5 5-2 1-3 3 1 5-1 1-4-4-5 5-1-1 5-5-4-4 1-1 5 1 3-3z"/></svg>';
function chatRowHTML(r) {
  const tester = r.kind === 'tester', n = tester ? 0 : 3;
  const acts = tester ? '' : `<div class="cacts"><button class="ca pin" data-act="chat-pin:${r.key}">${r.pinned ? 'Unpin' : 'Pin'}</button><button class="ca arch" data-act="chat-arch:${r.key}">${r.archived ? 'Unarchive' : 'Archive'}</button><button class="ca del" data-act="chat-del-ask:${r.key}">Delete</button></div>`;
  return `<div class="crow" style="--w:${n * 72}px">${acts}
    <div class="cmain card ev${r.unread ? ' unr' : ''}" data-act="${r.act}" role="button" tabindex="0">${r.av}<div class="grow stack"><div class="row between"><h3>${esc(r.name)}</h3><span class="small muted">${r.pinned ? PINSVG + ' ' : ''}${r.when}</span></div><div class="row between"><p class="small muted cprev">${esc(r.preview)}</p>${r.unread ? (r.n ? `<span class="ncount" aria-label="${r.n} new">${r.n > 99 ? '99+' : r.n}</span>` : '<span class="dot"></span>') : ''}</div></div></div></div>`;
}
(function () {
  let row = null, x0 = 0, y0 = 0, dx = 0, lock = '', tapAct = '', t0 = 0;
  const W = () => { const a = row && row.parentNode.querySelector('.cacts'); return a ? a.offsetWidth : 0; };
  document.addEventListener('touchstart', (e) => {
    const m = e.target.closest && e.target.closest('.cmain');
    document.querySelectorAll('.crow.open').forEach((r) => { if (!m || r !== m.parentNode) r.classList.remove('open'); });
    if (!m) { row = null; return; }
    row = m; const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; dx = 0; lock = ''; row.classList.add('drag');
    tapAct = (!e.target.closest('.more') && !m.parentNode.classList.contains('open')) ? (m.dataset.act || '') : ''; t0 = Date.now();
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!row) return; const t = e.touches[0], ddx = t.clientX - x0, ddy = t.clientY - y0;
    if (!lock && (Math.abs(ddx) > 8 || Math.abs(ddy) > 8)) lock = Math.abs(ddx) > Math.abs(ddy) ? 'x' : 'y';
    if (lock !== 'x') return; dx = ddx;
    const base = row.parentNode.classList.contains('open') ? -W() : 0;
    row.style.transform = `translateX(${Math.max(-W(), Math.min(0, base + dx))}px)`;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!row) return; row.classList.remove('drag');
    if (lock === 'x') { const base = row.parentNode.classList.contains('open') ? -W() : 0; row.parentNode.classList.toggle('open', base + dx < -W() / 2); window.__swiped = Date.now(); }
    const act = (lock === '' && tapAct && Date.now() - t0 < 600) ? tapAct : '';
    row.style.transform = ''; row = null; tapAct = '';
    /* a plain tap opens right away, so a list refresh between touch and release can't swallow it */
    if (act) { if (e.cancelable) e.preventDefault(); window.__swiped = Date.now(); const b = document.createElement('button'); b.dataset.act = act; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); }
  });
  document.addEventListener('touchcancel', () => { if (row) { row.classList.remove('drag'); row.style.transform = ''; row = null; tapAct = ''; } });
  document.addEventListener('click', (e) => {
    if (window.__swiped && Date.now() - window.__swiped < 400 && e.target.closest('.cmain')) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  /* on a phone, Return adds a new line (like iMessage) and Send sends; on a computer Enter sends, Shift+Enter adds a line */
  document.addEventListener('input', (e) => { if (e.target && e.target.classList && e.target.classList.contains('grow-in')) growIn(e.target); });
  // typing your own minutes un-picks the preset buttons above it
  document.addEventListener('input', (e) => { const t = e.target; if (t && t.classList && t.classList.contains('pick-other') && t.value) { const f = t.closest('.field'); f && f.querySelectorAll('.pick button').forEach((b) => b.classList.remove('on')); } });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || !e.target || TOUCH_KB) return;
    const btn = { chatMsg: '[data-act="chat-send"]', bugMsg: '[data-act="bug-send"]', thReply: '[data-act^="reply-send"]' }[e.target.id];
    if (btn) { e.preventDefault(); const b = $('#sheet').querySelector(btn); if (b) b.click(); }
  });
})();
/* ---------------- phone ask, past events, location help ---------------- */
function maybeAskPhone() {
  if (!LIVE || S.phone || ls.get('phoneAsk') === '1') return;
  ls.set('phoneAsk', '1');
  openSheet(`${sheetHead('Add your phone?')}
    <p class="muted">If you ever send an SOS, your sisters can call you straight away. Only the women in your circles see it. You can skip this and add it later in Me.</p>
    <div class="field"><label for="aPhone">Phone (optional)</label><input id="aPhone" type="tel" maxlength="30" autocomplete="tel" placeholder="+372 ..."></div>
    <button class="btn block" data-act="phone-ask-save">Save</button>
    <button class="btn ghost block" data-act="close">Not now</button>`);
}
function locBlockedSheet() {
  openSheet(`${sheetHead('Location is off for sis.')}
    <p class="muted">Your browser blocked location for this site. Your circle cannot see you until you allow it.</p>
    <div class="stack"><h3>iPhone</h3><p class="small muted">In Safari, tap <b>aA</b> in the address bar, then <b>Website Settings</b>, then <b>Location</b>, then <b>Allow</b>. Still blocked? Open <b>Settings, Privacy &amp; Security, Location Services</b> and set <b>Safari Websites</b> to <b>While Using</b>. For the Home Screen icon, close it fully and open it again after that.</p></div>
    <div class="stack"><h3>Android</h3><p class="small muted">In Chrome, tap the lock icon next to the address, then <b>Permissions</b>, then <b>Location</b>, then <b>Allow</b>. For the Home Screen icon, press and hold it, tap <b>App info</b>, then <b>Permissions</b>, then <b>Location</b>.</p></div>
    <button class="btn block" data-act="close">OK</button>`);
}
function pastEventsHTML() {
  const cut = Date.now() - 3 * 3600e3, past = S.events.filter((e) => new Date(e.starts_at).getTime() < cut).sort((a, b) => new Date(b.starts_at) - new Date(a.starts_at)).slice(0, 20);
  if (!past.length) return '';
  return `<button class="item archrow" data-act="past-show"><span class="grow"><span class="t">Past events</span><br><span class="s">${past.length} ${S.showPast ? '· tap to hide' : '· tap to show'}</span></span></button>` +
    (S.showPast ? past.map((e) => { const d = new Date(e.starts_at); return `<div class="card ev" data-act="event-open:${e.id}" role="button" tabindex="0" style="opacity:.75"><div class="datebox"><b>${d.getDate()}</b><span>${d.toLocaleDateString('en-GB', { month: 'short' })}</span></div><div class="grow stack"><h3>${esc(e.title)}</h3><p class="small muted">${e.place ? esc(e.place) : 'Past event'}</p></div></div>`; }).join('') : '');
}
/* swipe right to close a full-screen chat */
(function () {
  let on = false, x0 = 0, y0 = 0, dx = 0, lock = '';
  const sh = () => $('#sheet');
  document.addEventListener('touchstart', (e) => {
    const s = sh(); on = !!(s && s.classList.contains('on') && s.classList.contains('full') && e.target.closest && e.target.closest('#sheet') && !e.target.closest('input,textarea'));
    if (!on) return; const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; dx = 0; lock = '';
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!on) return; const t = e.touches[0], ddx = t.clientX - x0, ddy = t.clientY - y0;
    if (!lock && (Math.abs(ddx) > 10 || Math.abs(ddy) > 10)) lock = (ddx > 0 && Math.abs(ddx) > Math.abs(ddy) * 1.5) ? 'x' : 'y';
    if (lock !== 'x') return; dx = Math.max(0, ddx);
    const s = sh(); s.style.transition = 'none'; s.style.transform = `translateX(${dx}px)`;
  }, { passive: true });
  document.addEventListener('touchend', () => {
    if (!on) return; on = false; const s = sh(); if (!s) return;
    if (lock === 'x' && dx > 90) {
      /* keep sliding to the right, then close without a snap-back */
      s.style.transition = 'transform .2s ease-out'; s.style.transform = 'translateX(100%)';
      setTimeout(() => { closeSheet(); s.style.transition = 'none'; s.style.transform = ''; void s.offsetWidth; s.style.transition = ''; }, 200);
    } else { s.style.transition = ''; s.style.transform = ''; }
  });
})();
function sisterhoodScreen() {
  const seg = ['events', 'threads', 'chats'].includes(S.seg) ? S.seg : (LIVE ? 'chats' : 'events'), pins = S.pins || new Set();
  let body;
  if (seg === 'threads') {
    const ths = [...S.threads].sort((x, y) => (pins.has(y.id) ? 1 : 0) - (pins.has(x.id) ? 1 : 0));
    body = ths.length ? ths.map((th) => {
      const n = (th.thread_replies || []).length, on = pins.has(th.id), u = unr(th.id);
      return `<div class="card ev${u ? ' unr' : ''}" data-act="thread-open:${th.id}" role="button" tabindex="0"><div>${avatar(th.author)}</div>
        <div class="grow stack"><h3>${th.members ? `<span class="lockic" aria-label="Private">${ic('lock')}</span>` : ''}${esc(th.title)}</h3>${th.body ? `<p class="small muted">${esc(th.body.length > 100 ? th.body.slice(0, 100) + '…' : th.body)}</p>` : ''}
        <p class="small muted">${esc(th.author)} · ${n ? `${n} ${n === 1 ? 'reply' : 'replies'}` : 'no replies yet'} · ${ago(th.last_reply_at)}${u ? ` · <b class="newn">${u.n} new</b>` : ''}</p></div>
        <button class="star${on ? ' on' : ''}" data-act="pin:${th.id}" aria-label="${on ? 'Remove from favourites' : 'Add to favourites'}">${STAR(on)}</button></div>`;
    }).join('') : `<div class="empty">${ic('users')}<b>It is quiet here</b><span class="small">Ask something, share a tip, say hi. Everyone here is kind.</span><button class="btn sm" data-act="new-thread">${ic('plus')}Start a topic</button></div>`;
  } else if (seg === 'chats') {
    const rows = chatRows(), live = rows.filter((r) => !r.archived), arch = rows.filter((r) => r.archived);
    body = '<button class="btn block" data-act="dm-new">' + ic('plus') + 'New chat</button>' +
      (arch.length ? `<button class="item archrow" data-act="chat-arch-show"><span class="grow"><span class="t">Archived chats</span><br><span class="s">${arch.length} ${S.showArch ? '· tap to hide' : '· tap to show'}</span></span></button>${S.showArch ? arch.map(chatRowHTML).join('') : ''}` : '') +
      (live.length ? live.map(chatRowHTML).join('') : `<div class="empty">${ic('users')}<b>No chats yet</b><span class="small">Tap New chat to message a sister privately. Event chats show up here when you join an event.</span></div>`);
  } else {
    const list = upcomingEvents();
    body = list.length ? list.map((e) => {
      const mine = (e.event_members || []).some((x) => x.user_id === S.user.id), left = eventSpotsLeft(e);
      const d = new Date(e.starts_at);
      const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      const join = mine ? `<button class="pill safe" data-act="event-leave:${e.id}">${ic('check')}I'm in</button>`
        : left === 0 ? '<span class="pill">Full</span>' : `<button class="btn sm" data-act="event-join:${e.id}">I'm in</button>`;
      return `<div class="card ev" data-act="event-open:${e.id}" role="button" tabindex="0"><div class="datebox"><b>${d.getDate()}</b><span>${d.toLocaleDateString('en-GB', { month: 'short' })}</span></div>
        <div class="grow stack"><h3>${esc(e.title)}</h3><p class="small muted">${time}${e.place ? ' · ' + esc(e.place) : ''}</p>
        <div class="row between"><span class="small muted">${eventCountLine(e)}</span>${join}</div></div></div>`;
    }).join('') : `<div class="empty">${ic('users')}<b>No events yet</b><span class="small">Planning a walk, a coffee or a trip? Invite the others.</span><button class="btn sm" data-act="new-event:meetup">${ic('plus')}Add an event</button></div>`;
  }
  if (seg === 'events') body += pastEventsHTML();
  const act = seg === 'threads' ? ['new-thread', 'Topic'] : seg === 'events' ? ['new-event:meetup', 'Event'] : null;
  return `<section class="screen">
    <div><h1>Community</h1><p class="muted" style="margin-top:4px">Talk, ask, share. Meet up only if you want to.</p></div>
    <div class="seg">${[['chats', 'Chats'], ['threads', 'Topics'], ['events', 'Events']].map(([k, l]) => `<button class="${seg === k ? 'on' : ''}" data-act="seg:${k}">${l}${k === 'chats' && unreadChatN() ? ` <span class="ncount">${unreadChatN()}</span>` : k === 'threads' && unreadTopicN() ? ` <span class="ncount">${unreadTopicN()}</span>` : ''}</button>`).join('')}</div>
    <div class="stack">${body}</div>${act ? `<button class="fab" data-act="${act[0]}" aria-label="${act[1]}">${ic('plus')}</button>` : ''}</section>`;
}

const SHARE_RULES = [
  { k: 'trips', t: 'During Walk me home and rides', s: 'Starts with the timer, stops when you check in', on: true },
  { k: 'night', t: 'Share my location after dark', s: 'Turns on by itself when the dark theme starts', on: false },
  { k: 'sos', t: 'When I send an SOS', s: 'Your circle sees where you are', locked: true }
];
function shareRule(k) { const r = SHARE_RULES.find((x) => x.k === k); if (!r) return false; if (r.locked) return true; const v = ls.get('share.' + k); return v == null ? r.on : v === '1'; }
function meScreen() {
  const notif = 'Notification' in window ? Notification.permission : 'unsupported';
  return `<section class="screen">
    <div class="row">${avatar(S.name)}<div class="grow"><h1 style="font-size:26px">${esc(S.name)}</h1><p class="small muted">${esc(S.phone || 'No phone added')}</p>${LIVE && S.user && S.user.email ? `<p class="small muted">${esc(S.user.email)}</p>` : ''}</div><button class="btn sm ghost" data-act="edit-profile">Edit</button></div>
    <div class="stack"><div class="sec-head"><h2>My circles</h2><div class="row"><button class="link" data-act="group-join">Join</button><button class="link" data-act="group-new">+ New</button></div></div>
      ${S.groups.length ? `<div class="list">${S.groups.map((g) => `<div class="item"><button class="grow" style="text-align:left" data-act="circle-open:${g.id}"><span class="t">${esc(g.name)}</span><br><span class="s">${g.ends_at ? 'Ends ' + new Date(g.ends_at).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' }) : 'Your circle'}</span></button>
        ${g.id === S.gid ? `<span class="pill acc">Active</span>` : ''}<button class="btn sm ghost" data-act="circle-open:${g.id}">Open</button></div>`).join('')}</div>` : '<p class="muted small">No circles yet.</p>'}</div>
    <div class="stack"><h2>Location sharing</h2><div class="list">
      <button class="item" data-act="share"><span class="grow"><span class="t">Share my location now</span><br><span class="s">${S.group ? 'Only your circle can see it' : 'Join a circle first'}</span></span><span class="toggle ${S.watchId != null || myRow()?.sharing ? 'on' : ''}" role="switch" aria-checked="${S.watchId != null || !!myRow()?.sharing}"></span></button>
      ${SHARE_RULES.map((r) => `<button class="item" data-act="${r.locked ? 'noop' : 'share-rule:' + r.k}"><span class="grow"><span class="t">${r.t}</span><br><span class="s">${r.s}</span></span>${r.locked ? `<span class="pill safe">${ic('check')}Always</span>` : `<span class="toggle ${shareRule(r.k) ? 'on' : ''}" role="switch" aria-checked="${shareRule(r.k)}"></span>`}</button>`).join('')}
    </div><p class="small muted">${ic('lock')} Sharing stops when you tap "I'm home" and your location is deleted.</p></div>
    <div class="stack"><h2>Settings</h2><div class="list">
      <button class="item" data-act="toggle-auto"><span class="grow"><span class="t">Dark theme at sunset</span><br><span class="s">Switches on by itself after dark</span></span><span class="toggle ${S.auto ? 'on' : ''}" role="switch" aria-checked="${S.auto}"></span></button>
      <div class="item"><span class="grow"><span class="t">Theme</span><br><span class="s">${S.auto ? 'Following sunset' : S.mode === 'night' ? 'Dark, set by you' : 'Light, set by you'}</span></span><span class="row"><button class="btn ghost sm" data-act="mode:day">Light</button><button class="btn ghost sm" data-act="mode:night">Dark</button></span></div>
      <div class="item"><span class="grow"><span class="t">Home</span><br><span class="s">${getHome() ? 'Saved on this phone only' : 'Suggests your walking time. Stays on this phone.'}</span></span><span class="row"><button class="btn ghost sm" data-act="home-here">I'm here</button><button class="btn ghost sm" data-act="home-pick">On map</button>${getHome() ? '<button class="btn ghost sm" data-act="home-clear">Clear</button>' : ''}</span></div>
      <button class="item" data-act="notify"><span class="grow"><span class="t">Alerts</span><br><span class="s">${notif === 'granted' ? (S.pushOk ? 'On. Tap to check again.' : 'On while sis. is open. Tap to try again.') : notif === 'denied' ? 'Blocked in browser settings.' : notif === 'unsupported' ? 'Not supported in this browser. Add Sis to your home screen.' : 'Tap to turn on.'}</span></span>${notif === 'granted' ? `<span class="pill safe">${ic('check')}On</span>` : ''}</button>
    </div></div>
    <div class="list">
      <a class="item" href="../privacy/" target="_blank" rel="noopener"><span class="grow"><span class="t">Privacy policy</span><br><span class="s">What we keep and how to delete it</span></span></a>
      <a class="item" href="../terms/" target="_blank" rel="noopener"><span class="grow"><span class="t">Terms of use</span><br><span class="s">Community rules, moderation and appeals</span></span></a>
      ${LIVE ? '<button class="item" data-act="invite-open"><span class="grow"><span class="t">Invite a sister</span><br><span class="s">Share a personal invite link</span></span></button>' : ''}

      ${LIVE ? '<button class="item" data-act="blocked-open"><span class="grow"><span class="t">Blocked people</span><br><span class="s">See who you blocked, or unblock</span></span></button>' : ''}
      ${LIVE && S.admin ? '<button class="item" data-act="mod-open"><span class="grow"><span class="t">Reports (team)</span><br><span class="s">Review reports, warn or pause accounts</span></span></button>' : ''}
      ${LIVE ? '<button class="item" data-act="tour-replay"><span class="grow"><span class="t">How sis. works</span><br><span class="s">The guide, step by step</span></span></button>' : ''}
      ${LIVE ? '<button class="item" data-act="feedback"><span class="grow"><span class="t">Send feedback</span><br><span class="s">A short form, about 3 minutes</span></span></button>' : '<a class="item" href="https://tally.so/r/4a7DrO" target="_blank" rel="noopener"><span class="grow"><span class="t">Tell us what you think</span><br><span class="s">Short and optional, it helps us a lot</span></span></a>'}
      <a class="item" href="mailto:yoursis.app@gmail.com"><span class="grow"><span class="t">Contact us</span><br><span class="s">yoursis.app@gmail.com</span></span></a>
      <div class="item"><span class="grow"><span class="t">Follow sis.</span><br><span class="s">@yoursis.app</span></span><span class="row soc">${SOCIAL.map((x) => `<a href="${x.u}" target="_blank" rel="noopener" aria-label="sis. on ${x.n}">${ic(x.k)}</a>`).join('')}</span></div>
    </div>
    ${LIVE ? '<button class="btn ghost block" data-act="signout">Sign out on this device</button><button class="btn ghost block" data-act="delete-account">Delete my account and data</button>' : ''}
  </section>`;
}

/* ---------------- tester chat: bugs and screenshots (live app only) ---------------- */
const BUG_BUCKET = 'bug-shots';
async function fetchBugs() {
  const r = await sb.from('bug_messages').select('*').order('created_at', { ascending: false }).limit(60);
  if (r.error) { fail(r.error); return null; }
  const rows = (r.data || []).reverse(), urls = {};
  const paths = rows.map((m) => m.image_path).filter(Boolean);
  if (paths.length) { const s = await sb.storage.from(BUG_BUCKET).createSignedUrls(paths, 3600); (s.data || []).forEach((x) => { if (x && x.signedUrl) urls[x.path] = x.signedUrl; }); }
  S.bugRows = rows;
  return { rows, urls };
}
function renderBugs(d, toEnd) {
  chatPut('tester', { s: Date.now() }); if (S.unr && S.unr.tester) { delete S.unr.tester; updateBadges(); }
  const draft = $('#bugMsg') ? $('#bugMsg').value : '';
  const byId = Object.fromEntries(d.rows.map((m) => [m.id, m]));
  const name = (m) => (m.created_by === S.user.id ? 'You' : m.author || 'Tester');
  const list = d.rows.map((m) => {
    const mine = m.created_by === S.user.id, u = m.image_path ? d.urls[m.image_path] : null;
    const r = m.reply_to && byId[m.reply_to];
    const q = r ? `<div class="quote">${esc(name(r))}: ${esc((r.body || 'Screenshot').slice(0, 80))}</div>` : '';
    const img = m.image_path ? (u ? `<img class="bugimg zoomable" src="${esc(u)}" data-k="${esc(m.image_path)}" alt="Screenshot">` : '<p class="small muted">Screenshot unavailable</p>') : '';
    const act = `<button class="tiny" data-act="reply-to:${m.id}" data-who="${esc(name(m))}">Reply</button>` + (mine ? (m.body ? `<button class="tiny" data-act="bug-edit:${m.id}">Edit</button>` : '') + `<button class="tiny" data-act="bug-del:${m.id}">Delete</button>` : S.admin ? `<button class="tiny" data-act="bug-del:${m.id}">Remove (moderator)</button>` : '');
    return `<div class="bub${mine ? ' me' : ''}${String(m.id) === S.jump ? ' flash' : ''}" data-mid="${esc(m.id)}"><div class="who">${esc(name(m))} · ${ago(m.created_at)}${m.edited_at ? ' · edited' : ''}</div>${q}${img}${m.body ? `<p>${esc(m.body)}</p>` : ''}${act}</div>`;
  }).join('');
  const pin = LIVE ? `<div class="pinfb"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M16 3l5 5-2 1-3 3 1 5-1 1-4-4-5 5-1-1 5-5-4-4 1-1 5 1 3-3z"/></svg><span class="grow"><b>Tell us how it went</b><br><span class="small muted">Pinned · a short form, about 3 minutes</span></span><button class="btn sm" data-act="feedback">Open form</button></div>` : '';
  const body = pin + '<p class="small muted chatnote">Found a bug or something confusing? Tell us and add a screenshot. Every tester and the team can see this chat, so please hide anything private.</p>' + (list || '<p class="small muted" style="text-align:center">Nothing yet. Be the first.</p>');
  const live = S.chatShown === 'bugs' && $('#sheet').classList.contains('on') && !!$('#bugMsg');
  if (live) updateChatList(body, toEnd); else openSheet(`${chatHead('Tester chat', 'Report a bug, add a screenshot')}
    <div class="chat">${body}</div>
    <p class="small muted" id="bugFile">${S.bugFile ? 'Screenshot added: ' + esc(S.bugFile.name) : ''}</p>
    ${replyBarHTML()}
    <div class="composer"><button class="btn ghost" data-act="bug-attach" aria-label="Add a screenshot">${ic('plus')}</button><textarea id="bugMsg" class="grow-in" rows="1" maxlength="2000" placeholder="What happened?" aria-label="Message"></textarea><button class="btn" data-act="bug-send">Send</button></div>
    <input type="file" id="bugPick" accept="image/*" hidden>`);
  const inp = $('#bugMsg'); if (inp && draft) { inp.value = draft; growIn(inp); }
  S.bugSig = d.rows.map((m) => m.id).join(',');
  if (!live) { chatToEndSoon(); S.chatShown = 'bugs'; }
}
async function shrinkImage(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob((b) => res(b), 'image/jpeg', 0.82));
}
document.addEventListener('change', (e) => {
  if (!e.target || e.target.id !== 'bugPick') return;
  S.bugFile = (e.target.files && e.target.files[0]) || null;
  const f = $('#bugFile'); if (f) f.textContent = S.bugFile ? 'Screenshot added: ' + S.bugFile.name : '';
});
document.addEventListener('change', (e) => {
  if (!e.target || e.target.id !== 'thPick') return;
  let f = (e.target.files && e.target.files[0]) || null;
  if (f && /^video\//.test(f.type) && f.size > TOPIC_MAX) { toast('That video is over 50 MB. Try a shorter one.', 'alert'); f = null; e.target.value = ''; }
  S.thFile = f;
  const l = $('#thFile'); if (l) l.textContent = f ? (/^video\//.test(f.type) ? 'Video added: ' : 'Photo added: ') + f.name : '';
});

/* ---------------- render ---------------- */
function applyMode() {
  document.body.classList.toggle('night', S.mode === 'night');
  document.querySelector('meta[name="theme-color"]').setAttribute('content', S.mode === 'night' ? '#121022' : '#F7F5F2');
}
function render() {
  if (!S.user) return;
  applyMode(); destroyMaps();
  if (!S.pushTried) { S.pushTried = true; pushEnable().then((ok) => { if (ok !== S.pushOk) { S.pushOk = ok; if (S.tab === 'me') render(); } }); }
  if (S.mode === 'night' && shareRule('night') && S.gid && S.watchId == null && !S.nightShared) { S.nightShared = true; startSharing(true); }
  const m = $('#main');
  document.body.classList.toggle('homefull', S.tab === 'home');
  m.innerHTML = S.tab === 'home' ? (homeScreen()) : S.tab === 'places' ? placesScreen() : S.tab === 'sisterhood' ? sisterhoodScreen() : meScreen();
  renderTabs();
  if (S.tab === 'home' && $('#groupMap')) { mountMap('group', $('#groupMap')); updateGroupMap(); }
  if (S.tab === 'home' && !LIVE && window.sisNearbyHome) window.sisNearbyHome.mount();
  if (S.tab === 'home' && $('#aroundMap')) hzMount();
  if (S.tab === 'places') {
    mountMap('places', $('#placesMap'), true); updatePlacesMap();
    $('#q').oninput = (e) => { S.q = e.target.value; $('#placeList').innerHTML = placeListHTML(); updatePlacesMap(); };
  }
  bindSOS();
}
function renderTabs() {
  const t = $('#tabs'), alert = alertsList().length > 0;
  if (!t.querySelector('.tab-sos')) {
    const tab = (k, i, l) => `<button data-tab="${k}" data-act="tab:${k}">${ic(i)}${l}</button>`;
    t.innerHTML = tab('home', 'home', 'Home') + tab('places', 'pin', 'Places') +
      '<button class="tab-sos" id="sos" aria-label="Hold for 2 seconds to send SOS"><span class="sos-core"><span class="fill" id="sosFill"></span><b>SOS</b></span></button>' +
      tab('sisterhood', 'users', 'Community') + tab('me', 'user', 'Me');
    bindSOS();
  }
  t.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === S.tab));
  const home = t.querySelector('[data-tab="home"]'), badge = home.querySelector('.badge');
  if (alert && !badge) home.insertAdjacentHTML('beforeend', '<span class="badge"></span>');
  else if (!alert && badge) badge.remove();
  updateBadges();
}
function refreshLive() {
  if (S.tab !== 'home') { renderTabs(); return; }
  const b = $('#banners'); if (b) b.innerHTML = bannersHTML();
  const ml = $('#memberList'); if (ml) ml.innerHTML = membersHTML();
  const mc = $('#myCard'); if (mc && !mc.contains(document.activeElement)) mc.innerHTML = myCardHTML();
  const so = $('#sosOver'); if (so) so.innerHTML = sosOverHTML();
  const sh = $('#shareBtn'); if (sh) sh.innerHTML = ic('locate') + (myRow()?.sharing ? 'Stop sharing' : 'Share location');
  updateGroupMap(); renderTabs();
}
async function go(tab) {
  S.tab = tab; render(); $('#main').scrollTop = 0;
  if (tab === 'places' && !(S.places.length && Date.now() - (S.placesAt || 0) < 60000)) await loadPlaces();
  if (tab === 'sisterhood') await loadSisterhood();
}

/* ---------------- data: places & sisterhood ---------------- */
async function loadPlaces() {
  let { data, error } = await sb.from('places').select('*, reviews(id, user_id, author, feel, rating, good, bad, body, created_at)').order('created_at', { ascending: false }).limit(500);
  // until supabase/review-rating.sql has run there is no rating column: load without it
  if (error && /rating/.test(error.message || '')) ({ data, error } = await sb.from('places').select('*, reviews(id, user_id, author, feel, good, bad, body, created_at)').order('created_at', { ascending: false }).limit(500));
  if (error) return fail(error);
  S.places = data || []; S.placesAt = Date.now();
  if (S.tab === 'places') { $('#placeList').innerHTML = placeListHTML(); updatePlacesMap(); }
}
/* people I blocked: their topics, replies and event messages are hidden from me */
async function loadBlocks() {
  if (!LIVE) { S.blocked = S.blocked || []; return; }
  const r = await sb.rpc('my_blocks'); S.blocked = r.error ? (S.blocked || []) : (r.data || []);
}
const isBlocked = (uid) => !!uid && uid !== (S.user && S.user.id) && (S.blocked || []).some((b) => b.user_id === uid);
async function loadSisterhood() {
  const [e, th] = await Promise.all([
    sb.from('events').select('*, event_members(user_id, name)').order('starts_at').limit(100),
    sb.from('threads').select('*, thread_replies(id, created_by)').order('last_reply_at', { ascending: false }).limit(100)
  ]);
  if (e.error) return fail(e.error);
  if (th.error) return fail(th.error);
  S.events = e.data || []; S.threads = th.data || [];
  const pn = await sb.from('thread_pins').select('thread_id'); S.pins = new Set((pn.data || []).map((x) => x.thread_id));
  const dm = await sb.rpc('my_dms'); S.dms = dm.error ? [] : (dm.data || []);
  if (LIVE && !S.adminChecked) { const a = await sb.rpc('is_admin'); S.admin = a.data === true; S.adminChecked = true; }
  await loadBlocks();
  S.threads = S.threads.filter((t) => !isBlocked(t.created_by));
  if (S.tab === 'sisterhood') render();
  if (S.pendingChat && openChatById(S.pendingChat, S.pendingJump)) { S.pendingChat = null; S.pendingJump = undefined; }
}

/* ---------------- sheets ---------------- */
function groupSheet() {
  openSheet(`${sheetHead('Your circle of trust' + qh('circle'))}
    <p class="small muted">Check-ins, walks home and SOS go to the people in your active circle.</p>
    <button class="btn block" data-act="group-new">${ic('plus')}Create a circle</button>
    <button class="btn ghost block" data-act="group-join">Join with a code</button>`);
}
function newGroupSheet() {
  openSheet(`${sheetHead('Create a circle' + qh('circle'))}
    <div class="field"><label for="gName">Name</label><input id="gName" maxlength="60" value="${esc(S.mode === 'night' ? 'Friday plans' : 'My sisters')}"></div>
    <div class="field"><span class="lab">How long?${qh('circle-time')}</span><div class="pick" id="gHours">
      <button data-act="pick-one" data-v="8">This evening (8 hours)</button><button data-act="pick-one" data-v="24">One day</button><button class="on" data-act="pick-one" data-v="">Keep it (my close circle)</button></div></div>
    <p class="small muted">A temporary circle ends by itself, and location sharing stops with it.</p>
    <button class="btn block" data-act="group-create">${ic('users')}Create and invite</button>`);
}
function joinSheet(code = '') {
  openSheet(`${sheetHead('Join a circle' + qh('join'))}
    <div class="field"><label for="jCode">Invite code</label><input id="jCode" maxlength="9" autocapitalize="characters" autocomplete="off" placeholder="e.g. 7KQ2MXPA" value="${esc(String(code).replace(/[^A-Za-z0-9]/g, '').slice(0, 8).toUpperCase())}" style="text-transform:uppercase;letter-spacing:.15em;font-weight:700"></div>
    <p class="small muted">Only join circles of people you know and trust. Members see your name and phone, and your location whenever you share it.</p>
    <button class="btn block" data-act="group-join-go">Join</button>`);
}
/* one circle: who is in it, make it active, invite, leave; the creator can rename, delete and remove people */
async function circleSheet(id) {
  const g = S.groups.find((x) => x.id === id); if (!g) return;
  const { data, error } = await sb.from('group_members').select('user_id, name, status, sos, walk_deadline').eq('group_id', id);
  if (error) return fail(error);
  const me = S.user.id, owner = g.created_by === me;
  const rows = (data || []).slice().sort((a, b) => (a.user_id === me ? -1 : b.user_id === me ? 1 : (a.name || '').localeCompare(b.name || '')));
  const people = rows.map((m) => `<div class="item"><span class="grow"><span class="t">${esc(m.name)}${m.user_id === me ? ' (you)' : ''}</span>${m.user_id === g.created_by ? '<br><span class="s">Created this circle</span>' : ''}</span>${statusPill(m)}${owner && m.user_id !== me ? `<button class="btn sm ghost" data-act="circle-kick:${m.user_id}" data-gid="${g.id}">Remove</button>` : ''}</div>`).join('');
  const n = rows.length;
  openSheet(`${sheetHead(esc(g.name))}
    <p class="small muted">${n} ${n === 1 ? 'sister' : 'sisters'}${g.ends_at ? ' · ends ' + new Date(g.ends_at).toLocaleString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' }) : ''}</p>
    ${g.id === S.gid ? `<p class="small"><span class="pill acc">Active</span> Your shared location and SOS go to this circle.${qh('active')}</p>` : `<button class="btn block" data-act="circle-active:${g.id}">Make active</button><p class="small muted">Your shared location and SOS go to your active circle.${qh('active')}</p>`}
    <div class="list" style="flex-shrink:0">${people}</div>
    <div class="row"><button class="btn ghost" style="flex:1" data-act="circle-invite:${g.id}">${ic('link')}Invite</button><button class="btn ghost" style="flex:1" data-act="circle-leave-one:${g.id}">Leave</button></div>
    ${owner ? `<div class="stack"><h3>You created this circle</h3>
      <div class="field"><label for="cName">Name</label><input id="cName" maxlength="60" value="${esc(g.name)}"></div>
      <button class="btn ghost block" data-act="circle-rename:${g.id}">Save name</button>
      <button class="btn danger block" data-act="circle-delete:${g.id}">Delete circle</button></div>` : ''}`);
}
function inviteSheet(g0) {
  const g = g0 || S.group;
  if (!g) return;
  S.inviteG = g;
  const inv = S.circleInv && S.circleInv.gid === g.id ? S.circleInv : null;
  const link = inv ? `${location.origin}${location.pathname}?join=${inv.code}` : '';
  openSheet(`${sheetHead('Invite your sisters' + qh('circle-invite'))}
    <p>Every invite is a new link for <b>one</b> person. It works once and ends after 7 days${g.ends_at ? ' or when this circle ends' : ''}, so a forwarded link can't let a stranger into <b>${esc(g.name)}</b>.</p>
    ${inv ? `<div class="row between" id="codeRow" hidden><span class="codebox">${esc(inv.code)}</span><span class="small muted">her code</span></div>
    <input id="inviteLink" type="hidden" value="${esc(link)}">
    <div class="row"><button class="btn" style="flex:1" data-act="share-link">${ic('link')}Share link</button><button class="btn ghost" style="flex:1" data-act="copy-link">Copy</button></div>
    <div class="row"><button class="btn ghost sm" style="flex:1" data-act="show-code">Show code</button><button class="btn ghost sm" style="flex:1" data-act="circle-invite-new">Invite another sister</button></div>`
    : `<button class="btn block" data-act="circle-invite-new">${ic('link')}Create invite link</button>`}
    <p class="small muted" id="invOpen"></p>`);
  sb.rpc('circle_invites_open', { p_group: g.id }).then(({ data, error }) => {
    const el = $('#invOpen'); if (error || !el || !data || S.inviteG !== g) return;
    el.innerHTML = `${data} ${data === 1 ? 'invite is' : 'invites are'} still waiting. <button class="link" data-act="circle-invite-cancel">Cancel ${data === 1 ? 'it' : 'them'}</button>`;
  });
}
function getHome() { try { return JSON.parse(ls.get('home') || 'null'); } catch (e) { return null; } }
function homeEta() {
  const h = getHome(), me = S.hzMe; if (!h || !me) return null;
  return Math.max(10, Math.min(120, Math.ceil(distM(me, h) * 1.3 / 80 / 5) * 5 + 5));
}
function walkSheet() {
  const eta = homeEta(), opts = [10, 15, 20, 30, 45]; if (eta && !opts.includes(eta)) { opts.push(eta); opts.sort((x, y) => x - y); }
  const def = eta || 15;
  const hint = eta ? `<p class="small">About ${eta - 5} min to your home, plus 5 min to spare.</p>`
    : getHome() ? '<p class="small muted">Tap the target button on the map first and I will suggest the time.</p>'
    : `<button class="btn ghost sm" data-act="home-set">${ic('home')}Set your home to get a time suggestion</button>`;
  openSheet(`${sheetHead('Walk me home' + qh('walk'))}
    <p class="small muted">Your circle sees your live location until you tap "I'm home". If you don't check in on time, Sis asks if you're OK, then alerts them.</p>
    <div class="field"><label for="wTo">Going to</label><input id="wTo" maxlength="80" value="Home"></div>
    ${hint}
    <div class="field"><span class="lab">How long will it take?</span><div class="pick" id="wMin">${opts.map((m) => `<button class="${m === def ? 'on' : ''}" data-act="pick-one" data-v="${m}">${m} min</button>`).join('')}</div><input id="wMinOther" class="pick-other" type="number" min="1" max="180" inputmode="numeric" placeholder="Other, in minutes (up to 180)" style="margin-top:8px"></div>
    <p class="small muted">When the time is up, sis. sends you a reminder to tap "I'm home".</p>
    <button class="btn block" data-act="walk-go">${ic('nav')}Start walking</button>`);
}
function arrivedSheet() {
  openSheet(`${sheetHead("I've arrived")}
    <div class="field"><label for="aPlace">Where are you?</label><input id="aPlace" maxlength="100" placeholder="e.g. Office, Rotermann"></div>
    <label class="row small"><input type="checkbox" id="aLoc" checked> Share my location once</label>
    <button class="btn safe block" data-act="arrived-go">${ic('check')}Tell my circle</button>`);
}
function dateSheet() {
  const t = new Date(Date.now() + 2 * 3600e3); const hh = String(t.getHours()).padStart(2, '0'), mm = String(Math.floor(t.getMinutes() / 5) * 5).padStart(2, '0');
  openSheet(`${sheetHead('Date check-in' + qh('date'))}
    <p class="small muted">Only your circle sees this. If you don't tap "I'm OK" by the time you set, they get an alert.</p>
    <div class="field"><label for="dWho">Who are you meeting?</label><input id="dWho" maxlength="40" placeholder="First name"></div>
    <div class="field"><label for="dWhere">Where?</label><input id="dWhere" maxlength="60" placeholder="Place"></div>
    <div class="field"><label for="dTime">Check on me at</label><input id="dTime" type="time" value="${hh}:${mm}"></div>
    <label class="row small"><input type="checkbox" id="dLoc"> Share my live location too</label>
    <button class="btn block" data-act="date-go">${ic('heart')}Start check-in</button>`);
}
function rideSheet() {
  openSheet(`${sheetHead('Share my ride' + qh('ride'))}
    <div class="field"><span class="lab">Got a Bolt ride? Paste the message here (optional)</span><textarea id="rBolt" rows="3" placeholder="Paste Bolt's &quot;follow my ride&quot; message" style="width:100%;padding:11px;border-radius:11px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit"></textarea><p class="small muted" id="rBoltMsg">In Bolt, tap Share ride status and copy the message. sis. reads the car, the time, the place and the link.</p></div>
    <div class="field"><label for="rPlate">Car plate (optional)</label><input id="rPlate" maxlength="12" placeholder="512 BKT" style="text-transform:uppercase"></div>
    <div class="field"><label for="rFrom">From, a name for your circle (optional)</label><input id="rFrom" maxlength="60" placeholder="Kuu Bar"></div>
    <div class="field"><label for="rTo">Going to, a name for your circle (optional)</label><input id="rTo" maxlength="60" value="Home"></div>
    <div class="field"><span class="lab">Pick the destination on the map (optional)</span><div class="map" id="rideMap" style="height:170px"></div><p class="small muted" id="rideEst">Tap the map to get a rough time. You can change it.</p></div>
    <p class="small muted">The map sets the time. The names are just for your circle. Fill in only what you want, the ride time is enough.</p>
    <div class="field"><span class="lab">Ride time</span><div class="pick" id="rMin">${[10, 15, 20, 30, 45].map((m) => `<button class="${m === 20 ? 'on' : ''}" data-act="pick-one" data-v="${m}">${m} min</button>`).join('')}</div><input id="rMinOther" type="number" min="1" max="90" inputmode="numeric" placeholder="Other, in minutes (up to 90)" style="margin-top:8px"></div>
    <button class="btn block" data-act="ride-go">${ic('car')}Share ride with my circle</button>`);
  S.rideDest = null; S.rideFrom = null; S.rideTouched = false; S.rideLink = null;
  const bt = $('#rBolt');
  if (bt) bt.addEventListener('input', () => {
    const r = boltParse(bt.value), msg = $('#rBoltMsg'); S.rideLink = r ? r.link : null;
    if (!r) { if (msg) msg.textContent = bt.value.trim() ? 'I could not find a Bolt ride link in that message.' : 'In Bolt, tap Share ride status and copy the message. sis. reads the car, the time, the place and the link.'; return; }
    if (r.plate) $('#rPlate').value = r.plate;
    if (r.to) $('#rTo').value = r.to;
    if (r.min) { S.rideTouched = true; document.querySelectorAll('#rMin button').forEach((b) => b.classList.remove('on')); $('#rMinOther').value = String(r.min); }
    if (msg) msg.textContent = 'Read it. Please check the details below.';
  });
  setTimeout(rideMapInit, 80);
}
async function rideMapInit() {
  const el = $('#rideMap'); if (!el || !window.L) return;
  if (S.rideMap) { try { S.rideMap.remove(); } catch (e) { /* ignore */ } S.rideMap = null; }
  const map = L.map(el, { zoomControl: false, attributionControl: true }).setView(TALLINN, 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
  el.classList.add('carto'); S.rideMap = map;
  setTimeout(() => { if (S.rideMap === map) map.invalidateSize(); }, 250);
  let pin = null;
  map.on('click', (e) => {
    S.rideDest = { lat: e.latlng.lat, lng: e.latlng.lng };
    if (pin) pin.setLatLng(e.latlng); else pin = L.circleMarker(e.latlng, { radius: 9, color: '#fff', weight: 2, fillColor: '#B39BFF', fillOpacity: 1 }).addTo(map);
    rideEstimate();
  });
  const other = $('#rMinOther');
  if (other) other.addEventListener('input', () => { S.rideTouched = true; document.querySelectorAll('#rMin button').forEach((b) => b.classList.remove('on')); });
  const p = await locateOnce();
  if (!p || S.rideMap !== map) return;
  S.rideFrom = p; map.setView([p.lat, p.lng], 14);
  L.circleMarker([p.lat, p.lng], { radius: 7, color: '#fff', weight: 2, fillColor: '#6FD3A5', fillOpacity: 1 }).addTo(map);
  rideEstimate();
}
function rideEstimate() {
  const d = S.rideDest, f = S.rideFrom, out = $('#rideEst'); if (!out || !d) return;
  if (!f) { out.textContent = 'Pin set. Allow your location to get a rough time, or choose the time yourself.'; return; }
  const km = distM(f, d) / 1000, min = Math.max(5, Math.min(90, Math.round(km / 25 * 60 + 3)));
  out.innerHTML = `About ${km.toFixed(1)} km, roughly <b>${min} min</b>. You can change it below.`;
  if (S.rideTouched) return;
  const near = [10, 15, 20, 30, 45].find((m) => m >= min), other = $('#rMinOther');
  document.querySelectorAll('#rMin button').forEach((b) => b.classList.toggle('on', near != null && +b.dataset.v === near));
  if (other) other.value = near == null ? String(min) : '';
}
function placeSheet(id) {
  const p = S.places.find((x) => x.id === id); if (!p) return;
  const s = placeScore(p), [k, lab] = placeLevel(s), [g, b] = tagCounts(p), max = Math.max(1, ...Object.values(g), ...Object.values(b));
  const reviews = [...(p.reviews || [])].sort((a, c) => new Date(c.created_at) - new Date(a.created_at));
  const mine = reviews.find((r) => r.user_id === S.user.id);
  openSheet(`<div class="row between"><div class="grow"><h2 style="font-size:22px">${esc(p.name)}</h2><p class="small muted">${esc([p.kind, p.area].filter(Boolean).join(' · ') || 'Tallinn')}</p></div><button class="btn ghost sm" data-act="close" aria-label="Close">${ic('x')}</button></div>
    <div class="row"><span class="score" style="color:var(--${k === 'plain' ? 'muted' : k});font-size:34px">${s == null ? '–' : s.toFixed(1)}</span><span><span class="pill ${k}">${lab}</span><br><span class="small muted">${reviews.length} safety notes from women</span></span></div>
    ${Object.keys(g).length + Object.keys(b).length ? `<div class="stack">${Object.entries(g).sort((a, c) => c[1] - a[1]).map(([t, n]) => `<div class="bar"><span>${esc(t)}</span><b>${n}</b><span class="track"><i style="width:${100 * n / max}%"></i></span></div>`).join('')}
    ${Object.entries(b).sort((a, c) => c[1] - a[1]).map(([t, n]) => `<div class="bar"><span>${esc(t)}</span><b>${n}</b><span class="track"><i class="neg" style="width:${100 * n / max}%"></i></span></div>`).join('')}</div>` : ''}
    ${reviews.length ? `<h3>What women say</h3>${reviews.map((r) => `<div class="review"><div class="row" style="margin-bottom:6px">${avatar(r.author, 'sm')}<b class="grow">${esc(r.author)}</b><span class="pill ${reviewScore(r) >= 4 ? 'safe' : reviewScore(r) === 3 ? 'warn' : 'danger'}">${reviewScore(r)} / 5</span></div>${r.body ? `<p class="small">${esc(r.body)}</p>` : ''}<p class="small muted" style="margin-top:4px">${ago(r.created_at)}</p></div>`).join('')}` : '<p class="muted small">No notes yet. Be the first.</p>'}
    <div class="row"><button class="btn ghost grow" data-act="place-map:${p.id}">${ic('pin')}Show on sis. map</button><a class="btn ghost grow" href="${mapsLink(p.lat, p.lng)}" target="_blank" rel="noopener">${ic('nav')}Google Maps</a></div>
    <button class="btn block" data-act="review:${p.id}">${ic('plus')}${mine ? 'Update my safety note' : 'Add my safety note'}</button>`);
}
function reviewSheet(id) {
  const p = S.places.find((x) => x.id === id); if (!p) return;
  const mine = (p.reviews || []).find((r) => r.user_id === S.user.id);
  S.review = { id, rating: mine ? reviewScore(mine) : null, good: new Set(mine?.good || []), bad: new Set(mine?.bad || []) };
  openSheet(`${sheetHead(`How safe did ${esc(p.name)} feel?`)}
    <div class="field"><div class="feel rate" role="group" aria-label="Your score from 1 to 5">${[1, 2, 3, 4, 5].map((n) => `<button class="${S.review.rating === n ? 'on' : ''}" data-act="rate:${n}" aria-label="${n} out of 5">${n}</button>`).join('')}</div>
      <div class="row between small muted"><span>1 · felt unsafe</span><span>5 · felt very safe</span></div></div>
    <div class="field"><span class="lab">What was good</span><div class="pick">${GOOD_TAGS.map((t) => `<button class="${S.review.good.has(t) ? 'on' : ''}" data-act="rtag-good:${esc(t)}">${esc(t)}</button>`).join('')}</div></div>
    <div class="field"><span class="lab">What to watch out for</span><div class="pick">${BAD_TAGS.map((t) => `<button class="${S.review.bad.has(t) ? 'on' : ''}" data-act="rtag-bad:${esc(t)}">${esc(t)}</button>`).join('')}</div></div>
    <div class="field"><label for="rText">Anything else? (optional)</label><textarea id="rText" rows="3" maxlength="500" placeholder="e.g. Ask for the Angel Shot at the bar">${esc(mine?.body || '')}</textarea></div>
    <p class="small muted">${ic('lock')} Posted with your first name.</p>
    <button class="btn block" data-act="review-save">Post safety note</button>`);
  // closing the editor without posting goes back to the place, not out of it
  if (p) S.sheetBack = () => placeSheet(id);
}
function addPlaceSheet(lat, lng) {
  S.pendingPlace = lat != null ? { lat, lng } : null;
  const d = S.draftPlace || {};
  openSheet(`${sheetHead('Add a place')}
    <div class="field"><label for="pName">Name</label><input id="pName" maxlength="80" placeholder="e.g. a bar, café, street, bus stop" value="${esc(d.name || '')}"></div>
    <div class="row"><div class="field grow"><label for="pKind">Type</label><select id="pKind"><option>Bar</option><option>Café</option><option>Club</option><option>Restaurant</option><option>Street</option><option>Transport</option><option>Hotel</option><option>Other</option></select></div>
      <div class="field grow"><label for="pArea">Area</label><input id="pArea" maxlength="60" placeholder="e.g. Kalamaja" value="${esc(d.area || '')}"></div></div>
    <div class="field"><span class="lab">Where is it?</span>
      <p class="small" id="pWhere">${S.pendingPlace ? `${ic('check')} Spot picked on the map` : 'Not set yet'}</p>
      <div class="row"><button class="btn ghost sm" data-act="place-here">${ic('locate')}I'm here now</button><button class="btn ghost sm" data-act="place-pick">${ic('pin')}Pick on map</button></div></div>
    <button class="btn block" data-act="place-save">Add place</button>`);
  if (d.kind) $('#pKind').value = d.kind;
}
function eventSheet(id) {
  const e = S.events.find((x) => x.id === id); if (!e) return;
  const going = e.event_members || [], mine = going.some((x) => x.user_id === S.user.id), left = eventSpotsLeft(e), own = e.created_by === S.user.id;
  const act = mine ? `<button class="btn ghost block" data-act="event-leave:${e.id}">I can't make it</button>`
    : left === 0 ? '<p class="small muted">This event is full.</p>' : `<button class="btn block" data-act="event-join:${e.id}">I'm in</button>`;
  openSheet(`${sheetHead(esc(e.title))}
    <p class="small muted">${EVENT_KINDS[e.kind] || 'Event'} · ${esc(fmtWhen(e.starts_at))}</p>
    ${e.place ? `<p><b>Where:</b> ${esc(e.place)}</p>` : ''}${e.description ? `<p>${esc(e.description)}</p>` : ''}
    <p class="small muted">Organised by ${esc(e.organizer || 'a sister')}</p>
    <div class="stack"><b>${eventCountLine(e)}</b>${going.length ? going.map((m) => `<div class="row">${avatar(m.name)}<span class="grow">${esc(m.name)}</span>${m.user_id !== S.user.id ? `<button class="tiny" data-act="dm-start:${m.user_id}:${esc(m.name)}">Message</button>` : ''}</div>`).join('') : '<p class="small muted">Nobody yet. Be the first.</p>'}</div>
    ${mine ? `<button class="btn block" data-act="event-chat:${e.id}">${ic('users')}Open event chat</button>` : ''}
    ${act}${own ? `<button class="btn ghost block" data-act="event-cancel:${e.id}">Cancel this event</button>` : `<button class="btn ghost sm" data-act="report:event:${e.id}">Report</button>${S.admin ? `<button class="btn ghost sm" data-act="mod-del:event:${e.id}">Remove (moderator)</button>` : ''}`}
    <p class="small muted">Meet in a public place first, and let your Sis circle know where you are going.</p>`);
}
function newEventSheet(kind) {
  const d = new Date(Date.now() + 24 * 3600e3); d.setHours(18, 0, 0, 0);
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  openSheet(`${sheetHead('Create an event')}
    <p class="muted">A walk, a coffee, a day trip. Others can join with one tap.</p>
    <div class="field"><label for="eTitle">What are we doing?</label><input id="eTitle" maxlength="80" placeholder="e.g. Sunday walk in Kadriorg"></div>
    <div class="field"><label for="eWhen">When</label><input id="eWhen" type="datetime-local" value="${local}"></div>
    <div class="field"><label for="ePlace">Where</label><input id="ePlace" maxlength="120" placeholder="A public place, e.g. park entrance"></div>
    <details class="more"><summary>Add details (optional)</summary>
      <div class="field"><label for="eCap">How many spots?</label><input id="eCap" type="number" min="2" max="100" inputmode="numeric" placeholder="Leave empty for no limit"></div>
      <div class="field"><label for="eDesc">Anything else?</label><input id="eDesc" maxlength="300" placeholder="Pace, what to bring, how to find us"></div>
    </details>
    <p class="small muted">Others will see your first name. Please choose a public place.</p>
    <button class="btn block" data-act="event-save">Create plan</button>`);
}
function replyBarHTML() { return `<div class="replybar" id="replyBar"${S.reply || S.edit ? '' : ' hidden'}>${S.edit ? `Editing your message <button data-act="edit-clear" aria-label="Cancel edit">✕</button>` : S.reply ? `Replying to ${esc(S.reply.who)} <button data-act="reply-clear" aria-label="Cancel reply">✕</button>` : ''}</div>`; }
const TOPIC_BUCKET = 'topic-media', TOPIC_MAX = 50 * 1024 * 1024;
function mediaHTML(r, urls) {
  if (!r.media_path) return '';
  const u = urls && urls[r.media_path];
  if (!u) return '<p class="small muted">Photo or video unavailable</p>';
  return /^video\//.test(r.media_type || '') ? `<video class="bugimg" src="${esc(u)}" controls playsinline preload="metadata"></video>`
    : `<img class="bugimg zoomable" src="${esc(u)}" alt="Photo">`;
}
function threadSheet(th, replies, toEnd, urls) {
  chatPut(th.id, { s: Date.now() }); if (S.unr && S.unr[th.id]) { delete S.unr[th.id]; updateBadges(); }
  const own = th.created_by === S.user.id, byId = Object.fromEntries(replies.map((r) => [r.id, r]));
  const tiny = (act, label, who) => `<button class="tiny" data-act="${esc(act)}"${who ? ` data-who="${esc(who)}"` : ''}>${label}</button>`;
  const mod = (kind, id) => (S.admin ? tiny(`mod-del:${kind}:${id}`, 'Remove (moderator)') : '');
  const person = (uid, who) => (LIVE && uid ? tiny(`report:user:${uid}`, 'Report person') + tiny(`person-block:${uid}`, 'Block', who) : '');
  const bubble = (who, text, ts, mine, actions, quote, mid, ed) => `<div class="bub${mine ? ' me' : ''}${mid && String(mid) === S.jump ? ' flash' : ''}"${mid ? ` data-mid="${esc(mid)}"` : ''}><div class="who">${esc(who)} · ${ago(ts)}${ed ? ' · edited' : ''}</div>${quote || ''}${text ? `<p>${esc(text)}</p>` : ''}${actions}</div>`;
  const first = bubble(th.author, th.body, th.created_at, own, own ? tiny(`thread-del:${th.id}`, 'Delete') : tiny(`report:thread:${th.id}`, 'Report') + tiny(`dm-start:${th.created_by}:${th.author}`, 'Message') + person(th.created_by, th.author) + mod('thread', th.id));
  const priv = !!th.members;
  const list = replies.map((r) => bubble(r.author, r.body, r.created_at, r.created_by === S.user.id,
    tiny(`reply-to:${r.id}`, 'Reply', r.author) + (r.created_by === S.user.id ? (r.body ? tiny(`reply-edit:${r.id}`, 'Edit') : '') + tiny(`reply-del:${r.id}:${th.id}`, 'Delete') : tiny(`report:reply:${r.id}`, 'Report') + tiny(`dm-start:${r.created_by}:${r.author}`, 'Message') + person(r.created_by, r.author) + mod('reply', r.id)),
    (r.reply_to && byId[r.reply_to] ? `<div class="quote">${esc(byId[r.reply_to].author)}: ${esc((byId[r.reply_to].body || (byId[r.reply_to].media_path ? 'Photo or video' : '')).slice(0, 80))}</div>` : '') + mediaHTML(r, urls), r.id, r.edited_at)).join('');
  const note = priv ? 'Private topic: only its members see it. You can send photos and videos.' : "Please don't share names, photos or details that identify other people.";
  S.thFile = null;
  openSheet(`${chatHead(esc(th.title), priv ? 'Private' : '', th.author)}
    <div class="chat"><p class="small muted chatnote">${note}</p>${first}${list || '<p class="small muted" style="text-align:center">No replies yet. Be the first.</p>'}</div>
    ${priv ? '<p class="small muted" id="thFile"></p>' : ''}
    ${replyBarHTML()}
    <div class="composer">${priv ? `<button class="btn ghost" data-act="th-attach" aria-label="Add a photo or video">${ic('plus')}</button>` : ''}<textarea id="thReply" class="grow-in" rows="1" maxlength="2000" placeholder="Write a reply…" aria-label="Your reply"></textarea><button class="btn" data-act="reply-send:${th.id}">Send</button></div>
    ${priv ? '<input type="file" id="thPick" accept="image/*,video/*" hidden>' : ''}`);
  if (toEnd) chatToEndSoon();
}
async function openThread(id, toEnd) {
  S.reply = null; S.edit = null;
  const th = S.threads.find((x) => x.id === id); if (!th) return;
  const r = await sb.from('thread_replies').select('*').eq('thread_id', id).order('created_at'); if (r.error) return fail(r.error);
  const rows = r.data || [], urls = {}, paths = rows.map((x) => x.media_path).filter(Boolean);
  if (paths.length) { const s = await sb.storage.from(TOPIC_BUCKET).createSignedUrls(paths, 3600); (s.data || []).forEach((x) => { if (x && x.signedUrl) urls[x.path] = x.signedUrl; }); }
  S.thRows = rows;
  threadSheet(th, rows.filter((x) => !isBlocked(x.created_by)), toEnd, urls);
}
async function fetchChat(c) {
  const r = c.kind === 'dm' ? await sb.from('dm_messages').select('*').eq('dm_id', c.id).order('created_at').limit(300)
    : await sb.from('event_messages').select('*').eq('event_id', c.id).order('created_at').limit(300);
  if (r.error) { fail(r.error); return null; }
  const cut = chatSt(c.id).d, data = (r.data || []).filter((m) => c.kind === 'dm' || !isBlocked(m.created_by));
  return cut ? data.filter((m) => new Date(m.created_at).getTime() > cut) : data;
}
/* chat inputs grow with the text, up to the CSS max-height, then scroll */
const TOUCH_KB = window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches;
function growIn(el) {
  if (!el) return; el.style.height = 'auto';
  const max = parseFloat(getComputedStyle(el).maxHeight) || 160, h = el.scrollHeight + 2;
  el.style.height = Math.min(h, max) + 'px'; el.style.overflowY = h > max ? 'auto' : 'hidden';
}
function chatToEnd() {
  const el = $('#sheet .chat'); if (!el) return;
  // after a tap on a notification: keep the tapped message in view instead of the newest one
  const j = S.jump && el.querySelector(`[data-mid="${CSS.escape(S.jump)}"]`);
  if (j) { el.scrollTop = Math.max(0, j.offsetTop - el.offsetTop - el.clientHeight / 3); return; }
  el.scrollTop = el.scrollHeight;
}
function setJump(mid) { S.jump = mid ? String(mid) : null; clearTimeout(S.jumpT); if (mid) S.jumpT = setTimeout(() => { S.jump = null; }, 6000); }
/* a freshly opened chat settles after the sheet slides in and screenshots load, so keep it at the newest message for a moment */
function chatToEndSoon() {
  chatToEnd(); requestAnimationFrame(chatToEnd); setTimeout(chatToEnd, 150); setTimeout(chatToEnd, 450);
  const el = $('#sheet .chat'); if (!el) return;
  const t0 = Date.now(); let moved = false;
  el.addEventListener('touchstart', () => { moved = true; }, { passive: true, once: true });
  el.addEventListener('load', () => { if (!moved && Date.now() - t0 < 4000) chatToEnd(); }, true);
}
function updateChatList(html, toEnd) {
  const el = $('#sheet .chat'); if (!el) return;
  const top = el.scrollTop, near = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  // keep screenshots that are already loaded: a fresh signed URL would reload them and make the chat jump
  const old = {}; el.querySelectorAll('img[data-k]').forEach((i) => { if (i.complete && i.naturalHeight) old[i.dataset.k] = i.closest('a') || i; });
  el.innerHTML = html;
  el.querySelectorAll('img[data-k]').forEach((i) => { const o = old[i.dataset.k], a = i.closest('a'); if (!o) return; if (a && o.tagName === 'A') o.href = a.href; (a || i).replaceWith(o); });
  // at (or near) the newest message, or after your own send or delete: stay at the newest message
  if (toEnd || near) chatToEndSoon(); else el.scrollTop = top;
  const rb = $('#replyBar'); if (rb) rb.outerHTML = replyBarHTML();
}
function renderChat(msgs, toEnd) {
  const c = S.chat; c.n = msgs.length; chatPut(c.id, { s: Date.now() }); if (S.unr && S.unr[c.id]) { delete S.unr[c.id]; updateBadges(); }
  const byId = Object.fromEntries(msgs.map((m) => [m.id, m]));
  S.chatMsgs = byId;
  const tiny = (act, label, who) => `<button class="tiny" data-act="${esc(act)}"${who ? ` data-who="${esc(who)}"` : ''}>${label}</button>`;
  const list = msgs.map((m) => {
    const mine = m.created_by === S.user.id, who = c.kind === 'dm' ? (mine ? 'You' : c.title) : (m.author || 'Sister');
    const q = m.reply_to && byId[m.reply_to] ? `<div class="quote">${esc(c.kind === 'dm' ? (byId[m.reply_to].created_by === S.user.id ? 'You' : c.title) : (byId[m.reply_to].author || 'Sister'))}: ${esc(byId[m.reply_to].body.slice(0, 80))}</div>` : '';
    let acts = tiny(`reply-to:${m.id}`, 'Reply', who);
    if (mine) acts += tiny(`chat-edit:${m.id}`, 'Edit') + tiny(`chat-del:${m.id}`, 'Delete');
    else { acts += tiny(`report:${c.kind === 'dm' ? 'dm_msg' : 'event_msg'}:${m.id}`, 'Report'); if (c.kind === 'event') acts += tiny(`dm-start:${m.created_by}:${who}`, 'Message') + (LIVE ? tiny(`report:user:${m.created_by}`, 'Report person') + tiny(`person-block:${m.created_by}`, 'Block', who) : ''); if (S.admin && c.kind === 'event') acts += tiny(`mod-del:event_msg:${m.id}`, 'Remove (moderator)'); }
    return `<div class="bub${mine ? ' me' : ''}${String(m.id) === S.jump ? ' flash' : ''}" data-mid="${esc(m.id)}"><div class="who">${esc(who)} · ${ago(m.created_at)}${m.edited_at ? ' · edited' : ''}</div>${q}<p>${esc(m.body)}</p>${acts}</div>`;
  }).join('');
  const draft = $('#chatMsg') ? $('#chatMsg').value : '';
  const body = '<p class="small muted chatnote">No links, @handles or phone numbers here. Stay safe and keep chatting in sis. Hold a message to reply, edit or delete it.</p>' + (list || '<p class="small muted" style="text-align:center">No messages yet. Say hello.</p>');
  const live = S.chatShown === c.id && $('#sheet').classList.contains('on') && !!$('#chatMsg');
  if (live) updateChatList(body, toEnd); else openSheet(`${chatHead(esc(c.title), esc(c.sub || ''), c.kind === 'dm' ? c.title : '', c.kind === 'dm' ? `<button class="btn ghost sm" data-act="report:user:${c.other}">Report</button><button class="btn ghost sm" data-act="dm-block:${c.other}">Block</button>` : '')}
    <div class="chat">${body}</div>
    ${replyBarHTML()}
    <div class="composer"><textarea id="chatMsg" class="grow-in" rows="1" maxlength="2000" placeholder="Write a message…" aria-label="Your message"></textarea><button class="btn" data-act="chat-send">Send</button></div>`);
  if (!live) { if (draft) { $('#chatMsg').value = draft; growIn($('#chatMsg')); } chatToEndSoon(); S.chatShown = c.id; }
  clearInterval(S.chatT);
  S.chatT = setInterval(async () => {
    if (!$('#chatMsg') || !S.chat) return clearInterval(S.chatT);
    if (document.hidden) return;
    const c = S.chat, tbl = c.kind === 'dm' ? 'dm_messages' : 'event_messages', col = c.kind === 'dm' ? 'dm_id' : 'event_id';
    const h = await sb.from(tbl).select('created_at').eq(col, c.id).order('created_at', { ascending: false }).limit(1);
    if (h.error || S.chat !== c) return;
    const sig = h.data && h.data[0] ? h.data[0].created_at : '';
    if (!sig && c.n > 0 && c.kind === 'dm') { const th = await sb.from('dm_threads').select('id').eq('id', c.id).maybeSingle(); if (!th.error && !th.data && S.chat === c) { closeSheet(); await refreshDms(); render(); toast('This chat was deleted', 'check'); } return; }
    if (sig === c.sig) return;
    const m2 = await fetchChat(c);
    if (m2 && S.chat === c) { c.sig = sig; if (m2.length !== c.n) renderChat(m2, true); }
  }, 6000);
}
async function openChat(c) { S.reply = null; S.edit = null; S.chat = c; const msgs = await fetchChat(c); if (msgs) renderChat(msgs, true); }
function reportSheet(kind, id) {
  openSheet(`${sheetHead(kind === 'user' ? 'Report this person' : 'Report')}
    <p class="small muted">${kind === 'user' ? 'Tell us what she did. If you feel unsafe, you can also block her.' : 'Tell us what is wrong.'} Only the sis. team sees your report, and the author is not told who reported.</p>
    <div class="field"><label for="repReason">Reason</label><select id="repReason"><option value="inappropriate">Inappropriate</option><option value="threats">Threats or harassment</option><option value="personal">Shares personal information</option><option value="spam">Spam</option><option value="other">Something else</option></select></div>
    <div class="field"><label for="repNote">Note (optional)</label><input id="repNote" maxlength="200"></div>
    <button class="btn block" data-act="report-send:${kind}:${id}">Send report</button>`);
}
async function blockedSheet() {
  await loadBlocks();
  const rows = S.blocked || [];
  openSheet(`${sheetHead('Blocked people')}
    <p class="small muted">You don't see their topics, replies or event messages, and you can't message each other. They are not told.</p>
    ${rows.length ? `<div class="list">${rows.map((b) => `<div class="item"><span class="grow"><span class="t">${esc(b.name)}</span></span><button class="btn ghost sm" data-act="unblock:${esc(b.user_id)}">Unblock</button></div>`).join('')}</div>` : '<p class="muted">You haven\'t blocked anyone.</p>'}`);
}
const KIND_LABEL = { thread: 'Topic', reply: 'Reply in a topic', event: 'Event', event_msg: 'Event chat message', dm_msg: 'Private message', hazard: 'Map report', user: 'Person' };
async function modSheet() {
  openSheet(`${sheetHead('Reports')}<p class="muted">Loading…</p>`);
  const { data, error } = await sb.rpc('admin_reports', { p_all: false });
  if (error) { closeSheet(); return fail(error); }
  const rows = S.modRows = data || [];
  const card = (r, i) => {
    const who = r.target_user ? `${esc(r.target_name || 'Unknown')}${r.paused ? ' · paused' : ''}${r.warnings ? ` · ${r.warnings} warning${r.warnings > 1 ? 's' : ''} before` : ' · no warnings before'}` : 'Author already deleted';
    const b = (what, label, cls = 'ghost') => `<button class="btn ${cls} sm" data-act="mod-act:${what}:${i}">${label}</button>`;
    return `<div class="card stack" style="gap:8px">
      <p class="small"><span class="pill acc">${esc(KIND_LABEL[r.kind] || r.kind)}</span> ${esc(r.reason || '')} · ${r.reporters > 1 ? `${r.reporters} reports` : '1 report'} · ${ago(r.created_at)}</p>
      ${r.target_text ? `<p class="quote">${esc(r.target_text)}</p>` : r.kind === 'user' ? '' : '<p class="small muted">Already deleted</p>'}
      ${r.note ? `<p class="small muted">Note: ${esc(r.note)}</p>` : ''}
      <p class="small"><b>Author:</b> ${who}</p>
      ${r.target_user ? `<div class="field"><label for="modWhy${i}">Reason she will see (for a warning or pause)</label><input id="modWhy${i}" maxlength="500" placeholder="e.g. Sharing another woman's address"></div>` : ''}
      <div class="row" style="flex-wrap:wrap;gap:6px">${b('dismiss', 'Nothing wrong')}${r.kind !== 'user' && r.target_text ? b('remove', 'Remove it') : ''}${r.target_user ? b('warn', 'Warn') + b('pause', 'Pause 7 days') + b('ban', 'Pause until lifted', 'danger') + (r.paused ? b('del', 'Delete account', 'danger') : '') : ''}</div>
    </div>`;
  };
  openSheet(`${sheetHead('Reports')}
    <p class="small muted">Warn first. Pause for serious or repeated breaches. She sees the reason you write and how to appeal. Delete an account only after it is paused.</p>
    ${rows.length ? rows.map(card).join('') : '<p class="muted">No open reports. 💜</p>'}
    <button class="btn ghost block" data-act="mod-paused">Paused accounts</button>`);
}
async function pausedSheet() {
  const { data, error } = await sb.rpc('admin_paused'); if (error) return fail(error);
  const rows = data || [];
  openSheet(`${sheetHead('Paused accounts')}
    ${rows.length ? `<div class="list">${rows.map((p) => `<div class="item"><span class="grow"><span class="t">${esc(p.name || 'Unknown')}</span><br><span class="s">${esc(p.reason)} · ${p.until ? 'until ' + esc(fmtDay(p.until)) : 'until lifted'}</span></span><button class="btn ghost sm" data-act="mod-lift:${esc(p.user_id)}">Lift</button></div>`).join('')}</div>` : '<p class="muted">Nobody is paused.</p>'}
    <button class="btn ghost block" data-act="mod-open">Back to reports</button>`);
}
function newThreadSheet() {
  const ex = ['How do you get home safely after dark?', 'New here: where do you meet people?', 'Tips for travelling solo?'];
  openSheet(`${sheetHead('Start a conversation')}
    <div class="field"><label for="thTitle">What would you like to ask or share?</label><input id="thTitle" maxlength="100" placeholder="Type here, or tap an idea below"></div>
    <div class="ideas">${ex.map((x) => `<button data-act="thread-example" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    <details class="more"><summary>Add more details (optional)</summary>
      <div class="field"><input id="thBody" maxlength="1000" placeholder="Tell us a bit more" aria-label="More details"></div>
    </details>
    <p class="small muted">Others will see your first name. Please don't share names, photos or details that identify other people.</p>
    <button class="btn block" data-act="thread-save">Post</button>`);
}
function profileSheet() {
  openSheet(`${sheetHead('Edit profile')}
    <div class="field"><label for="eName">First name</label><input id="eName" maxlength="40" value="${esc(S.name)}"></div>
    <div class="field"><label for="ePhone">Phone (optional)</label><input id="ePhone" type="tel" maxlength="30" value="${esc(S.phone)}"></div>
    <button class="btn block" data-act="profile-save">Save</button>`);
}
/* ---------------- first-run tour: short tips that point at the real buttons ---------------- */
const TOUR = [
  { tab: 'me', sel: '[data-act^="circle-open:"]', pick: (els) => els.find((e) => /beta testers/i.test(e.textContent)) || els[0], t: 'Tap a circle to open it',
    p: ['See who is in it and how they are: out, on the way or home. Invite sisters with a link.', '<b>Active</b> is the circle that gets your shared location and SOS. You are already in <b>Beta testers</b> with everyone in the test.'] },
  { tab: 'me', sel: '[data-act="notify"]', t: 'Turn on alerts', btn: ['Turn on alerts', 'tour-notify'], alt: 'Not now',
    p: ['So you know when a sister sends SOS, needs you, or writes to you.', '<b>On iPhone</b> alerts work only from the Home Screen: Share → Add to Home Screen, then open sis. from there.'] },
  { tab: 'me', sel: '[data-act="share"]', t: 'You choose who sees where you are',
    p: ['Your location goes only to your <b>active circle</b>, and only while sharing is on.', 'With the Walk me home switch on, your location is shared until you tap <b>I’m home</b>. SOS always shares it. When you tap I’m home, your location is deleted.'] },
  { tab: 'sisterhood', seg: 'chats', sel: '[data-act="dm-new"]', t: 'Message a sister privately',
    p: ['Tap <b>New chat</b> and pick someone from your circle, or find a sister by name.', 'In an event chat, hold someone’s message and tap <b>Message</b>.', 'Swipe a chat to the left to pin, archive or delete it.'] },
  { tab: 'sisterhood', seg: 'chats', sel: '.cmain[data-act="bug-open"]', t: 'Tester chat',
    p: ['It is always at the top of your chats. Something broken or confusing? Tell us here and tap <b>+</b> to add a screenshot.', 'Swipe a message to the left to reply. Hold it to reply, edit or delete.'] },
  { tab: 'home', sel: '#sos .sos-core', t: 'Hold SOS for 2 seconds',
    p: ['Your active circle gets an alert and sees where you are. Then you can call 112 or start a fake call.', '<b>Walking home?</b> Tap Walk me home and set a time. Tap I’m home when you arrive, or your circle gets an alert.'] },
  { tab: 'me', sel: '[data-act="feedback"]', t: 'Tell us how it went', done: true,
    p: ['After a few days with sis., fill in a short form, about 3 minutes: your phone, setup, alerts, what you loved and what got in the way.', 'You find it in <b>Me → Send feedback</b> and pinned at the top of the Tester chat. Thank you for testing with us, sis.'] },
];
function tourBox() {
  let box = $('#tour'); if (box) return box;
  box = document.createElement('div'); box.id = 'tour'; document.body.appendChild(box); return box;
}
function tourWelcome() {
  closeSheet();
  const row = (t) => `<li>${ic('check')}<span>${t}</span></li>`;
  tourBox().innerHTML = `<div class="tour-dim on"></div><div class="tour-card" role="dialog" aria-label="Welcome tour" style="bottom:16px">
    <span class="tour-n">New in sis.</span><h2>Hey sis, let us show you around</h2>
    <p>Four short parts, about two minutes. You can open it again any time with the <b>?</b> button.</p>
    <ul class="tour-list">${GUIDE.map(([t]) => t).map(row).join('')}</ul>
    <div class="row"><button class="btn ghost" style="flex:1" data-act="tour-skip">Later</button><button class="btn" style="flex:2" data-act="tour-go">Show me</button></div></div>`;
}
function tourFind(st) {
  const els = [...document.querySelectorAll(st.sel)];
  const el = st.pick ? st.pick(els) : els[0];
  return el ? (el.closest('.item') || el) : null;
}
function tourShow(i) {
  const st = TOUR[i]; if (!st) return tourEnd();
  S.tour = i; closeSheet();
  if (st.seg) S.seg = st.seg;
  // switch the tab at once; data for the tab loads in the background and the tip follows it
  if (S.tab !== st.tab) go(st.tab); else if (st.seg) render();
  window.scrollTo(0, 0);
  const el = tourFind(st);
  if (el) {
    // scroll the app's own list, never the page: scrolling the page moves the whole app on iPhone
    const sc = el.closest('#main') || el.closest('.sheet');
    if (sc) { const a = el.getBoundingClientRect(), b = sc.getBoundingClientRect(); sc.scrollTop += a.top - b.top - (b.height - a.height) / 2; }
  }
  tourPaint(i, el);
  // the screen can still shift (data arrives, the map loads): look again and move the tip with it
  [250, 700, 1500].forEach((ms) => setTimeout(() => { if (S.tour === i) { window.scrollTo(0, 0); tourPaint(i, tourFind(st)); } }, ms));
}
function tourPaint(i, el) {
  const st = TOUR[i], n = TOUR.length, box = tourBox();
  const ph = { left: 0, top: 0 }, H = window.innerHeight;
  const r0 = el && el.isConnected ? el.getBoundingClientRect() : null;
  const r = r0 && r0.height ? { left: r0.left - ph.left, top: r0.top - ph.top, width: r0.width, height: r0.height } : null;
  let pos = 'top:50%;transform:translateY(-50%)';
  if (r) {
    const below = r.top + r.height / 2 < H / 2;
    pos = below ? `top:${Math.round(r.top + r.height + 18)}px;max-height:${Math.round(H - r.top - r.height - 34)}px` : `bottom:${Math.round(H - r.top + 18)}px;max-height:${Math.round(r.top - 34)}px`;
  }
  const round = el && r && parseFloat(getComputedStyle(el).borderTopLeftRadius) >= r.height / 2 - 1;
  const ring = r ? `<div class="tour-ring" style="left:${Math.round(r.left - 5)}px;top:${Math.round(r.top - 5)}px;width:${Math.round(r.width + 10)}px;height:${Math.round(r.height + 10)}px${round ? ';border-radius:50%' : ''}"></div>` : '';
  // nothing moved since the last look: leave the tip as it is, so it does not flicker
  const key = i + '|' + ring + '|' + pos;
  if (box.dataset.k === key) return;
  box.dataset.k = key;
  box.innerHTML = `<div class="tour-dim${r ? '' : ' on'}"></div>${ring}<div class="tour-card" role="dialog" aria-label="Tip ${i + 1} of ${n}" style="${pos}">
    <span class="tour-n">${i + 1} of ${n}</span><h2>${st.t}</h2>${st.p.map((x) => `<p>${x}</p>`).join('')}
    ${st.done ? '<button class="btn block" data-act="tour-skip">Done</button>' : `<div class="row between"><button class="btn ghost sm" data-act="tour-skip">Skip tour</button><button class="btn sm" data-act="${st.btn ? st.btn[1] : 'tour-next'}">${st.btn ? st.btn[0] : 'Next'}</button></div>`}
    ${st.alt ? `<button class="link" style="align-self:center" data-act="tour-next">${st.alt}</button>` : ''}</div>`;
}
function tourEnd() { S.tour = null; ls.set('tour1', '1'); const b = $('#tour'); if (b) b.remove(); window.scrollTo(0, 0); setTimeout(maybeAskSister, 400); }
function maybeTour() { if (LIVE && S.user && !ls.get('tour1') && !$('#tour')) tourWelcome(); else maybeAskSister(); }
/* ---------------- "?" help: a short explanation next to each feature ---------------- */
const HELP = {
  circle: ['What is a circle?', ['A circle is your small group of people you trust: sisters, friends, family.', 'Only your circle sees your walk home, your check-ins and your SOS. Nobody else in sis. does.', 'Create a circle and send the link to at least one person. You can have more than one circle, for example one for close friends and one for a night out.']],
  active: ['Active circle', ['If you are in more than one circle, one of them is <b>Active</b>.', 'Your shared location, Walk me home, check-ins and SOS go to the active circle. Open another circle and tap <b>Make active</b> to switch.']],
  'circle-time': ['How long does a circle last?', ['<b>Keep it</b> is for your close people. It stays until you delete it.', '<b>This evening</b> or <b>One day</b> is for a night out with people you met that day. The circle ends by itself and location sharing stops with it.']],
  join: ['Joining a circle', ['A friend who created a circle sends you a personal link, or an 8-letter code. It works once, just for you.', 'When you join, the people in that circle see your name and phone, and your location whenever you share it. Join only circles of people you know.']],
  'circle-invite': ['Inviting to your circle', ['Each invite is a new link for one person. It works once and ends after 7 days, so a forwarded link can’t let a stranger in.', 'Inviting more people? Tap <b>Invite another sister</b> for each one. If she is not in sis. yet, send her an invite to sis. too: Me, Invite a sister.']],
  'app-invite': ['Invite a sister to sis.', ['sis. is a private test, so new people need an invite. Each invite is for one woman you trust.', 'This only lets her into sis. To see each other’s walks and SOS, also add her to your circle: Me, My circles, Open, Invite.']],
  sharing: ['Location sharing', ['Your location goes only to your <b>active circle</b>, and only while sharing is on.', 'Walk me home and rides share it until you tap <b>I’m home</b>. SOS always shares it. When you tap I’m home, your location is deleted.']],
  alerts: ['Alerts', ['Alerts tell you when a sister sends SOS, is late from a walk, arrives home or writes to you.', '<b>On iPhone</b> alerts work only from the Home Screen: in Safari tap Share, then Add to Home Screen, and open sis. from there.']],
  'home-place': ['Your home', ['Save where you live so Walk me home can suggest how long the walk takes, and say “home” by itself when you arrive.', 'It is kept only on this phone and never sent to anyone.']],
  fakecall: ['Fake call', ['Tap it and your phone rings in about 5 seconds, like a real call.', 'Use it when you want a polite reason to leave or step away. Answer it and pretend to talk.', 'On iPhone, turn the sound up: the ring plays even in silent mode.']],
  walk: ['Walk me home', ['Write where you’re going and pick how long it takes, or type your own minutes. Tap <b>Start walking</b>: your circle sees “On my way”, your timer and your live location on the map.', 'When you arrive, tap <b>I’m home</b>. Sharing stops, your location is deleted and your circle gets “you’re home”. If you saved your home in Me, sis. notices after 5 minutes there and does it for you after 30 seconds, unless you tap <b>Not yet</b>.', 'Time’s up? sis. reminds you and asks if you’re OK. Tap <b>I’m OK</b> or <b>+5 min</b>. No answer within a minute, and your circle gets an alert with your last location.']],
  date: ['Date check-in', ['Write who you meet and where, and when sis. should check on you. Your circle sees it, never your date.', 'At that time sis. sends you a reminder: tap <b>I’m OK</b>. If you don’t, your circle gets an alert. You can also share your live location for the date.']],
  ride: ['Share my ride', ['Your circle sees that you are in a taxi, the car plate and when you should arrive. A timer runs for the ride time.', 'Riding with <b>Bolt</b>? Bring the ride over: in Bolt tap Share ride status, copy the message and paste it here. sis. fills in the car, the time and the place. Uber is coming soon.', 'If you pick the destination on the map, sis. notices a few minutes after you arrive and tells your circle by itself. Or tap <b>I arrived</b>.']],
  report: ['Reporting on the map', ['Saw something other women should know about, like a dark street or someone following people? Mark it on the map.', 'Marks show no names and fade after a few hours. In an emergency call 112.']],
  sos: ['SOS', ['Hold the <b>SOS</b> button at the bottom for 2 seconds.', 'Your active circle gets an alert and sees where you are, live. Then you can call 112 or start a fake call.', 'Tap <b>I’m safe now</b> when it is over.']],
  places: ['Places', ['Bars, cafés and streets rated by women on how safe they felt there.', 'Tap a place to read notes, or <b>Add</b> to rate one. Use the tags to find, for example, places with security at the door.']],
  chats: ['Chats', ['Private messages with one sister, plus the chats of events you joined.', 'Tap <b>New chat</b> to write to someone. Swipe a chat left to pin, archive or delete it.']],
  topics: ['Topics', ['Open conversations for everyone in sis.: questions, tips, recommendations.', 'Tap <b>+</b> to start a topic. Tap the star to keep a topic at the top.']],
  events: ['Events', ['Walks, coffees and trips that sisters organise.', 'Tap <b>I’m in</b> to join. Everyone going gets a shared event chat.']]
};
const qh = (k, cls) => HELP[k] ? `<span class="qh${cls ? ' ' + cls : ''}" role="button" tabindex="0" data-help="${k}" aria-label="What is this? ${esc(HELP[k][0])}">?</span>` : '';
// the "?" at the top opens one guide, in the order a new sister needs it: get set up, make a circle,
// stay safe, then the community. Each step opens the right tab and points at its button.
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ANDROID = /Android/.test(navigator.userAgent);
const STANDALONE = () => !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
const installText = () => IOS ? 'In Safari tap <b>Share</b>, then <b>Add to Home Screen</b>. Then open sis. from the new icon: alerts on iPhone only work from there.'
  : ANDROID ? 'In Chrome tap the three dots, then <b>Install app</b> or <b>Add to Home screen</b>. Then open sis. from the new icon.'
  : '<b>iPhone</b>: in Safari tap Share, then Add to Home Screen. <b>Android</b>: in Chrome tap the three dots, then Install app. Then open sis. from the icon.';
// what is already done on this phone, so the guide can tick it off
function guideDone(st) {
  if (st.done === 'install') return STANDALONE();
  if (st.done === 'alerts') return 'Notification' in window && Notification.permission === 'granted';
  if (st.done === 'location') return S.geoOk === true;
  if (st.done === 'circle') return !!S.user && !(S.groups || []).every((g) => /beta testers/i.test(g.name || ''));
  return false;
}
function checkGeo() { try { navigator.permissions.query({ name: 'geolocation' }).then((r) => { S.geoOk = r.state === 'granted'; }).catch(() => {}); } catch (e) { /* not supported */ } }
const GUIDE = [
  ['Get set up', 'Three small things, about a minute', 'shieldok', [
    { t: 'Add sis. to your Home Screen', p: installText, tab: 'home', done: 'install', okText: 'You opened sis. from your Home Screen. All set.' },
    { t: 'Turn on alerts', p: 'So you never miss a sister who needs you.', tab: 'me', sel: '[data-act="notify"]', btn: ['Turn on alerts', 'notify'], done: 'alerts' },
    { t: 'Allow your location', p: 'When sis. asks, tap <b>Allow</b>. Only your circle sees it, and only when you choose to share.', tab: 'home', sel: '[data-act="around-locate"]', btn: ['Allow location', 'locate'], done: 'location' }]],
  ['Your circle', 'The people who look out for you', 'users', [
    { t: 'Create your circle', p: 'Add the few people you’d call at 2 am. They see your walk home and get your SOS.', tab: 'me', sel: '[data-act^="circle-open:"] || [data-act="group-new"]', btn: ['Create my circle', 'circle'], done: 'circle' },
    { t: 'You choose when', p: 'sis. shares your location only on a walk home, a ride or an SOS, or when you switch it on. Tap <b>I’m home</b> and it’s gone.', tab: 'me', sel: '[data-act="share"]' }]],
  ['Stay safe', 'Your tools for the way home', 'nav', [
    { t: 'Walk me home', p: 'Pick how long the walk takes and go. Your circle sees you on the map until you tap <b>I’m home</b>. If time runs out and you don’t answer, they get an alert.', tab: 'home', sel: '.hzwalk', tryit: 'walk' },
    { t: 'SOS', p: 'Hold it for 2 seconds. Your circle gets an alert and sees where you are.', tab: 'home', sel: '#sos .sos-core' },
    { t: 'Date check-in', p: 'Going on a date? Pick a time to check in. sis. reminds you then, and if you don’t tap <b>I’m OK</b>, your circle gets an alert.', tab: 'home', sel: '[data-act="date"]', tryit: 'date' },
    { t: 'Share my ride', p: 'Paste your Bolt ride (Uber soon). Your circle sees the car and when you get there.', tab: 'home', sel: '[data-act="ride"]', tryit: 'ride' },
    { t: 'Fake call', p: 'Need a way out? Your phone rings in 5 seconds.', tab: 'home', sel: '[data-act="fakecall"]', tryit: 'fakecall' },
    { t: 'Report', p: 'Saw something off? Mark it for other women. No names, and it fades in a few hours.', tab: 'home', sel: '[data-act="hz-new"]' }]],
  ['Community', 'Meet the sisters', 'heart', [
    { t: 'Places', p: 'See where other women felt safe, and add your own places.', tab: 'places', sel: '[data-act="add-place"]' },
    { t: 'Chats', p: 'Write to a sister privately. Something broken? Tell us in the Tester chat at the top.', tab: 'sisterhood', seg: 'chats', sel: '[data-act="seg:chats"]' },
    { t: 'Events and topics', p: 'Join a walk or a coffee, or ask anything. Everyone here is kind.', tab: 'sisterhood', seg: 'events', sel: '[data-act="seg:events"]' }]]
];
const guideSteps = () => GUIDE.flatMap(([, , , st]) => st).filter((x) => LIVE || !x.live);
function helpMenu() {
  helpHide(); closeSheet(); checkGeo();
  const steps = guideSteps(), at = parseInt(ls.get('guideAt') || '', 10), next = steps[at];
  const box = document.createElement('div'); box.id = 'helpPop';
  box.innerHTML = `<div class="tour-dim on" data-help-close="1"></div><div class="tour-card help-card" role="dialog" aria-label="Help" style="bottom:16px">
    <h2>How sis. works</h2>
    ${next && at > 0 ? `<button class="btn block" data-help-go="${at}">Continue: ${next.t}</button>` : ''}
    <div class="helplist">${GUIDE.map(([title, sub, icon, st]) => { const ck = st.filter((x) => x.done), ok = ck.filter(guideDone).length, all = ck.length && ok === ck.length;
      return `<button class="item${all ? ' done' : ''}" data-help-go="${steps.indexOf(st[0])}"><span class="helpic">${all ? ic('check') : ic(icon)}</span><span class="grow"><span class="t">${title}</span><br><span class="s">${ck.length ? (all ? 'All done' : `${ok} of ${ck.length} done`) : sub}</span></span><span class="muted" aria-hidden="true">›</span></button>`; }).join('')}</div>
    <button class="btn ghost block" data-help-close="1">Close</button></div>`;
  document.body.appendChild(box);
}
function helpGuide(i) {
  const steps = guideSteps(), st = steps[i]; if (!st) return helpDone();
  helpHide(); closeSheet(); S.guide = i; ls.set('guideAt', String(i)); checkGeo();
  if (st.seg) S.seg = st.seg;
  if (S.tab !== st.tab) go(st.tab); else render();
  // the screen can still shift (data arrives, the map loads): look again and move the tip with it
  [60, 400, 1000].forEach((ms) => setTimeout(() => { if (S.guide === i) helpPaint(i); }, ms));
}
function helpPaint(i) {
  const steps = guideSteps(), st = steps[i];
  const sec = GUIDE.find((g) => g[3].includes(st)), inSec = sec[3].filter((x) => steps.includes(x)), k = inSec.indexOf(st);
  if (/date|ride|fakecall/.test(st.sel || '')) { const bar = document.querySelector('.hzbar.col'); if (bar) bar.classList.remove('col'); }
  const raw = st.sel ? st.sel.split(' || ').map((q) => document.querySelector(q)).find(Boolean) : null, el = raw ? (raw.closest('.item') || raw) : null;
  // bring the button into view by scrolling the app's own list, never the page (that moves the whole app on iPhone)
  const sc = el && el.closest('#main');
  if (sc) { const a = el.getBoundingClientRect(), b = sc.getBoundingClientRect(); if (a.top < b.top || a.bottom > b.bottom - 90) sc.scrollTop += a.top - b.top - (b.height - a.height) / 2; }
  const r = el ? el.getBoundingClientRect() : null, H = window.innerHeight;
  let pos = 'bottom:16px', ring = '';
  if (r && r.height) {
    const round = parseFloat(getComputedStyle(el).borderTopLeftRadius) >= r.height / 2 - 1;
    ring = `<div class="tour-ring" style="left:${Math.round(r.left - 5)}px;top:${Math.round(r.top - 5)}px;width:${Math.round(r.width + 10)}px;height:${Math.round(r.height + 10)}px${round ? ';border-radius:50%' : ''}"></div>`;
    pos = r.top + r.height / 2 < H / 2 ? `top:${Math.round(r.top + r.height + 18)}px;max-height:${Math.round(H - r.top - r.height - 34)}px` : `bottom:${Math.round(H - r.top + 18)}px;max-height:${Math.round(r.top - 34)}px`;
  }
  const ok = st.done && guideDone(st);
  const key = i + '|' + ring + '|' + pos + '|' + ok, old = $('#helpPop');
  if (old && old.dataset.k === key) return;
  helpHide();
  const box = document.createElement('div'); box.id = 'helpPop'; box.dataset.k = key;
  box.innerHTML = `<div class="tour-dim${ring ? '' : ' on'}"></div>${ring}<div class="tour-card help-card" role="dialog" aria-label="${esc(st.t)}" style="${pos}">
    <span class="tour-n">${sec[0]} · ${k + 1} of ${inSec.length}</span><h2>${st.t}${ok ? ` <span class="pill acc">${ic('check')}Done</span>` : ''}</h2><p>${ok && st.okText ? st.okText : typeof st.p === 'function' ? st.p() : st.p}</p>
    ${st.btn && !ok ? `<button class="btn block" data-help-do="${st.btn[1]}">${st.btn[0]}</button>` : ''}
    ${st.tryit ? `<button class="btn ghost block" data-help-do="try:${st.tryit}">Try it</button>` : ''}
    <div class="row between"><button class="btn ghost sm" data-help-menu="1">All</button><span class="row">${i ? `<button class="btn ghost sm" data-help-go="${i - 1}">Back</button>` : ''}<button class="btn sm" data-help-go="${i + 1}">${i + 1 < steps.length ? 'Next' : 'Done'}</button></span></div></div></div>`;
  document.body.appendChild(box);
}
function helpDone() { const was = S.guide != null; if (was && S.guide + 1 >= guideSteps().length) { ls.set('guideAt', ''); toast('You’re all set, sis 💜', 'heart'); } S.guide = null; helpHide(); if (was) { ls.set('tour1', '1'); setTimeout(maybeAskSister, 400); } }
function helpShow(k) {
  const h = HELP[k]; if (!h) return;
  helpHide();
  const box = document.createElement('div'); box.id = 'helpPop';
  box.innerHTML = `<div class="tour-dim on" data-help-close="1"></div><div class="tour-card help-card" role="dialog" aria-label="${esc(h[0])}" style="bottom:16px">
    <h2>${h[0]}</h2>${h[1].map((x) => `<p>${x}</p>`).join('')}
    <button class="btn block" data-help-close="1">Got it</button></div>`;
  document.body.appendChild(box);
}
function helpHide() { const b = $('#helpPop'); if (b) b.remove(); }
async function helpDo(what) {
  if (what === 'circle') { helpDone(); return newGroupSheet(); }
  if (what.startsWith('try:')) {
    // try a tool for real: the sheet opens, nothing starts until you confirm there
    const k = what.slice(4); helpDone();
    return k === 'walk' ? walkSheet() : k === 'date' ? dateSheet() : k === 'ride' ? rideSheet() : k === 'fakecall' ? fakeCall() : null;
  }
  if (what === 'locate') { const p = await locateOnce(); S.geoOk = !!p; if (!p) return locBlockedSheet(); toast('Location is on', 'locate'); if (S.guide != null) helpGuide(S.guide + 1); return; }
  if (what !== 'notify') return;
  if ('Notification' in window && Notification.permission === 'default') { const r = await Notification.requestPermission(); if (r === 'granted') await pushEnable(); toast(r === 'granted' ? 'Alerts are on' : 'Alerts stay off', 'bell'); }
  else if ('Notification' in window && Notification.permission === 'granted') toast('Alerts are already on', 'bell');
  else toast('Alerts need sis. on your Home Screen (iPhone) or allowed in browser settings', 'bell');
  if (S.guide != null) helpGuide(S.guide + 1);
}
/* the map buttons: drag the fold handle up or down to move them; a tap still folds them */
let hzDrag = null, hzSwallow = false;
document.addEventListener('pointerdown', (e) => {
  const h = e.target.closest('.hzbar .hzt'); if (!h) return;
  const bar = h.closest('.hzbar'), map = bar.closest('.hzmap'); if (!map) return;
  hzDrag = { bar, map, y0: e.clientY, top0: bar.offsetTop, moved: false, y: bar.offsetTop };
});
document.addEventListener('pointermove', (e) => {
  if (!hzDrag) return;
  const dy = e.clientY - hzDrag.y0;
  if (!hzDrag.moved && Math.abs(dy) < 8) return;
  hzDrag.moved = true; e.preventDefault();
  const max = hzDrag.map.clientHeight - hzDrag.bar.offsetHeight - 90;
  hzDrag.y = Math.max(8, Math.min(max, hzDrag.top0 + dy));
  hzDrag.bar.style.top = hzDrag.y + 'px'; hzDrag.bar.style.bottom = 'auto';
}, { passive: false });
const hzDragEnd = () => {
  if (!hzDrag) return;
  if (hzDrag.moved) { hzSwallow = true; ls.set('hzbarY', String(Math.round(hzDrag.y))); setTimeout(() => { hzSwallow = false; }, 400); }
  hzDrag = null;
};
document.addEventListener('pointerup', hzDragEnd);
document.addEventListener('pointercancel', hzDragEnd);
document.addEventListener('click', (e) => {
  if (hzSwallow && e.target.closest('.hzt')) { e.preventDefault(); e.stopPropagation(); hzSwallow = false; return; }
  const c = e.target.closest('[data-help-close]'), q = e.target.closest('[data-help]'), m = e.target.closest('[data-help-menu]'), g = e.target.closest('[data-help-go]'), d = e.target.closest('[data-help-do]');
  if (!c && !q && !m && !g && !d) {
    // a tap on the app while the guide shows ends the guide, and the tap still works
    if (S.guide != null && !e.target.closest('#helpPop')) helpDone();
    return;
  }
  // the "?" often sits inside a row that has its own action: only the tip opens
  e.preventDefault(); e.stopPropagation();
  if (c) helpDone(); else if (m) { S.guide = null; helpMenu(); } else if (g) helpGuide(+g.dataset.helpGo); else if (d) helpDo(d.dataset.helpDo); else helpShow(q.dataset.help);
}, true);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#helpPop')) { e.stopPropagation(); helpHide(); return; }
  const q = e.target.closest && e.target.closest('.qh[data-help]');
  if (q && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); helpShow(q.dataset.help); }
}, true);

/* ---------------- first circle: sis. only helps once someone you trust is in your circle ---------------- */
// "Beta testers" is the shared test circle everyone joins by itself, so it does not count as your own
const needsSister = () => LIVE && !!S.user && (S.groups || []).every((g) => /beta testers/i.test(g.name || ''));
const sisterLater = () => Number(ls.get('sisterLater') || 0) > Date.now();
function firstSisterCardHTML() {
  if (!needsSister() || sisterLater()) return '';
  return `<button class="note info notifyprompt" data-act="sister-open" style="text-align:left">${ic('users')}<span><b>Create your circle</b><small>Add people you trust: they see your walk home and get your SOS</small></span><em>Create</em></button>`;
}
function sisterSheet() {
  const tester = (S.groups || []).some((g) => /beta testers/i.test(g.name || ''));
  openSheet(`${sheetHead('Create your circle' + qh('circle'))}
    <p>Your circle is the few people you trust. They see your walk home, get your check-ins and your SOS. sis. works once at least one of them is in.</p>
    ${tester ? '<p class="small muted">Beta testers is a shared circle for the test. Make your own for the people you would really call.</p>' : ''}
    <ol class="steps"><li>Create a circle, for example “My sisters”.</li><li>Send an invite link to each person you trust.</li><li>They join, and you see each other.</li></ol>
    <button class="btn block" data-act="group-new">${ic('plus')}Create my circle</button>
    <button class="btn ghost block" data-act="group-join">A friend sent me a code</button>
    <button class="link" style="align-self:center" data-act="sister-later">Later</button>`);
}
function maybeAskSister() {
  if (!needsSister() || ls.get('sisterAsk1') || $('#tour') || $('#sheet').classList.contains('on')) return;
  ls.set('sisterAsk1', '1'); sisterSheet();
}
/* ---------------- tester feedback (live app only) ---------------- */
function feedbackSheet() {
  const pk = (id, opts, act = 'pick-one') => `<div class="pick" id="${id}" style="flex-wrap:wrap">${opts.map(([v, t]) => `<button data-act="${act}" data-v="${v}">${t}</button>`).join('')}</div>`;
  openSheet(`${sheetHead('Tell us how it went')}
    <p class="small muted">${ic('lock')} Your answers are linked to your sis. account. Everything is optional.</p>
    <div class="field"><span class="lab">What phone are you using?</span>${pk('fbDevice', [['iphone', 'iPhone'], ['android', 'Android'], ['other', 'Something else']])}</div>
    <div class="field"><span class="lab">How was adding sis. to your Home Screen and signing in?</span>${pk('fbSetup', [['easy', 'Easy, no problems'], ['tricky', 'A bit tricky'], ['failed', 'I could not finish it']])}</div>
    <div class="field"><span class="lab">Did alerts arrive when sis. was closed?</span>${pk('fbAlerts', [['yes', 'Yes, I got them'], ['no', 'No, nothing arrived'], ['off', 'I did not turn them on'], ['untested', 'I did not test this']])}</div>
    <div class="field"><span class="lab">What did you try? Tick everything.</span>${pk('fbTried', [['share_location', 'Share location'], ['on_my_way', 'On my way'], ['places', 'Places'], ['chats', 'Chats'], ['topics', 'Topics'], ['events', 'Events'], ['sos', 'SOS']], 'fb-multi')}</div>
    <div class="field"><span class="lab">How easy was sis. to use? (1 is hard, 5 is very easy)</span>${pk('fbEase', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']])}</div>
    <div class="field"><label for="fbLiked">What did you like?</label><textarea id="fbLiked" maxlength="2000" rows="3" placeholder="Anything that felt good, helpful or cozy"></textarea></div>
    <div class="field"><label for="fbIssues">Was anything confusing, slow or broken?</label><textarea id="fbIssues" maxlength="2000" rows="4" placeholder="What did you tap, what did you expect, and what happened?"></textarea></div>
    <div class="field"><span class="lab">Would you use sis. regularly?</span>${pk('fbUse', [['yes', 'Yes'], ['maybe', 'Maybe'], ['no', 'Not really']])}</div>
    <div class="field"><span class="lab">Would you pay a small monthly price for sis.?</span>${pk('fbPay', [['yes', 'Yes'], ['maybe', 'Maybe, it depends'], ['no', 'No']])}</div>
    <button class="btn block" data-act="fb-send">Send</button>`);
}
async function safePlacesSheet() {
  if (!S.places.length) await loadPlaces();
  const here = (await Promise.race([locateOnce(), new Promise((r) => setTimeout(() => r(null), 3000))])) || { lat: TALLINN[0], lng: TALLINN[1] };
  const list = S.places.filter((p) => p.badge).map((p) => ({ p, d: distM(here, p) })).sort((a, b) => a.d - b.d);
  openSheet(`${sheetHead('Safe places')}
    <p class="small muted">Venues whose staff completed Sis safety training. Ask staff for help any time.</p>
    <div class="list">${list.map(({ p, d }) => `<div class="item"><span class="grow"><span class="t">${esc(p.name)}</span><br><span class="s">${esc([p.kind, p.area].filter(Boolean).join(' · '))} · ${d < 1000 ? Math.round(d) + ' m' : (d / 1000).toFixed(1) + ' km'}</span></span>
      <span class="pill safe">${ic('shieldok')}Trained</span><a class="btn sm ghost" href="${mapsLink(p.lat, p.lng)}" target="_blank" rel="noopener" aria-label="Directions to ${esc(p.name)}">${ic('nav')}</a></div>`).join('') || '<p class="small muted" style="padding:14px">No safe places yet.</p>'}</div>
    <button class="btn ghost block" data-act="tab:places">${ic('pin')}All places</button>`);
}
const picked = (sel) => document.querySelector(`${sel} .on`)?.dataset.v;

/* ---------------- SOS & fake call ---------------- */
let sosRaf = null, sosStart = null;
function bindSOS() {
  const b = $('#sos'); if (!b) return;
  const fill = $('#sosFill');
  const stop = () => { if (sosRaf && sosStart && performance.now() - sosStart < 600) toast('Hold SOS for 2 seconds', 'alert'); cancelAnimationFrame(sosRaf); sosRaf = null; sosStart = null; fill.style.transform = 'scale(0)'; };
  const step = (t) => { if (!sosStart) sosStart = t; const p = Math.min(1, (t - sosStart) / 2000); fill.style.transform = `scale(${p})`; if (p >= 1) { stop(); sendSOS(); return; } sosRaf = requestAnimationFrame(step); };
  b.onpointerdown = (e) => { e.preventDefault(); if (!sosRaf) sosRaf = requestAnimationFrame(step); };
  b.onpointerup = b.onpointerleave = b.onpointercancel = stop;
  b.onkeydown = (e) => { if ((e.key === ' ' || e.key === 'Enter') && !sosRaf && !e.repeat) { e.preventDefault(); sosRaf = requestAnimationFrame(step); } };
  b.onkeyup = stop;
  b.oncontextmenu = (e) => e.preventDefault();
}
async function sendSOS() {
  if (needGroup()) {
    toast('Create or join a circle to send an SOS.', 'alert');
    return;
  }
  const saved = await updateMe({ sos: true, sos_at: new Date().toISOString() });
  if (!saved) {
    toast('SOS was not saved. Call 112 if you are in danger.', 'alert');
    return;
  }
  try { navigator.vibrate && navigator.vibrate(80); } catch (e) { /* unavailable */ }
  startSharing(true);
  toast('SOS saved to your circle. They can see where you are.', 'alert');
  render();
  if (typeof openSheet === 'function') sosSheet();
}
function sosSheet() {
  const names = others().map((m) => m.name);
  openSheet(`<div class="banner" role="alert"><div class="row">${ic('alert')}<b style="font-size:18px">SOS sent</b></div>
      <span>${names.length ? esc(names.join(', ')) + ' can' : 'Your circle can'} see your live location.</span></div>
    <button class="btn danger block" data-act="call-112" style="padding:18px;font-size:17px">${ic('phone')}Call 112 · police & ambulance</button>
    <button class="btn ghost block" data-act="fakecall">${ic('phone')}Fake call to leave</button>
    <button class="btn safe block" data-act="sos-safe">${ic('check')}I'm safe now</button>`);
}
let callT;
/* fake call ringtone: made in code, no sound file. iPhone mutes Web Audio when the ring/silent switch
   is on, so the ring is played through an <audio> element, which iPhone plays in silent mode too.
   The sound file is 5 s of silence followed by the ring, and it starts on the tap itself
   (iPhone plays sound only when it starts on a tap). iPhone has no vibration for web apps. */
const RING_DELAY = 5, RING_LEN = 30, RING_RATE = 16000;
const RING_NOTES = [[1319, 0], [988, 0.16], [1319, 0.32], [988, 0.48], [1319, 0.9], [988, 1.06], [1319, 1.22], [988, 1.38]];
let ringT = null, ringVib = null, ringOut = null, ringEl = null, ringUrl = null;
function ringWavUrl() {
  if (ringUrl) return ringUrl;
  const n = Math.round((RING_DELAY + RING_LEN) * RING_RATE), buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const str = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt '); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, RING_RATE, true); v.setUint32(28, RING_RATE * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
  for (let c = 0; c < RING_LEN / 3; c++) {
    RING_NOTES.forEach(([f, t]) => {
      const s0 = Math.round((RING_DELAY + c * 3 + t) * RING_RATE), len = Math.round(0.15 * RING_RATE);
      for (let i = 0; i < len && s0 + i < n; i++) {
        const env = Math.min(1, i / (0.01 * RING_RATE), (len - i) / (0.03 * RING_RATE));
        v.setInt16(44 + (s0 + i) * 2, Math.round(Math.sin(2 * Math.PI * f * i / RING_RATE) * env * 0.6 * 32767), true);
      }
    });
  }
  ringUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  return ringUrl;
}
/* Web Audio fallback, used only if the <audio> element cannot play */
function unlockAudio() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const b = audioCtx.createBuffer(1, 1, 22050), src = audioCtx.createBufferSource(); src.buffer = b; src.connect(audioCtx.destination); src.start(0);
  } catch (e) { /* sound unavailable */ }
}
function ringOnce() {
  if (!audioCtx) return;
  const ctx = audioCtx, t0 = ctx.currentTime + 0.05;
  RING_NOTES.forEach(([f, t]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.0001, t0 + t); g.gain.exponentialRampToValueAtTime(0.3, t0 + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + 0.15);
    o.start(t0 + t); o.stop(t0 + t + 0.16);
  });
}
/* called on the tap: starts the silent lead-in of the ring file right away */
function armRing() {
  stopRing();
  try {
    ringEl = new Audio(ringWavUrl()); ringEl.preload = 'auto'; ringEl.setAttribute('playsinline', '');
    const p = ringEl.play();
    if (p && p.catch) p.catch((e) => { console.warn('Ringtone could not play, using Web Audio:', e); ringEl = null; unlockAudio(); });
  } catch (e) { ringEl = null; unlockAudio(); }
}
function stopRing() {
  clearInterval(ringT); clearInterval(ringVib); clearTimeout(ringOut); ringT = ringVib = ringOut = null;
  if (ringEl) { try { ringEl.pause(); } catch (e) { /* already stopped */ } ringEl = null; }
  try { navigator.vibrate && navigator.vibrate(0); } catch (e) { /* no vibration */ }
}
function startRing() {
  // the <audio> element is already playing and reaches the ring now; otherwise ring with Web Audio
  if (!ringEl) {
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    ringOnce(); ringT = setInterval(ringOnce, 3000);
  }
  const vib = () => { try { navigator.vibrate && navigator.vibrate([800, 400, 800]); } catch (e) { /* no vibration */ } };
  vib(); ringVib = setInterval(vib, 3000);
  ringOut = setTimeout(stopRing, RING_LEN * 1000); // like a missed call: stop ringing after 30 s
}
function fakeCall() {
  armRing();
  toast('Incoming call in 5 seconds. Put your phone away.', 'phone');
  setTimeout(() => {
    $('#callLayer').innerHTML = `<div class="call"><p style="opacity:.7">Incoming call…</p><div><span class="av">M</span><div class="who">Mom</div><p style="opacity:.7;margin-top:4px">mobile</p></div>
      <div class="acts"><button data-act="call-end"><span class="c" style="background:#e5484d">${ic('end')}</span>Decline</button><button data-act="call-accept"><span class="c" style="background:#30a46c">${ic('phone')}</span>Accept</button></div></div>`;
    startRing();
  }, RING_DELAY * 1000);
}
function callAccept() {
  stopRing();
  let s = 0;
  $('#callLayer').innerHTML = `<div class="call"><p style="opacity:.7" id="callT">00:00</p><div><span class="av">M</span><div class="who">Mom</div><p style="opacity:.8;margin-top:10px;max-width:260px">Hold the phone to your ear and say "I'm coming now".</p></div>
    <div class="acts"><button data-act="call-end"><span class="c" style="background:#e5484d">${ic('end')}</span>End call</button></div></div>`;
  clearInterval(callT); callT = setInterval(() => { s++; const e = $('#callT'); if (e) e.textContent = mmss(s); }, 1000);
}

/* ---------------- message gestures: swipe left = reply (like Telegram), hold = menu ---------------- */
(() => {
  let st = null, lastHold = 0;
  const closeMenu = () => { const m = document.getElementById('msgMenu'); if (m) m.remove(); };
  const openMenu = (bub, personOnly) => {
    closeMenu();
    const btns = [...bub.querySelectorAll('.tiny')].filter((b) => (personOnly ? /^(dm-start|report:user|person-block):/ : /^(?!report:user:)/).test(b.dataset.act)); const txt = personOnly ? '' : ((bub.querySelector('p') || {}).textContent || '');
    const ph = document.getElementById('phone'); if (!btns.length || !ph) return false;
    const menu = document.createElement('div'); menu.id = 'msgMenu'; menu.className = 'msgmenu';
    btns.forEach((b) => {
      const c = document.createElement('button'); c.dataset.act = b.dataset.act; if (b.dataset.who) c.dataset.who = b.dataset.who;
      c.textContent = b.textContent; if (/^(chat-del|thread-del|reply-del)/.test(b.dataset.act)) c.className = 'danger'; menu.appendChild(c);
    });
    if (txt) { const cp = document.createElement('button'); cp.dataset.copy = txt; cp.textContent = 'Copy text'; const rb = menu.querySelector('[data-act^="reply-to:"]'); if (rb) rb.after(cp); else menu.prepend(cp); }
    ph.appendChild(menu);
    const pr = ph.getBoundingClientRect(), br = bub.getBoundingClientRect(), mw = menu.offsetWidth, mh = menu.offsetHeight;
    let top = br.bottom - pr.top + 6; if (top + mh > pr.height - 12) top = br.top - pr.top - mh - 6;
    menu.style.left = Math.max(12, Math.min(br.left - pr.left, pr.width - mw - 12)) + 'px';
    menu.style.top = Math.max(12, top) + 'px';
    return true;
  };
  document.addEventListener('pointerdown', (e) => {
    const bub = e.target.closest('.bub');
    if (!e.target.closest('#msgMenu')) closeMenu();
    if (!bub || e.button > 0) return;
    st = { bub, x: e.clientX, y: e.clientY, dx: 0, swipe: false, held: false };
    st.timer = setTimeout(() => {
      if (!st || st.swipe) return;
      if (openMenu(bub)) { st.held = true; lastHold = Date.now(); if (navigator.vibrate) navigator.vibrate(12); }
    }, 480);
  });
  document.addEventListener('pointermove', (e) => {
    if (!st || st.held) return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (!st.swipe && (Math.abs(dy) > 10 || dx > 10)) { clearTimeout(st.timer); st = null; return; }
    if (dx < -12 && !st.swipe) {
      // swipe only where the message can be answered
      if (!st.bub.querySelector('.tiny[data-act^="reply-to:"]')) { clearTimeout(st.timer); st = null; return; }
      st.swipe = true; clearTimeout(st.timer); st.bub.classList.add('drag');
      // the message slides only as far as it can without leaving the screen (at most 72px)
      const ph = document.getElementById('phone') || document.body;
      st.max = Math.max(6, Math.min(72, st.bub.getBoundingClientRect().left - ph.getBoundingClientRect().left - 6));
    }
    if (st.swipe) { st.dx = dx; st.bub.style.transform = 'translateX(' + Math.max(dx, -st.max) + 'px)'; st.bub.style.setProperty('--sw', Math.min(1, -dx / 56)); }
  });
  const end = (cancel) => {
    if (!st) return;
    clearTimeout(st.timer);
    const { bub, dx, swipe } = st; st = null;
    bub.classList.remove('drag'); bub.style.transform = ''; bub.style.removeProperty('--sw');
    if (!cancel && swipe && dx < -56) { const r = bub.querySelector('.tiny[data-act^="reply-to:"]'); if (r) r.click(); }
  };
  document.addEventListener('pointerup', () => end(false));
  document.addEventListener('pointercancel', () => end(true));
  document.addEventListener('contextmenu', (e) => { if (e.target.closest('.bub')) e.preventDefault(); });
  document.addEventListener('click', (e) => {
    const cp = e.target.closest('[data-copy]');
    if (cp) { try { navigator.clipboard.writeText(cp.dataset.copy); if (typeof toast === 'function') toast('Copied'); } catch (_) {} }
    const who = e.target.closest('.who');
    if (who && who.closest('.bub') && !who.closest('.bub.me')) { lastHold = Date.now(); openMenu(who.closest('.bub'), true); return; }
    if (Date.now() - lastHold > 450) setTimeout(closeMenu, 0);
  });
})();

/* ---------------- private chats: start one with anyone ---------------- */
const personRow = (p) => `<div class="row">${avatar(p.name)}<span class="grow">${esc(p.name)}</span><button class="btn sm" data-act="dm-start:${p.id}:${esc(p.name)}">Message</button></div>`;
function newChatSheet() {
  const seen = new Set(), people = [];
  (S.members || []).forEach((m) => { if (m.user_id && m.user_id !== S.user.id && m.name && !seen.has(m.user_id)) { seen.add(m.user_id); people.push({ id: m.user_id, name: m.name }); } });
  openSheet(`${sheetHead('New chat')}
    <p class="small muted">Write to one sister privately. Only the two of you see it.</p>
    ${people.length ? `<div class="stack"><b>Your circle</b>${people.map(personRow).join('')}</div>` : ''}
    <div class="field"><label for="pSearch">Find someone by name</label><input id="pSearch" maxlength="40" placeholder="Start typing a name" autocomplete="off"></div>
    <div id="pResults" class="stack"></div>`);
}
(() => {
  let timer = null, seq = 0;
  document.addEventListener('input', (e) => {
    if (!e.target || e.target.id !== 'pSearch') return;
    const q = e.target.value.trim(), box = document.getElementById('pResults'); clearTimeout(timer);
    if (!box) return;
    if (q.length < 2) { box.innerHTML = ''; return; }
    timer = setTimeout(async () => {
      const mine = ++seq;
      const { data, error } = await sb.rpc('search_people', { p_q: q });
      const out = document.getElementById('pResults'); if (mine !== seq || !out) return;
      out.innerHTML = error ? '<p class="small muted">Search is not available right now.</p>' : (data || []).length ? data.map(personRow).join('') : '<p class="small muted">No one found with that name.</p>';
    }, 300);
  });
})();

/* ---------------- actions ---------------- */
/* a send runs once: a quick double tap, or Enter plus a tap, must not post the same message twice */
const SEND_ACTS = new Set(['chat-send', 'bug-send', 'reply-send', 'fb-send']), sendBusy = new Set();
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const [a, arg] = el.dataset.act.split(/:(.*)/s);
  const lock = SEND_ACTS.has(a) ? a : null;
  if (lock) { if (sendBusy.has(lock)) return; sendBusy.add(lock); }
  try {
    switch (a) {
      case 'welcome': return doWelcome();
      case 'google': return doGoogle();
      case 'mode': if (S.mode !== arg) { S.mode = arg; S.auto = false; ls.set('auto', '0'); ls.set('mode', arg); applyMode(); render(); toast(arg === 'night' ? 'Night mode on. Safety tools come first.' : 'Day mode on.', arg === 'night' ? 'moon' : 'sun'); } return;
      case 'tab': closeSheet(); return go(arg);
      case 'close': return sheetBackOrClose();
      case 'pick-one': el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el)); S.rideTouched = true; { const f = el.closest('.field'); f && f.querySelectorAll('#rMinOther,.pick-other').forEach((o) => { o.value = ''; }); } return;
      case 'group-new': return newGroupSheet();
      case 'sister-open': return sisterSheet();
      case 'sister-later': ls.set('sisterLater', String(Date.now() + 3 * 864e5)); closeSheet(); if (S.tab === 'home') render(); return toast('OK. You find circles in Me, My circles.', 'users');
      case 'group-join': return joinSheet();
      case 'group-create': { const n = $('#gName').value.trim(); if (!n) return toast('Give the circle a name', 'alert'); const h = picked('#gHours'); return createGroup(n, h ? +h : null); }
      case 'group-join-go': { const c = $('#jCode').value.replace(/[^A-Za-z0-9]/g, ''); if (c.length < 6) return toast('The code has 8 characters', 'alert'); return joinGroup(c); }
      case 'invite': return inviteSheet();
      case 'copy-link': { const v = $('#inviteLink').value; try { await navigator.clipboard.writeText(v); toast('Link copied'); } catch (err) { $('#inviteLink').select(); toast('Select and copy the link', 'link'); } return; }
      case 'share-link': { const v = $('#inviteLink').value; if (navigator.share) { try { await navigator.share({ title: 'Join me on Sis', text: `Join "${(S.inviteG || S.group).name}" on Sis so we can look out for each other.`, url: v }); } catch (err) { /* share cancelled */ } } else { try { await navigator.clipboard.writeText(v); toast('Link copied'); } catch (err) { $('#inviteLink').select(); } } return; }
      case 'select-group': await selectGroup(arg); S.tab = 'home'; render(); return;
      case 'leave-group': return leaveGroup(arg);
      case 'circle-open': return circleSheet(arg);
      case 'circle-active': { await selectGroup(arg); closeSheet(); render(); toast(`${S.group ? S.group.name : 'Circle'} is now active`, 'users'); return; }
      case 'circle-invite': { const g = S.groups.find((x) => x.id === arg); return inviteSheet(g); }
      case 'circle-leave-one': { if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to leave'; return; } closeSheet(); return leaveGroup(arg); }
      case 'circle-rename': {
        const name = ($('#cName')?.value || '').trim();
        if (!name) return toast('Give the circle a name', 'alert');
        const { error } = await sb.from('groups').update({ name }).eq('id', arg); if (error) return fail(error);
        const g = S.groups.find((x) => x.id === arg); if (g) g.name = name;
        render(); toast('Name saved', 'check'); return circleSheet(arg);
      }
      case 'circle-delete': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to delete for everyone. This cannot be undone'; return; }
        if (arg === S.gid) stopSharing(true);
        const { error } = await sb.from('groups').delete().eq('id', arg); if (error) return fail(error);
        S.groups = S.groups.filter((x) => x.id !== arg);
        if (arg === S.gid) await selectGroup(S.groups[0]?.id || null);
        closeSheet(); render(); toast('Circle deleted'); return;
      }
      case 'circle-kick': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again'; return; }
        const gid = el.dataset.gid;
        const { data, error } = await sb.from('group_members').delete().eq('group_id', gid).eq('user_id', arg).select('user_id');
        if (error) return fail(error);
        if (!data || !data.length) return toast('Could not remove her yet. Ask the team to update the database.', 'alert');
        toast('Removed from the circle'); if (gid === S.gid) fetchMembers(); return circleSheet(gid);
      }
      case 'home-now': return arriveHome(false);
      case 'home-wait': closeHomeAsk(); S.homeSnooze = Date.now() + 10 * 60000; return;
      case 'alert-hide': dismissAlert(arg); { const b = $('#banners'); if (b) b.innerHTML = bannersHTML(); } return;
      case 'see-member': { const m = S.members.find((x) => x.user_id === arg); if (!m || m.lat == null) { toast('No location shared right now', 'alert'); return; } if (S.tab !== 'home') await go('home'); const M = maps.around; if (M) { M.map.setView([m.lat, m.lng], 16); const el = $('#aroundMap'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return; }
      case 'bug-open': {
        const d = await fetchBugs(); if (!d) return;
        S.bugFile = null; S.reply = null; S.edit = null; renderBugs(d, true);
        clearInterval(S.chatT);
        S.chatT = setInterval(async () => {
          if (!$('#sheet').classList.contains('on') || !$('#bugMsg')) { clearInterval(S.chatT); return; }
          if (document.hidden) return;
          const n = await fetchBugs(); if (n && n.rows.map((m) => m.id).join(',') !== S.bugSig) renderBugs(n);
        }, 6000);
        return;
      }
      case 'bug-attach': { const p = $('#bugPick'); if (p) p.click(); return; }
      case 'bug-send': {
        const inp = $('#bugMsg'), text = ((inp && inp.value) || '').trim(), file = S.bugFile;
        if (S.edit && S.edit.kind === 'bug') {
          const m = (S.bugRows || []).find((x) => x.id === S.edit.id);
          if (!text && !(m && m.image_path)) return toast('Write a message first', 'alert');
          const { data, error } = await sb.from('bug_messages').update({ body: text }).eq('id', S.edit.id).select('id'); if (error) return fail(error);
          if (!data || !data.length) return toast('Could not edit this message', 'alert');
          S.edit = null; if (inp) { inp.value = ''; growIn(inp); }
          const d = await fetchBugs(); if (d) renderBugs(d); const bar = $('#replyBar'); if (bar) { bar.hidden = true; bar.innerHTML = ''; } toast('Message updated', 'check'); return;
        }
        if (!text && !file) return toast('Write a message or add a screenshot', 'alert');
        let path = null;
        if (file) {
          let blob = null; try { blob = await shrinkImage(file); } catch (e) { /* unreadable image */ }
          if (!blob) return toast('Could not read that image', 'alert');
          path = `${S.user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
          const up = await sb.storage.from(BUG_BUCKET).upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) return fail(up.error);
        }
        const row = { author: S.name, body: text, image_path: path };
        if (S.reply) row.reply_to = S.reply.id;
        let { error } = await sb.from('bug_messages').insert(row);
        // the reply_to column is added by supabase/tester-reply.sql; until it runs, send without the reply
        if (error && row.reply_to && /reply_to/.test(error.message || '')) { delete row.reply_to; ({ error } = await sb.from('bug_messages').insert(row)); }
        if (error) { if (path) sb.storage.from(BUG_BUCKET).remove([path]); return fail(error); }
        S.bugFile = null; S.reply = null; if (inp) inp.value = '';
        const d = await fetchBugs(); if (d) renderBugs(d, true); return;
      }
      case 'bug-del': {
        const m = (S.bugRows || []).find((x) => x.id === arg);
        const { error } = await sb.from('bug_messages').delete().eq('id', arg); if (error) return fail(error);
        if (m && m.image_path) sb.storage.from(BUG_BUCKET).remove([m.image_path]);
        const d = await fetchBugs(); if (d) renderBugs(d, true); return;
      }
      case 'home': if (needGroup()) return; if (!await updateMe({ status: 'home', walk_deadline: null, walk_to: null, ride_link: null, sos: false, place: null })) return; stopSharing(true); render(); toast("Home status saved to your circle", 'home'); return;
      case 'ok': if (!await updateMe({ walk_deadline: null, walk_to: null, ride_link: null })) return; render(); toast("OK status saved to your circle"); return;
      case 'add5': { const me = myRow(); const base = Math.max(Date.now(), new Date(me.walk_deadline).getTime()); if (!await updateMe({ walk_deadline: new Date(base + 5 * 60000).toISOString() })) return; render(); toast('Added 5 minutes', 'clock'); return; }
      case 'walk': if (needGroup()) return; return walkSheet();
      case 'walk-go': { const o = parseInt(($('#wMinOther') || {}).value, 10), min = o > 0 ? Math.min(180, o) : +(picked('#wMin') || 15), to = $('#wTo').value.trim() || 'Home'; closeSheet(); await updateMe({ status: 'on_way', walk_to: to, place: null, walk_deadline: new Date(Date.now() + min * 60000).toISOString() }); if (shareRule('trips')) startSharing(true); render(); $('#main').scrollTop = 0; toast('Your circle is with you', 'nav'); return; }
      case 'share': if (needGroup()) return; if (myRow()?.sharing || S.watchId != null) { stopSharing(true); toast('Location sharing is off', 'lock'); } else startSharing(false); if (S.tab === 'me') render(); return;
      case 'share-rule': ls.set('share.' + arg, shareRule(arg) ? '0' : '1'); if (arg === 'night') S.nightShared = false; return render();
      case 'noop': return;
      case 'call-112': toast('Demo: in the real app this calls 112', 'phone'); return;
      case 'sos-safe': closeSheet(); if (!await updateMe({ sos: false })) return; render(); toast("Your circle can see you're safe"); return;
      case 'sos-cancel': if (!await updateMe({ sos: false })) return; render(); toast("Your circle can see you're safe"); return;
      case 'nearby': return sisDemoStart();
      case 'safe-places': return safePlacesSheet();
      case 'fakecall': return fakeCall();
      case 'call-accept': return callAccept();
      case 'call-end': stopRing(); clearInterval(callT); $('#callLayer').innerHTML = ''; return;
      case 'notify': if ('Notification' in window && Notification.permission === 'default') { const r = await Notification.requestPermission(); if (r === 'granted') await pushEnable(); toast(r === 'granted' ? 'Alerts are on' : 'Alerts stay off', r === 'granted' ? 'bell' : 'alert'); render(); } else if (!('Notification' in window)) toast('Add Sis to your home screen to get alerts', 'bell');
        else if (Notification.permission === 'granted') { S.pushOk = await pushEnable(); toast(S.pushOk ? 'This phone is set up for alerts' : 'Could not set up alerts on this phone', S.pushOk ? 'bell' : 'alert'); render(); }
        return;
      case 'arrived': if (needGroup()) return; return arrivedSheet();
      case 'arrived-go': { const place = $('#aPlace').value.trim() || 'Arrived safely', withLoc = $('#aLoc').checked; closeSheet(); let patch = { status: 'out', place, walk_deadline: null, walk_to: null, ride_link: null }; if (withLoc) { const p = await locateOnce(); if (p) patch = { ...patch, ...p, located_at: new Date().toISOString() }; else toast('Could not get your location', 'alert'); } await updateMe(patch); render(); toast('Your circle knows you arrived'); return; }
      case 'date': if (needGroup()) return; return dateSheet();
      case 'date-go': { const who = $('#dWho').value.trim(), where = $('#dWhere').value.trim(), [hh, mm] = ($('#dTime').value || '22:00').split(':').map(Number); const d = new Date(); d.setHours(hh, mm, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1); const live = $('#dLoc').checked; closeSheet(); await updateMe({ status: 'out', place: where || null, walk_to: `Date${who ? ' with ' + who : ''}`, walk_deadline: d.toISOString() }); if (live) startSharing(true); render(); toast(`Check-in set for ${fmtTime(d)}`, 'heart'); return; }
      case 'ride': if (needGroup()) return; return rideSheet();
      case 'ride-go': { const plate = $('#rPlate').value.trim().toUpperCase(), from = $('#rFrom').value.trim(), dest = $('#rTo').value.trim(), min = (() => { const o = parseInt(($('#rMinOther') || {}).value, 10); return o > 0 ? Math.min(90, o) : +(picked('#rMin') || 20); })(), to = from && dest ? (from + ' → ' + dest) : dest || (from ? 'From ' + from : null); ls.set('rideDest', S.rideDest ? JSON.stringify({ lat: S.rideDest.lat, lng: S.rideDest.lng, until: Date.now() + (min + 30) * 60000 }) : ''); closeSheet(); await updateMe({ status: 'on_way', place: plate ? `Taxi ${plate}` : 'In a taxi', walk_to: to, ride_link: S.rideLink || null, walk_deadline: new Date(Date.now() + min * 60000).toISOString() }); if (shareRule('trips')) startSharing(true); render(); toast('Your circle is following your ride', 'car'); return; }
      case 'trip': await go('sisterhood'); return newEventSheet('trip');
      case 'filter': S.placeFilter = arg; document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c.dataset.act === 'filter:' + arg)); $('#placeList').innerHTML = placeListHTML(); updatePlacesMap(); return;
      case 'place': return placeSheet(arg);
      case 'add-place': return addPlaceSheet();
      case 'place-here': { $('#pWhere').textContent = 'Finding you…'; const p = await locateOnce(); if (!p) { $('#pWhere').textContent = 'Could not get your location. Pick on the map instead.'; return; } S.pendingPlace = p; $('#pWhere').innerHTML = `${ic('check')} Your current spot`; return; }
      case 'place-pick': { S.draftPlace = { name: $('#pName').value, kind: $('#pKind').value, area: $('#pArea').value }; closeSheet(); if (S.tab !== 'places') await go('places'); S.addMode = true; toast('Tap the map where the place is', 'pin'); return; }
      case 'place-save': {
        const name = $('#pName').value.trim(); if (!name) return toast('Add the name', 'alert'); if (!S.pendingPlace) return toast('Set where it is', 'alert');
        const { data, error } = await sb.from('places').insert({ name, kind: $('#pKind').value, area: $('#pArea').value.trim() || null, lat: S.pendingPlace.lat, lng: S.pendingPlace.lng }).select('*, reviews(*)').single();
        if (error) return fail(error);
        S.places.unshift(data); S.pendingPlace = null; S.draftPlace = null; if (S.tab === 'places') { $('#placeList').innerHTML = placeListHTML(); updatePlacesMap(); }
        toast('Place added. Now add your safety note.', 'pin'); return reviewSheet(data.id);
      }
      case 'review': return reviewSheet(arg);
      case 'place-map': {
        // the in-app Places map, centred on this place (tester feedback 14 Dec; before, only Google Maps)
        const p = S.places.find((x) => x.id === arg); if (!p) return;
        closeSheet(); S.q = ''; S.placeFilter = 'All';
        if (S.tab !== 'places') await go('places'); else render();
        const M = maps.places, box = $('#placesMap');
        if (box) box.scrollIntoView({ block: 'center', behavior: 'smooth' });
        if (M) {
          M.map.invalidateSize(); M.map.setView([p.lat, p.lng], 17);
          const ring = L.circleMarker([p.lat, p.lng], { radius: 24, color: '#7C4DFF', weight: 3, fill: false, interactive: false, className: 'placering' }).addTo(M.map);
          setTimeout(() => { try { M.map.removeLayer(ring); } catch (e) { /* map gone */ } }, 4000);
        }
        return;
      }
      case 'rate': S.review.rating = +arg; el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el)); return;
      case 'rtag-good': case 'rtag-bad': { const set = a === 'rtag-good' ? S.review.good : S.review.bad; el.classList.toggle('on'); set.has(arg) ? set.delete(arg) : set.add(arg); return; }
      case 'review-save': {
        if (!S.review.rating) return toast('Pick a score from 1 to 5 first', 'alert');
        const row = { place_id: S.review.id, user_id: S.user.id, author: S.name, rating: S.review.rating, feel: feelOf(S.review.rating), good: [...S.review.good], bad: [...S.review.bad], body: $('#rText').value.trim() || null };
        let { error } = await sb.from('reviews').upsert(row, { onConflict: 'place_id,user_id' });
        // until supabase/review-rating.sql has run there is no rating column: save the note without it
        if (error && /rating/.test(error.message || '')) { delete row.rating; ({ error } = await sb.from('reviews').upsert(row, { onConflict: 'place_id,user_id' })); }
        if (error) return fail(error);
        const id = S.review.id; await loadPlaces(); placeSheet(id); toast('Thank you. You just helped other women choose.', 'heart'); return;
      }
      case 'seg': S.seg = arg; return render();
      case 'pin': {
        const on = (S.pins || new Set()).has(arg);
        const r = on ? await sb.from('thread_pins').delete().eq('thread_id', arg).eq('user_id', S.user.id) : await sb.from('thread_pins').insert({ thread_id: arg, user_id: S.user.id });
        if (r.error) return fail(r.error);
        S.pins = S.pins || new Set(); if (on) S.pins.delete(arg); else S.pins.add(arg);
        render(); toast(on ? 'Removed from favourites' : 'Pinned to the top', 'check'); return;
      }
      case 'reply-to': { S.edit = null; S.reply = { id: arg, who: el.dataset.who || 'Sister' }; const bar = $('#replyBar'); if (bar) { bar.hidden = false; bar.innerHTML = `Replying to ${esc(S.reply.who)} <button data-act="reply-clear" aria-label="Cancel reply">✕</button>`; } const inp = $('#chatMsg') || $('#thReply') || $('#bugMsg'); if (inp) inp.focus(); return; }
      case 'reply-clear': { S.reply = null; const bar = $('#replyBar'); if (bar) { bar.hidden = true; bar.innerHTML = ''; } return; }
      case 'event-chat': { const e = S.events.find((x) => x.id === arg); if (!e) return; return openChat({ kind: 'event', id: arg, title: e.title, sub: eventCountLine(e) }); }
      case 'dm-open': { const [id, other, ...nm] = arg.split(':'); return openChat({ kind: 'dm', id, other, title: nm.join(':') || 'Sister', sub: 'Private chat' }); }
      case 'dm-new': return newChatSheet();
      case 'dm-start': {
        const [uid, ...nm] = arg.split(':'); const { data, error } = await sb.rpc('start_dm', { p_other: uid });
        if (error) return fail(error); return openChat({ kind: 'dm', id: data, other: uid, title: nm.join(':') || 'Sister', sub: 'Private chat' });
      }
      case 'dm-block': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to block. She can no longer message you.'; return; }
        const { error } = await sb.from('blocks').insert({ blocker: S.user.id, blocked: arg }); if (error && error.code !== '23505') return fail(error);
        clearInterval(S.chatT); closeSheet(); await loadSisterhood(); toast('Blocked', 'lock'); return;
      }
      case 'chat-send': {
        const c = S.chat, text = ($('#chatMsg').value || '').trim(); if (!c || !text) return toast('Write a message first', 'alert');
        if (S.edit) {
          const { error } = await sb.from(c.kind === 'dm' ? 'dm_messages' : 'event_messages').update({ body: text }).eq('id', S.edit.id); if (error) return fail(error);
          S.edit = null; $('#chatMsg').value = ''; growIn($('#chatMsg')); const bar = $('#replyBar'); if (bar) { bar.hidden = true; bar.innerHTML = ''; }
          const msgs = await fetchChat(c); if (msgs) renderChat(msgs); toast('Message updated', 'check'); return;
        }
        const row = c.kind === 'dm' ? { dm_id: c.id, body: text, reply_to: S.reply ? S.reply.id : null } : { event_id: c.id, author: S.name, body: text, reply_to: S.reply ? S.reply.id : null };
        const { error } = await sb.from(c.kind === 'dm' ? 'dm_messages' : 'event_messages').insert(row); if (error) return fail(error);
        S.reply = null; $('#chatMsg').value = ''; growIn($('#chatMsg')); const msgs = await fetchChat(c); if (msgs) { renderChat(msgs, true); chatToEnd(); } return;
      }
      case 'chat-del': {
        const c = S.chat; const { error } = await sb.from(c.kind === 'dm' ? 'dm_messages' : 'event_messages').delete().eq('id', arg); if (error) return fail(error);
        const msgs = await fetchChat(c); if (msgs) renderChat(msgs, true); return;
      }
      case 'hz-fold': { const bar = el.closest('.hzbar'); bar.classList.toggle('col'); ls.set('hzcol', bar.classList.contains('col') ? '1' : '0'); return; }
      case 'chat-menu': { const r = chatRows().find((x) => x.key === arg); if (r) chatMenuSheet(r); return; }
      case 'chat-menu-do': {
        const [what, key] = arg.split(':'); closeSheet();
        if (what === 'pin') { const on = !chatSt(key).p; chatPut(key, { p: on ? Date.now() : null, a: null }); render(); toast(on ? 'Pinned to the top' : 'Unpinned', 'check'); return; }
        if (what === 'arch') { const was = chatSt(key).a; chatPut(key, { a: was ? null : Date.now(), p: null }); render(); toast(was ? 'Moved back to chats' : 'Archived. A new message brings it back.', 'check'); return; }
        if (what === 'del') { const r = chatRows().find((x) => x.key === key); if (r) chatDeleteSheet(r); return; }
        return;
      }
      case 'chat-del-ask': { const r = chatRows().find((x) => x.key === arg); if (r) chatDeleteSheet(r); return; }
      case 'chat-del-me': chatPut(arg, { d: Date.now(), a: null }); closeSheet(); render(); toast('Chat deleted for you', 'check'); return;
      case 'chat-del-both': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to delete for both'; return; }
        el.disabled = true;
        const { error } = await sb.rpc('delete_dm', { p_dm: arg });
        if (error) { el.disabled = false; if (error.code === 'P0001') return toast('This chat has a report, so it can only be deleted for you', 'alert'); return fail(error); }
        chatPut(arg, { d: Date.now(), a: null }); closeSheet(); await refreshDms(); render(); toast('Chat deleted for both of you', 'check'); return;
      }
      case 'chat-edit': {
        const m = S.chatMsgs && S.chatMsgs[arg]; if (!m) return;
        S.edit = { id: arg }; S.reply = null;
        const bar = $('#replyBar'); if (bar) { bar.hidden = false; bar.innerHTML = 'Editing your message <button data-act="edit-clear" aria-label="Cancel edit">✕</button>'; }
        const inp = $('#chatMsg'); if (inp) { inp.value = m.body; growIn(inp); inp.focus(); } return;
      }
      case 'bug-edit': case 'reply-edit': {
        const m = ((a === 'bug-edit' ? S.bugRows : S.thRows) || []).find((x) => x.id === arg); if (!m) return;
        S.edit = { id: arg, kind: a === 'bug-edit' ? 'bug' : 'reply' }; S.reply = null;
        const bar = $('#replyBar'); if (bar) { bar.hidden = false; bar.innerHTML = 'Editing your message <button data-act="edit-clear" aria-label="Cancel edit">✕</button>'; }
        const inp = $(a === 'bug-edit' ? '#bugMsg' : '#thReply'); if (inp) { inp.value = m.body || ''; growIn(inp); inp.focus(); } return;
      }
      case 'edit-clear': { S.edit = null; const inp = $('#chatMsg') || $('#bugMsg') || $('#thReply'); if (inp) { inp.value = ''; growIn(inp); } const bar = $('#replyBar'); if (bar) { bar.hidden = true; bar.innerHTML = ''; } return; }
      case 'chat-more': { const r = el.closest('.crow'), was = r.classList.contains('open'); document.querySelectorAll('.crow.open').forEach((x) => x.classList.remove('open')); if (!was) r.classList.add('open'); return; }
      case 'chat-arch': { const was = chatSt(arg).a; chatPut(arg, { a: was ? null : Date.now(), p: null }); render(); toast(was ? 'Moved back to chats' : 'Archived. A new message brings it back.', 'check'); return; }
      case 'chat-del-row': { if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Sure?'; return; } chatPut(arg, { d: Date.now(), a: null }); render(); toast('Chat deleted for you', 'check'); return; }
      case 'chat-pin': { const on = !chatSt(arg).p; chatPut(arg, { p: on ? Date.now() : null, a: null }); render(); toast(on ? 'Pinned to the top' : 'Unpinned', 'check'); return; }
      case 'chat-arch-show': S.showArch = !S.showArch; return render();
      case 'past-show': S.showPast = !S.showPast; return render();
      case 'phone-ask-save': {
        const phone = ($('#aPhone').value || '').trim() || null; if (!phone) { closeSheet(); return; }
        const { error } = await sb.from('profiles').update({ phone }).eq('id', S.user.id); if (error) return fail(error);
        await sb.from('group_members').update({ phone }).eq('user_id', S.user.id);
        S.phone = phone; closeSheet(); await fetchMembers(); render(); toast('Saved'); return;
      }
      case 'home-set': closeSheet(); return go('me');
      case 'home-here': { const p = await locateOnce(); if (!p) return toast('Could not get your location. Check Location settings.', 'alert'); ls.set('home', JSON.stringify({ lat: p.lat, lng: p.lng })); render(); toast('Home saved on this phone only', 'home'); return; }
      case 'home-pick': S.homePick = true; await go('home'); toast('Tap the map where your home is', 'pin'); return;
      case 'home-clear': ls.set('home', ''); render(); toast('Home removed'); return;
      case 'around-locate': { const p = await hzLocate(); if (!p) return toast('Could not get your location. Check Location settings.', 'alert'); return; }
      case 'hz-new': S.hzDraft = { kind: null, note: '', pt: S.hzMe ? { lat: S.hzMe.lat, lng: S.hzMe.lng } : null }; return hzSheet();
      case 'hz-kind': { S.hzDraft.kind = arg; document.querySelectorAll('.hzk').forEach((b) => b.classList.toggle('on', b.dataset.act === 'hz-kind:' + arg)); return; }
      case 'hz-here': { $('#hzWhere').textContent = 'Finding you…'; const p = await hzLocate(true); if (!p) { $('#hzWhere').textContent = 'Could not get your location. Pick on the map instead.'; return; } S.hzDraft.pt = { lat: p.lat, lng: p.lng }; $('#hzWhere').innerHTML = `${ic('check')} Your current spot`; return; }
      case 'hz-pick': { S.hzDraft.note = $('#hzNote').value; closeSheet(); S.hzPick = true; toast('Tap the map where it is', 'pin'); return; }
      case 'hz-save': {
        const d = S.hzDraft || {}; d.note = ($('#hzNote') ? $('#hzNote').value : '').trim();
        if (!d.kind) return toast('Choose what you saw', 'alert'); if (!d.pt) return toast('Set where it is', 'alert');
        const { error } = await sb.from('hazards').insert({ kind: d.kind, note: d.note || null, lat: d.pt.lat, lng: d.pt.lng });
        if (error) return fail(error);
        S.hzDraft = null; closeSheet(); await loadHazards();
        const M = maps.around; if (M) M.map.setView([d.pt.lat, d.pt.lng], 16);
        toast('Added to the map. Thank you, sister.', 'users'); return;
      }
      case 'hz-vote': {
        const [id, v] = arg.split(':');
        const { error } = await sb.from('hazard_votes').upsert({ hazard_id: id, user_id: S.user.id, still: v === '1' }, { onConflict: 'hazard_id,user_id' });
        if (error) return fail(error);
        closeSheet(); await loadHazards(); toast(v === '1' ? 'Thanks, it stays on the map' : 'Thanks, it goes if others agree'); return;
      }
      case 'report': { const [k, id] = arg.split(':'); return reportSheet(k, id); }
      case 'report-send': {
        const [k, id] = arg.split(':');
        const { error } = k === 'dm_msg' ? await sb.rpc('report_dm_message', { p_msg: id, p_reason: $('#repReason').value, p_note: $('#repNote').value.trim() || null }) : await sb.from('reports').insert({ reporter: S.user.id, kind: k, target_id: id, reason: $('#repReason').value, note: $('#repNote').value.trim() || null });
        if (error && error.code !== '23505') return fail(error);
        closeSheet(); toast(error ? 'You already reported this. Thank you.' : 'Thank you. We will look at it.', 'check'); return;
      }
      case 'person-block': {
        return openSheet(`${sheetHead('Block ' + esc(el.dataset.who || 'her') + '?')}
          <p class="muted">You will stop seeing her topics, replies and event messages, and you can no longer message each other. She is not told. You can unblock her later in Profile, Blocked people.</p>
          <button class="btn danger block" data-act="person-block-go:${esc(arg)}">Block</button>
          <button class="btn ghost block" data-act="close">Cancel</button>`);
      }
      case 'person-block-go': {
        const { error } = await sb.from('blocks').insert({ blocker: S.user.id, blocked: arg }); if (error && error.code !== '23505') return fail(error);
        clearInterval(S.chatT); closeSheet(); await loadSisterhood(); toast('Blocked. Undo in Profile, Blocked people.', 'lock'); return;
      }
      case 'blocked-open': return blockedSheet();
      case 'unblock': {
        const { error } = await sb.from('blocks').delete().eq('blocker', S.user.id).eq('blocked', arg); if (error) return fail(error);
        await loadSisterhood(); toast('Unblocked'); return blockedSheet();
      }
      case 'warn-ack': { await sb.rpc('ack_warning', { p_id: arg }); closeSheet(); return; }
      case 'mod-open': return modSheet();
      case 'mod-paused': return pausedSheet();
      case 'mod-act': {
        const [what, i] = arg.split(':'); const r = (S.modRows || [])[+i]; if (!r) return;
        const reason = (($(`#modWhy${i}`) || {}).value || '').trim();
        if (/^(warn|pause|ban)$/.test(what) && reason.length < 3) return toast('Write the reason she will see', 'alert');
        const sure = { remove: 'Tap again to remove it for everyone', pause: 'Tap again to pause her for 7 days', ban: 'Tap again to pause her until you lift it', del: 'Tap again to delete her account and all her data. This cannot be undone.' }[what];
        if (sure && !el.dataset.sure) { el.dataset.sure = '1'; el.textContent = sure; return; }
        let res = { error: null }, outcome = 'dismissed';
        if (what === 'remove') { const table = { event: 'events', thread: 'threads', reply: 'thread_replies', hazard: 'hazards', event_msg: 'event_messages', dm_msg: 'dm_messages' }[r.kind]; res = await sb.from(table).delete().eq('id', r.target_id); outcome = 'removed'; }
        if (what === 'warn') { res = await sb.rpc('admin_warn', { p_user: r.target_user, p_reason: reason }); outcome = 'warned'; }
        if (what === 'pause' || what === 'ban') { res = await sb.rpc('admin_suspend', { p_user: r.target_user, p_reason: reason, p_days: what === 'pause' ? 7 : null }); outcome = 'paused'; }
        if (what === 'del') { res = await sb.rpc('admin_delete_user', { p_user: r.target_user }); outcome = 'deleted'; }
        if (res.error) { if (res.error.code === 'P0001') return toast(res.error.message, 'alert'); return fail(res.error); }
        const z = await sb.rpc('admin_resolve', { p_kind: r.kind, p_target: r.target_id, p_outcome: outcome }); if (z.error) return fail(z.error);
        toast({ dismissed: 'Closed', removed: 'Removed and closed', warned: 'Warning sent', paused: 'Account paused', deleted: 'Account deleted' }[outcome]); return modSheet();
      }
      case 'mod-lift': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to lift the pause'; return; }
        const { error } = await sb.rpc('admin_lift', { p_user: arg }); if (error) return fail(error);
        toast('Pause lifted'); return pausedSheet();
      }
      case 'mod-del': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to remove for everyone.'; return; }
        const [k, id] = arg.split(':'); const table = { event: 'events', thread: 'threads', reply: 'thread_replies', hazard: 'hazards', event_msg: 'event_messages' }[k];
        const { error } = await sb.from(table).delete().eq('id', id); if (error) return fail(error);
        closeSheet(); await loadSisterhood(); toast('Removed'); return;
      }
      case 'thread-example': $('#thTitle').value = el.dataset.v; return;
      case 'thread-open': return openThread(arg);
      case 'new-thread': return newThreadSheet();
      case 'thread-save': {
        const title = $('#thTitle').value.trim(); if (!title) return toast('Give the thread a title', 'alert');
        const { error } = await sb.from('threads').insert({ created_by: S.user.id, author: S.name, title, body: $('#thBody').value.trim() || null });
        if (error) return fail(error); closeSheet(); S.seg = 'threads'; await loadSisterhood(); toast('Thread posted', 'users'); return;
      }
      case 'th-attach': { const p = $('#thPick'); if (p) p.click(); return; }
      case 'reply-send': {
        const text = $('#thReply').value.trim(), file = S.thFile;
        if (S.edit && S.edit.kind === 'reply') {
          const m = (S.thRows || []).find((x) => x.id === S.edit.id);
          if (!text && !(m && m.media_path)) return toast('Write a reply first', 'alert');
          const { data, error } = await sb.from('thread_replies').update({ body: text }).eq('id', S.edit.id).select('id'); if (error) return fail(error);
          if (!data || !data.length) return toast('Could not edit this message', 'alert');
          await loadSisterhood(); await openThread(arg); toast('Message updated', 'check'); return;
        }
        if (!text && !file) return toast('Write a reply first', 'alert');
        const row = { thread_id: arg, created_by: S.user.id, author: S.name, body: text, reply_to: S.reply ? S.reply.id : null };
        if (file) {
          const video = /^video\//.test(file.type);
          let blob = file, ext = (file.name.split('.').pop() || 'mp4').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'mp4', type = file.type || 'video/mp4';
          if (!video) { blob = null; try { blob = await shrinkImage(file); } catch (e) { /* unreadable image */ } if (!blob) return toast('Could not read that image', 'alert'); ext = 'jpg'; type = 'image/jpeg'; }
          if (blob.size > TOPIC_MAX) return toast('That file is over 50 MB', 'alert');
          row.media_path = `${arg}/${S.user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`; row.media_type = type;
          if (video) toast('Uploading the video…', 'clock');
          const up = await sb.storage.from(TOPIC_BUCKET).upload(row.media_path, blob, { contentType: type }); if (up.error) return fail(up.error);
        }
        const { error } = await sb.from('thread_replies').insert(row);
        if (error) { if (row.media_path) sb.storage.from(TOPIC_BUCKET).remove([row.media_path]); return fail(error); }
        S.reply = null; S.thFile = null; await loadSisterhood(); return openThread(arg, true);
      }
      case 'reply-del': { const [rid, tid] = arg.split(':'); const m = (S.thRows || []).find((x) => x.id === rid); const { error } = await sb.from('thread_replies').delete().eq('id', rid); if (error) return fail(error); if (m && m.media_path) sb.storage.from(TOPIC_BUCKET).remove([m.media_path]); await loadSisterhood(); return openThread(tid); }
      case 'thread-del': { if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to delete this thread and its replies.'; return; } const { error } = await sb.from('threads').delete().eq('id', arg); if (error) return fail(error); closeSheet(); await loadSisterhood(); toast('Thread deleted'); return; }
      case 'event-open': return eventSheet(arg);
      case 'new-event': return newEventSheet(arg);
      case 'event-join': { const { error } = await sb.rpc('join_event', { p_event: arg, p_name: S.name }); if (error) return fail(/full/i.test(error.message || '') ? new Error('This event is full') : error); await loadSisterhood(); if ($('#sheet').classList.contains('on')) eventSheet(arg); toast("You're in", 'check'); return; }
      case 'event-leave': { const { error } = await sb.from('event_members').delete().eq('event_id', arg).eq('user_id', S.user.id); if (error) return fail(error); await loadSisterhood(); if ($('#sheet').classList.contains('on')) eventSheet(arg); return; }
      case 'event-cancel': { if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to cancel this event for everyone.'; return; } const { error } = await sb.from('events').delete().eq('id', arg); if (error) return fail(error); closeSheet(); await loadSisterhood(); toast('Event cancelled'); return; }
      case 'event-save': {
        const title = $('#eTitle').value.trim(); if (!title) return toast('Give the event a title', 'alert');
        const when = new Date($('#eWhen').value); if (isNaN(when) || when.getTime() < Date.now()) return toast('Pick a time in the future', 'alert');
        const cap = parseInt($('#eCap').value, 10) || null; if (cap !== null && (cap < 2 || cap > 100)) return toast('Spots: between 2 and 100', 'alert');
        const { data, error } = await sb.from('events').insert({ created_by: S.user.id, organizer: S.name, title, kind: 'meetup', starts_at: when.toISOString(), place: $('#ePlace').value.trim() || null, capacity: cap, description: $('#eDesc').value.trim() || null }).select().single();
        if (error) return fail(error);
        await sb.rpc('join_event', { p_event: data.id, p_name: S.name }); closeSheet(); await loadSisterhood(); toast('Plan created', 'users'); return;
      }
      case 'feedback': return feedbackSheet();
      case 'tour-go': { const b = $('#tour'); if (b) b.remove(); return helpGuide(0); }
      case 'tour-next': return tourShow((S.tour ?? -1) + 1);
      case 'tour-skip': return tourEnd();
      case 'tour-replay': return tourWelcome();
      case 'tour-notify': {
        if ('Notification' in window && Notification.permission === 'default') { const r = await Notification.requestPermission(); if (r === 'granted') await pushEnable(); toast(r === 'granted' ? 'Alerts are on' : 'Alerts stay off', 'bell'); }
        else if ('Notification' in window && Notification.permission === 'granted') toast('Alerts are already on', 'bell');
        else toast('Alerts need sis. on your Home Screen (iPhone) or allowed in browser settings', 'bell');
        return tourShow((S.tour ?? -1) + 1);
      }
      case 'fb-multi': el.classList.toggle('on'); return;
      case 'fb-send': {
        const fb = { device: picked('#fbDevice') || null, setup: picked('#fbSetup') || null, alerts: picked('#fbAlerts') || null, tried: [...document.querySelectorAll('#fbTried .on')].map((b) => b.dataset.v), ease: picked('#fbEase') ? parseInt(picked('#fbEase'), 10) : null, liked: $('#fbLiked').value.trim() || null, issues: $('#fbIssues').value.trim() || null, use_often: picked('#fbUse') || null, would_pay: picked('#fbPay') || null };
        if (!fb.device && !fb.setup && !fb.alerts && !fb.tried.length && !fb.ease && !fb.liked && !fb.issues && !fb.use_often && !fb.would_pay) return toast('Add at least one answer', 'alert');
        el.disabled = true;
        const { error } = await sb.from('feedback').insert(fb);
        if (error) { el.disabled = false; if (error.code === 'P0001') return toast('Please wait a few minutes before sending more', 'alert'); return fail(error); }
        openSheet(`${sheetHead('Thank you, sis!')}<p class="muted">Your answers help us make sis. safer and cozier for everyone. With love, sis.</p><button class="btn block" data-act="close">Done</button>`);
        return;
      }
      case 'edit-profile': return profileSheet();
      case 'profile-save': {
        const name = $('#eName').value.trim(), phone = $('#ePhone').value.trim() || null; if (!name) return toast('Add your first name', 'alert');
        const { error } = await sb.from('profiles').update({ name, phone }).eq('id', S.user.id); if (error) return fail(error);
        await sb.from('group_members').update({ name, phone }).eq('user_id', S.user.id);
        S.name = name; S.phone = phone || ''; ls.set('name', name); closeSheet(); await fetchMembers(); render(); toast('Saved'); return;
      }
      case 'toggle-auto': S.auto = !S.auto; ls.set('auto', S.auto ? '1' : '0'); if (S.auto) S.mode = autoMode(); return render();
      case 'invite-open': return appInviteSheet();
      case 'invite-new': { const { error } = await sb.rpc('create_invite'); if (error) { if (error.code === 'P0001') return toast('You have used all your invites.', 'alert'); return fail(error); } return appInviteSheet(); }
      case 'invite-share': return shareInvite(arg);
      case 'show-code': { const r = $('#codeRow'); if (r) r.hidden = false; el.hidden = true; return; }
      case 'member-remove': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again'; return; }
        const { error } = await sb.rpc('remove_circle_member', { p_group: S.gid, p_user: arg }); if (error) return fail(error);
        await fetchMembers(); render(); toast('Removed from the circle', 'users'); return;
      }
      case 'circle-leave': { if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to leave this circle'; return; } return leaveGroup(S.gid); }
      case 'circle-delete': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to delete this circle for everyone'; return; }
        const gid = S.gid; stopSharing(true);
        const { error } = await sb.rpc('delete_circle', { p_group: gid }); if (error) return fail(error);
        S.groups = S.groups.filter((g) => g.id !== gid); await selectGroup(S.groups[0]?.id || null); render(); toast('Circle deleted', 'check'); return;
      }
      case 'circle-invite-new': {
        const rg = S.inviteG || S.group; if (!rg) return;
        el.disabled = true;
        const { data, error } = await sb.rpc('create_circle_invite', { p_group: rg.id });
        if (error) { el.disabled = false; if (error.code === 'P0001' && /circle_ended/.test(error.message || '')) return toast('This circle has ended', 'alert'); return fail(error); }
        const row = Array.isArray(data) ? data[0] : data; if (!row || !row.code) { el.disabled = false; return fail(new Error('no invite code')); }
        S.circleInv = { gid: rg.id, code: row.code };
        inviteSheet(rg); toast('New invite link ready', 'link'); return;
      }
      case 'circle-invite-cancel': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again. Those links will stop working'; return; }
        const rg = S.inviteG || S.group; if (!rg) return;
        const { data, error } = await sb.rpc('cancel_circle_invites', { p_group: rg.id }); if (error) return fail(error);
        S.circleInv = null; inviteSheet(rg); toast(`${data || 0} ${data === 1 ? 'invite' : 'invites'} cancelled`, 'check'); return;
      }
      case 'invite-go': return doInvite();
      case 'invite-out': await sb.auth.signOut(); location.reload(); return;
      case 'signout': if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to sign out. Your circles stay, but this device forgets you.'; return; } stopSharing(true); await sb.auth.signOut(); location.reload(); return;
      case 'delete-account': {
        if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again to permanently delete your account and all your data. This cannot be undone.'; return; }
        stopSharing(true);
        const { error } = await sb.rpc('delete_my_account'); if (error) return fail(error);
        try { await sb.auth.signOut(); } catch (e) { /* account is already gone */ }
        try { Object.keys(localStorage).filter((k) => k.startsWith('sis.')).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* storage blocked */ }
        location.reload(); return;
      }
    }
  } catch (err) { fail(err); } finally { if (lock) sendBusy.delete(lock); }
});

/* ---------------- ticking: timers, overdue checks, auto mode ---------------- */
let lastPhase = null;
function tick() {
  const me = myRow();
  if (me?.walk_deadline) {
    const dl = new Date(me.walk_deadline).getTime(), now = Date.now();
    const phase = now < dl ? 'walking' : now < dl + 60000 ? 'confirm' : 'alerted';
    if (phase !== lastPhase) { lastPhase = phase; if (phase === 'confirm') { beep(); try { navigator.vibrate && navigator.vibrate([400, 200, 400]); } catch (e) { /* no vibration */ } } refreshLive(); }
    const t = $('#walkTime'); if (t) t.textContent = mmss((dl - now) / 1000);
    const c = $('#confirmTime'); if (c) c.textContent = mmss((dl + 60000 - now) / 1000);
  } else lastPhase = null;
  if (Date.now() % 5000 < 1000) { checkAlerts(); if (S.tab === 'home') { const bn = $('#banners'); if (bn) bn.innerHTML = bannersHTML(); } renderTabs(); }
  if (groupEnded() && S.watchId != null) { stopSharing(true); toast('Circle ended. Location sharing is off.', 'lock'); render(); }
  if (S.auto && Date.now() % 30000 < 1000) { const m = autoMode(); if (m !== S.mode) { S.mode = m; render(); } }
}


/* ---------------- messenger-like chat: keyboard fit, keep the keyboard open, notification taps ---------------- */
function openChatById(id, mid) {
  if (mid !== undefined) setJump(mid);
  if (id.indexOf('topic-') === 0) {
    if (!LIVE || !S.user) return false;
    const tid = id.slice(6);
    (async () => { if (!(S.threads || []).some((t) => t.id === tid)) await loadSisterhood(); openThread(tid, true); })();
    return true;
  }
  if (id === 'tester') { if (!LIVE || !S.user) return false; const b = document.createElement('button'); b.dataset.act = 'bug-open'; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); return true; }
  const dm = (S.dms || []).find((d) => d.id === id);
  const act = dm ? `dm-open:${dm.id}:${dm.other}:${esc(dm.other_name || 'Sister')}` : (S.events || []).some((e) => e.id === id) ? `event-chat:${id}` : null;
  if (!act) return false;
  const b = document.createElement('button'); b.dataset.act = act; b.hidden = true;
  document.body.appendChild(b); b.click(); b.remove();
  return true;
}
(function () {
  const m = /msg-([0-9a-f-]{36})/.exec(location.hash);
  const tp = /#(topic-[0-9a-f-]{36})/.exec(location.hash), jm = /[#&]m=([\w-]{1,64})/.exec(location.hash);
  if (jm) S.pendingJump = jm[1];
  if (m) S.pendingChat = m[1];
  else if (tp) S.pendingChat = tp[1];
  else if (/^#tester\b/.test(location.hash)) S.pendingChat = 'tester';
  if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.type === 'open-chat' && d.id) { document.querySelectorAll('.imgview').forEach((v) => v.remove()); backGuard.settle(); if (!openChatById(d.id, d.mid || '')) { S.pendingChat = d.id; S.pendingJump = d.mid || ''; } }
    if (d.type === 'push' && typeof d.tag === 'string' && d.tag.indexOf('home-') === 0) homeBanner(d.tag.slice(5), String(d.body || '').replace(/ is home\.?$/, ''));
    if (d.type === 'push' && typeof d.tag === 'string') {
      const id = d.tag.indexOf('msg-') === 0 ? d.tag.slice(4) : d.tag === 'tester' || d.tag.indexOf('topic-') === 0 ? d.tag : null;
      if (id && LIVE && S.user) onMsgPush(id, d.mid || '');
    }
  });
  // photos in chats open full screen inside the app (a link opened a browser sheet with the storage address and white edges)
  document.addEventListener('click', (e) => {
    const img = e.target.closest && e.target.closest('img.zoomable'); if (!img) return;
    e.preventDefault(); e.stopPropagation();
    const ph = document.getElementById('phone') || document.body;
    const v = document.createElement('div'); v.className = 'imgview'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'Photo');
    v.innerHTML = `<img src="${esc(img.currentSrc || img.src)}" alt="${esc(img.alt || 'Photo')}"><button class="imgx" aria-label="Close">${ic('x')}</button>`;
    v.onclick = () => { v.remove(); backGuard.settle(); };
    ph.appendChild(v); backGuard.open();
  }, true);
  document.addEventListener('mousedown', (e) => {
    if (e.target.closest('.composer .btn')) e.preventDefault();
  });
  const vv = window.visualViewport; if (!vv) return;
  const fit = () => {
    const root = document.documentElement;
    root.style.setProperty('--vvh', vv.height + 'px');
    root.style.setProperty('--vvt', vv.offsetTop + 'px');
    const sh = $('#sheet');
    if (sh && sh.classList.contains('full') && sh.classList.contains('on')) { if (window.scrollY || window.scrollX) window.scrollTo(0, 0); if (document.activeElement && document.activeElement.closest('.composer')) chatToEnd(); }
  };
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit();
})();

init();
