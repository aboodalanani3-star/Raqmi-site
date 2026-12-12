// Raqmi launch film: a lacquered Qatari plate on a black mirror, directed by the scroll bar.
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from './vendor/jsm/geometries/RoundedBoxGeometry.js';
import { Reflector } from './vendor/jsm/objects/Reflector.js';
import { EffectComposer } from './vendor/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './vendor/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './vendor/jsm/postprocessing/OutputPass.js';
import Lenis from './vendor/lenis.mjs';

const loadbar = document.getElementById('loadbar');
const setLoad = (v) => { if (loadbar) loadbar.style.width = `${v}%`; };
setLoad(20);

/* ---------------- Web app link ---------------- */
// Set this to the web app's address (e.g. 'https://app.raqmi.qa') once it is live.
// Until then, "Open Raqmi" buttons go to the download section and app-only links are hidden.
const APP_URL = '';
document.querySelectorAll('a[href^="https://app.raqmi.qa"]').forEach((a) => {
  if (APP_URL) { a.href = a.href.replace('https://app.raqmi.qa', APP_URL); return; }
  if (a.closest('.foot') || a.closest('#download')) a.remove(); else a.setAttribute('href', '#download');
});

/* ---------------- Listing form ---------------- */
// Raqmi's WhatsApp number in international format without '+', e.g. '97455550000'.
const WHATSAPP = '97455787657';

const EN = {
  name: 'Raqmi', navHow: 'How it works', navCredits: 'Credits', navReq: 'Requests', open: 'Open Raqmi',
  c1a: 'Every number', c1b: 'has a story.', c1p: "Qatar's special licence plates and phone numbers, in one place.",
  c2a: 'Special plates.', c2b: 'No middlemen.', c2p: 'Private, transport and motorbike plates, from 3 to 6 digits. Every listing is checked against Metrash proof of ownership before it goes live.',
  c3a: 'And phone numbers', c3b: 'people remember.', c3p: 'Special Ooredoo and Vodafone numbers, transferred officially at the operator.',
  c4a: 'A whole market.', c4b: 'In your pocket.', c4p: "Browse and search by digits, or post what you're looking for and let sellers come to you.",
  c5a: 'Pay only', c5b: 'when you connect.', c5p: 'One credit is one riyal. Posting is free.', c5x: 'to unlock any number', c5y: 'for 3-digit plates',
  c6p: 'Your special number starts here.', get: 'Get the app', web: 'Browse on the web',
  howT: 'Three steps, no middlemen',
  s1t: 'List or request', s1p: 'Add your plate or phone number with Metrash proof of ownership, or post a request such as "any 3-digit plate that starts and ends with 7".',
  s2t: 'Unlock the contact', s2p: 'Found the one? Unlock the seller or buyer with your credits. It stays visible to you for good.',
  s3t: 'Transfer officially', s3p: 'Talk directly and complete the transfer through Metrash or the Traffic Department, or at the operator for phone numbers.',
  crT: 'One credit = one riyal', crP: 'Pay only when you want to get in touch. No subscriptions, no commission on the sale. Your first top-up starts at 10 credits, then 5 at a time.',
  p1: 'to unlock any plate with 4 digits or more, or any phone number', p2: 'to unlock the owner of a 3-digit plate, for sale or wanted', p3: 'to post a listing or a request',
  rqT: "Can't find it? Ask for it",
  rqP: 'Post what you want and your budget. Sellers see your request and reach out, and Raqmi shows you matching listings as soon as they go live.',
  wants: 'Looking for', budget: 'Budget up to',
  dlT: 'Get Raqmi', dlP: 'Coming soon to iPhone and Android. On the web now.', soon: 'Coming soon on',
  safety: 'Never pay before the transfer is approved in Metrash. Raqmi is a listings platform and is not a party to any sale.',
  copy: '© 2026 Raqmi. All rights reserved.', terms: 'Terms of use', privacy: 'Privacy',
  navList: 'List yours', listFree: 'List for free', howBtn: 'How it works',
  lsT: 'List your plate or number for free', lsP: 'Send the details and the Raqmi team will get in touch to publish your listing. Listing is free for individuals and dealers during launch.',
  lsA: 'No commission on the sale', lsB: 'Ownership checked before publishing', lsC: 'Dealers: add all your plates at once',
  fSell: 'Selling', fWant: 'Looking for', fDealer: 'Dealer', fType: 'Type', tPrivate: 'Private plate', tTransport: 'Transport plate', tBike: 'Motorbike plate', tPhone: 'Phone number',
  fNum: 'Number', fPrice: 'Asking price or budget (QAR)', fName: 'Your name or showroom', fSend: 'Send on WhatsApp',
  fNote: 'Opens WhatsApp with the message ready. Nothing is stored on this site.',
};
const AR = {};
document.querySelectorAll('[data-i]').forEach((el) => { AR[el.dataset.i] = el.textContent; });

let lang = 'ar';
try { if (localStorage.getItem('raqmi.lang') === 'en') lang = 'en'; } catch { /* storage blocked */ }
const langBtn = document.getElementById('lang');
function applyLang() {
  const d = lang === 'en' ? EN : AR;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'رقمي Raqmi | لوحات وأرقام مميزة في قطر' : 'Raqmi رقمي | Special plates and numbers in Qatar';
  document.querySelectorAll('[data-i]').forEach((el) => { if (d[el.dataset.i]) el.textContent = d[el.dataset.i]; });
  langBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
  try { localStorage.setItem('raqmi.lang', lang); } catch { /* private mode */ }
}
const menuBtn = document.getElementById('menu');
const navEl = document.querySelector('.nav');
menuBtn.addEventListener('click', () => { const open = navEl.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', open); });
document.querySelectorAll('.links a').forEach((a) => a.addEventListener('click', () => { navEl.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }));
langBtn.addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); });
applyLang();

/* ---------------- Textures ---------------- */
const W = 2048, H = 460, BAND = 380, TOOTH = 46;
function mk(s = 1, w = W, h = H) {
  const c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
  const g = c.getContext('2d'); g.scale(s, s); return [c, g];
}
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const spacing = (g, px) => { if ('letterSpacing' in g) g.letterSpacing = `${px}px`; };

function serration(g) {
  const n = 9, step = H / n;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(BAND, 0);
  for (let i = 0; i < n; i++) { g.lineTo(BAND + TOOTH, step * i + step / 2); g.lineTo(BAND, step * (i + 1)); }
  g.lineTo(0, H); g.closePath();
}
const isPhone = (t) => /^\d{8}$/.test(t);
const shown = (t) => (isPhone(t) ? `${t.slice(0, 4)} ${t.slice(4)}` : t);
function fitDigits(g, text, room, max) {
  let size = max;
  do { g.font = `700 ${size}px "Barlow Condensed"`; size -= 10; } while (g.measureText(text).width > room && size > 100);
  return size + 10;
}
// Plate face, or the black glass card used for phone numbers. `relief` draws the height map instead.
function drawFace(text, { relief = false, s = 1, type = 'private' } = {}) {
  const [c, g] = mk(s);
  const black = type === 'transport'; // transport (truck) plates are black with white digits
  const ink = relief || black ? '#fff' : '#0e0e0e';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (isPhone(text)) {
    if (relief) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.filter = 'blur(2px)'; } else {
      const bg = g.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#1b1b1f'); bg.addColorStop(0.5, '#0b0b0d'); bg.addColorStop(1, '#16161a');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
    }
    const gold = g.createLinearGradient(0, H * 0.2, 0, H * 0.8);
    gold.addColorStop(0, '#fff1c8'); gold.addColorStop(0.5, '#d9a84e'); gold.addColorStop(1, '#f3d58f');
    g.fillStyle = relief ? '#fff' : gold;
    g.font = '600 70px "Barlow Condensed"'; spacing(g, 12); g.fillText('+974', 210, H / 2 + 4);
    const size = fitDigits(g, shown(text), W - 560, 300); spacing(g, 18);
    g.fillText(shown(text), W / 2 + 140, H / 2 + size * 0.04);
    g.strokeStyle = relief ? '#fff' : 'rgba(241,208,138,.55)'; g.lineWidth = 4; spacing(g, 0);
    g.strokeRect(30, 30, W - 60, H - 60);
    g.fillRect(380, H * 0.3, 3, H * 0.4);
    return relief ? tex(c, false) : tex(c);
  }
  if (relief) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.filter = 'blur(3px)'; } else {
    const base = g.createLinearGradient(0, 0, 0, H);
    base.addColorStop(0, black ? '#1c1c1e' : '#ffffff'); base.addColorStop(1, black ? '#0a0a0b' : '#e9e7e1');
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    const mar = g.createLinearGradient(0, 0, BAND, H);
    mar.addColorStop(0, '#9b1a41'); mar.addColorStop(1, '#6a0e2a');
    g.fillStyle = mar; serration(g); g.fill();
  }
  g.fillStyle = relief ? '#fff' : '#fff';
  g.font = '700 118px "Readex Pro"'; g.fillText('قطر', BAND / 2, H * 0.36);
  g.font = '700 84px "Barlow Condensed"'; spacing(g, 10); g.fillText('QATAR', BAND / 2 + 5, H * 0.7);
  const t = shown(text); const size = fitDigits(g, t, W - BAND - TOOTH - 180, 350); spacing(g, 14);
  g.fillStyle = ink;
  g.fillText(t, BAND + TOOTH + (W - BAND - TOOTH) / 2, H / 2 + size * 0.04);
  g.lineWidth = 18; g.strokeStyle = ink; g.strokeRect(24, 24, W - 48, H - 48);
  return relief ? tex(c, false) : tex(c);
}
function drawBack() {
  const [c, g] = mk();
  const grd = g.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, '#3f0819'); grd.addColorStop(0.5, '#7a1232'); grd.addColorStop(1, '#3f0819');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#d9b36a'; g.lineWidth = 4; g.strokeRect(44, 44, W - 88, H - 88);
  g.lineWidth = 2; g.strokeRect(60, 60, W - 120, H - 120);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const gold = g.createLinearGradient(0, H * 0.25, 0, H * 0.75);
  gold.addColorStop(0, '#f6dfa6'); gold.addColorStop(0.5, '#c9973a'); gold.addColorStop(1, '#f1d08a');
  g.fillStyle = gold;
  g.font = '500 170px "Readex Pro"'; g.fillText('رقمي', W * 0.3, H / 2);
  spacing(g, 40); g.font = '600 170px "Barlow Condensed"'; g.fillText('RAQMI', W * 0.7, H / 2 + 6);
  g.fillRect(W / 2 - 1, H * 0.3, 2, H * 0.4);
  return tex(c);
}
function drawCoin(n, relief) {
  const S = 1024, [c, g] = mk(1, S, S), m = S / 2;
  if (relief) { g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.filter = 'blur(2px)'; } else {
    const r = g.createRadialGradient(m * 0.7, m * 0.6, 0, m, m, m);
    r.addColorStop(0, '#fff0c2'); r.addColorStop(0.45, '#e1b257'); r.addColorStop(1, '#9c6b20');
    g.fillStyle = r; g.fillRect(0, 0, S, S);
  }
  const ink = relief ? '#fff' : 'rgba(110,70,10,.55)';
  g.strokeStyle = relief ? '#fff' : ink; g.lineWidth = 14;
  g.beginPath(); g.arc(m, m, m * 0.86, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.arc(m, m, m * 0.62, 0, Math.PI * 2); g.stroke();
  g.fillStyle = relief ? '#fff' : '#b98632';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 400px "Barlow Condensed"'; g.fillText(String(n), m, m + 14);
  g.fillStyle = relief ? '#fff' : ink;
  g.font = '600 62px "Barlow Condensed"'; spacing(g, 18); g.fillText('CREDITS', m, m * 1.74);
  spacing(g, 0); g.font = '600 58px "Readex Pro"'; g.fillText('رصيد', m, m * 0.3);
  return relief ? tex(c, false) : tex(c);
}
function radial(stops, size = 256) {
  const [c, g] = mk(1, size, size); const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => r.addColorStop(o, col)); g.fillStyle = r; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ---------------- Renderer and studio ---------------- */
const mobile = matchMedia('(max-width: 900px), (pointer: coarse)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
let dpr = Math.min(devicePixelRatio, mobile ? 1.5 : 1.25);
renderer.setPixelRatio(dpr);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const NIGHT = new THREE.Color(0x12040a);
scene.background = (() => {
  const [c, g] = mk(1, 64, 512);
  const l = g.createLinearGradient(0, 0, 0, 512);
  l.addColorStop(0, '#080105'); l.addColorStop(0.4, '#1c0610'); l.addColorStop(0.6, '#14040b'); l.addColorStop(1, '#12040a');
  g.fillStyle = l; g.fillRect(0, 0, 64, 512);
  return tex(c);
})();
scene.fog = new THREE.Fog(NIGHT, 14, 34);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;

const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

const key = new THREE.SpotLight(0xfff0d8, 200, 40, 0.5, 0.7, 1.6);
key.position.set(2, 8, 7); scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0xff3d72, 2.2); rim.position.set(-6, 2, -6); scene.add(rim);
const rim2 = new THREE.DirectionalLight(0xf1d08a, 1.4); rim2.position.set(6, 1, -5); scene.add(rim2);
const fill = new THREE.DirectionalLight(0xffe6c4, 0.35); fill.position.set(-3, 1, 8); scene.add(fill);

const FLOOR = -1.05;
let mirror = null;
const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ color: 0x12040a }));
floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR; scene.add(floor);
if (!mobile) {
  floor.visible = false;
  mirror = new Reflector(new THREE.PlaneGeometry(60, 60), {
    textureWidth: Math.min(768, innerWidth * 0.6), textureHeight: Math.min(768, innerHeight * 0.6), color: 0x6a6a6a, clipBias: 0.003,
  });
  mirror.rotation.x = -Math.PI / 2; mirror.position.y = FLOOR; scene.add(mirror);
}
// Over the mirror, a dark veil that leaves a soft clear pool under the plate and melts into night.
const veil = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({
  map: radial([[0, mobile ? 'rgba(18,4,10,.55)' : 'rgba(18,4,10,.25)'], [0.12, 'rgba(18,4,10,.55)'], [0.4, 'rgba(18,4,10,.95)'], [1, 'rgba(18,4,10,1)']], 512),
  transparent: true, depthWrite: false, fog: false,
}));
veil.rotation.x = -Math.PI / 2; veil.position.y = FLOOR + 0.002; scene.add(veil);
const pool = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({
  map: radial([[0, 'rgba(241,208,138,.22)'], [0.4, 'rgba(201,151,58,.06)'], [1, 'rgba(0,0,0,0)']]),
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
}));
pool.rotation.x = -Math.PI / 2; pool.position.y = FLOOR + 0.004; scene.add(pool);

/* ---------------- The plate ---------------- */
const PW = 5.2, PH = PW * H / W, PD = 0.16;
const plateGeo = new RoundedBoxGeometry(PW, PH, PD, 8, 0.07);
const edge = new THREE.MeshPhysicalMaterial({ color: 0xe8e4dc, metalness: 1, roughness: 0.16 });
const frontMat = new THREE.MeshPhysicalMaterial({ roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.08, bumpScale: 2.4, emissive: 0xffffff, emissiveIntensity: 0.06 });
const backMat = new THREE.MeshPhysicalMaterial({ roughness: 0.35, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, emissive: 0xffffff, emissiveIntensity: 0.05 });
const plate = new THREE.Mesh(plateGeo, [edge, edge, edge, edge, frontMat, backMat]);
const hero = new THREE.Group(); hero.add(plate); scene.add(hero);
key.target = hero;

// Both faces of the hero are drawn once, up front. Swapping between ready textures
// needs no shader rebuild or upload, so the change never stutters mid-scroll.
const faces = {};
function buildFaces() {
  for (const text of ['974', '55550505']) {
    faces[text]?.map.dispose(); faces[text]?.bump.dispose();
    faces[text] = { map: drawFace(text), bump: drawFace(text, { relief: true }) };
  }
}
let currentText = null;
function setPlate(text) {
  if (text === currentText) return;
  const first = currentText === null;
  currentText = text;
  const f = faces[text];
  frontMat.map = f.map; frontMat.emissiveMap = f.map; frontMat.bumpMap = f.bump;
  const phone = isPhone(text);
  frontMat.roughness = phone ? 0.12 : 0.38; frontMat.emissiveIntensity = phone ? 0.12 : 0.06;
  if (first) frontMat.needsUpdate = true;
}

// Halo rings behind the hero plate.
const goldMat = new THREE.MeshPhysicalMaterial({ color: 0xd4a24c, metalness: 1, roughness: 0.2, emissive: 0x6b4a12, emissiveIntensity: 0.4, transparent: true });
const halo = new THREE.Group(); scene.add(halo);
const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.02, 16, 220), goldMat);
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.75, 0.008, 12, 220), goldMat);
ring1.position.z = -1.8; ring2.position.z = -2.1; halo.add(ring1, ring2);

/* ---------------- Gallery: the market ---------------- */
const GALLERY = [
  ['1010', [-7, -0.15, -5], 0.55], ['55555', [-4.6, 0.85, -7], 0.35], ['909', [-1.6, 1.6, -8.5], 0.12],
  ['300300', [1.6, 1.6, -8.5], -0.12, 'transport'], ['20222022', [4.6, 0.85, -7], -0.35], ['717', [7, -0.15, -5], -0.55],
];
const gallery = GALLERY.map(([text, pos, ry, type], i) => {
  const map = drawFace(text, { s: 0.5, type });
  const m = new THREE.MeshPhysicalMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.05, roughness: isPhone(text) ? 0.15 : 0.4, clearcoat: 1, clearcoatRoughness: 0.12 });
  const mesh = new THREE.Mesh(plateGeo, [edge, edge, edge, edge, m, backMat]);
  mesh.userData = { base: new THREE.Vector3(...pos), ry, i };
  mesh.visible = false; scene.add(mesh);
  return mesh;
});

/* ---------------- Credit coins ---------------- */
const coinGeo = new THREE.CylinderGeometry(1.1, 1.1, 0.16, 128, 1);
const coinEdge = new THREE.MeshPhysicalMaterial({ color: 0xd9a84e, metalness: 1, roughness: 0.28, emissive: 0x3a2405, emissiveIntensity: 0.6 });
const coins = [5, 20].map((n, i) => {
  const face = new THREE.MeshPhysicalMaterial({ map: drawCoin(n), bumpMap: drawCoin(n, true), bumpScale: 3, metalness: 1, roughness: 0.3, clearcoat: 0.6, emissive: 0x3a2405, emissiveIntensity: 0.4 });
  const mesh = new THREE.Mesh(coinGeo, [coinEdge, face, face]);
  mesh.rotation.x = Math.PI / 2; mesh.rotation.y = Math.PI / 2; // face the camera, digits upright
  const spin = new THREE.Group(); spin.add(mesh);
  const g = new THREE.Group(); g.add(spin); g.userData = { spin, side: i ? 1 : -1 };
  g.visible = false; scene.add(g);
  return g;
});

/* ---------------- Gold dust ---------------- */
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const N = mobile ? 500 : 1100, pts = new Float32Array(N * 3), spd = new Float32Array(N);
for (let i = 0; i < N; i++) { pts[i * 3] = (rnd() - 0.5) * 30; pts[i * 3 + 1] = rnd() * 12 - 1; pts[i * 3 + 2] = (rnd() - 0.5) * 22 - 3; spd[i] = 0.04 + rnd() * 0.12; }
const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
  color: 0xf1d08a, size: 0.04, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending,
  map: radial([[0, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']], 64),
}));
scene.add(dust);

/* ---------------- Post: bloom ---------------- */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.7, 0.9);
composer.addPass(bloom);
composer.addPass(new OutputPass());

/* ---------------- Direction ---------------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;

// Camera keyframes along the film: position and look-at.
const SHOTS = [
  [0.00, [2.1, 0.2, 2.7], [0.75, -0.05, 0]],
  [0.10, [1.6, 0.3, 4.6], [0.3, 0, 0]],
  [0.20, [0, 0.55, 8.6], [0, 0, 0]],
  [0.30, [-0.9, 0.9, 8.8], [0, 0, 0]],
  [0.45, [0.9, 0.5, 8.4], [0, 0, 0]],
  [0.56, [0, 2.4, 15.5], [0, 0.2, -2.6]],
  [0.66, [0, 2.0, 16.5], [0, 0.3, -3]],
  [0.74, [0, 0.9, 10], [0, 0.6, 0]],
  [0.86, [0, 0.8, 9.6], [0, 0.6, 0]],
  [0.94, [0, 0.35, 8.4], [0, 0, 0]],
  [1.00, [0, 0.3, 8.0], [0, 0, 0]],
];
function shot(p) {
  let i = 0; while (i < SHOTS.length - 2 && p > SHOTS[i + 1][0]) i++;
  const [a, pa, la] = SHOTS[i], [b, pb, lb] = SHOTS[i + 1];
  const t = smooth(a, b, p);
  return [pa.map((v, k) => lerp(v, pb[k], t)), la.map((v, k) => lerp(v, lb[k], t))];
}

const story = document.getElementById('story');
const chapters = [...document.querySelectorAll('.chapter')].map((el) => ({ el, from: +el.dataset.from, to: +el.dataset.to, o: -1 }));
const nav = document.querySelector('.nav');
const stage = document.querySelector('.stage');
const bar = document.querySelector('.progress');
const state = { p: 0, target: 0, mx: 0, my: 0, tmx: 0, tmy: 0, ready: false };

function onScroll() {
  const y = lenis ? lenis.animatedScroll : scrollY;
  const span = layout.storyH - layout.stageH;
  state.target = clamp((y - layout.storyTop) / span);
  // Only the bar's own transform changes: no page-wide style recalculation while scrolling.
  bar.style.transform = `scaleX(${(layout.max > 0 ? y / layout.max : 0).toFixed(4)})`;
  const solid = y > layout.storyTop + span - 40;
  if (solid !== state.solid) { state.solid = solid; nav.classList.toggle('solid', solid); }
}
// Page measurements, read once per resize instead of on every scroll event.
const layout = { storyTop: 0, storyH: 1, stageH: 1, max: 1 };
function measure() {
  layout.storyTop = story.offsetTop; layout.storyH = story.offsetHeight; layout.stageH = stage.clientHeight;
  layout.max = document.documentElement.scrollHeight - innerHeight;
}
// Smooth, eased scrolling for mouse wheels and trackpads; phones keep their native momentum.
const lenis = reduce ? null : new Lenis({ lerp: 0.08, wheelMultiplier: 0.85, smoothWheel: true, syncTouch: false, anchors: { offset: 0 } });
if (lenis) lenis.on('scroll', onScroll); else addEventListener('scroll', onScroll, { passive: true });
addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; state.tmx = e.clientX / innerWidth - 0.5; state.tmy = e.clientY / innerHeight - 0.5; }, { passive: true });

let lastW = 0, lastH = 0;
function resize() {
  measure();
  // The stage is sized in small-viewport units, so a phone's address bar showing or
  // hiding does not change it: the canvas is only rebuilt when the stage really changes.
  const w = stage.clientWidth, h = stage.clientHeight;
  if (w === lastW && h === lastH) { onScroll(); return; }
  lastW = w; lastH = h;
  renderer.setSize(w, h, false); composer.setSize(w, h);
  camera.aspect = w / h;
  // Shift the frame so the action sits in the upper part, above the words.
  camera.setViewOffset(w, h, 0, h * (w < h ? 0.16 : 0.12), w, h);
  camera.updateProjectionMatrix();
  onScroll();
}
addEventListener('resize', resize);

function chaptersAt(p) {
  for (const c of chapters) {
    const len = c.to - c.from, fade = len * 0.25;
    let o = Math.min(c.from <= 0 ? 1 : smooth(c.from, c.from + fade, p), c.to >= 1 ? 1 : 1 - smooth(c.to - fade, c.to, p));
    o = Math.round(o * 200) / 200;
    if (o !== c.o) { c.o = o; c.el.style.setProperty('--o', o); c.el.classList.toggle('on', o > 0.5); c.el.style.visibility = o <= 0 ? 'hidden' : 'visible'; }
  }
}

const v3 = new THREE.Vector3();
let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '100px' }).observe(story);

const clock = new THREE.Clock();
// Automatic quality: if frames run slow, step down resolution, then glow, then the mirror.
let slow = 0, frames = 0, level = 0;
function adapt(dt) {
  frames++; if (dt > 1 / 40) slow++;
  if (frames < 90) return;
  if (slow > 45 && level < 3) {
    level++;
    if (level === 1 && dpr > 1) { dpr = 1; renderer.setPixelRatio(dpr); composer.setPixelRatio(dpr); }
    else if (level <= 2) { bloom.enabled = false; level = 2; }
    else if (mirror) { mirror.visible = false; floor.visible = true; }
  }
  frames = 0; slow = 0;
}

function frame(time) {
  requestAnimationFrame(frame);
  lenis?.raf(time);
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  const k = (s) => Math.min(1, dt * s);
  // A gentle second ease on top of the scroll, so the camera glides instead of stepping.
  state.p += (state.target - state.p) * k(lenis ? 7 : 5);
  if (Math.abs(state.target - state.p) < 1e-5) state.p = state.target;
  state.mx += (state.tmx - state.mx) * k(2.5);
  state.my += (state.tmy - state.my) * k(2.5);
  const p = state.p;
  chaptersAt(p);
  if (!visible) return;
  adapt(dt);
  const idle = reduce ? 0 : 1;

  // Camera: keyframed path, pulled back on narrow screens so the plate fits.
  const [pos, look] = shot(p);
  const fit = Math.max(1, (camera.aspect < 1 ? 1.3 : 1.05) / camera.aspect);
  v3.set(pos[0] - look[0], pos[1] - look[1], pos[2] - look[2]).multiplyScalar(fit);
  camera.position.set(look[0] + v3.x + state.mx * 0.35, look[1] + v3.y - state.my * 0.25, look[2] + v3.z);
  camera.lookAt(look[0], look[1], look[2]);
  const dist = v3.length();
  scene.fog.near = dist + 3; scene.fog.far = dist + 24;

  // Hero plate: two spins, a sway, lifted away for the coins, then home to show the crest.
  let ry = 0;
  ry += smooth(0.13, 0.28, p) * TAU;
  ry += smooth(0.32, 0.45, p) * TAU;
  ry += Math.sin(smooth(0.5, 0.68, p) * TAU) * 0.35;
  ry += smooth(0.86, 0.97, p) * Math.PI;
  const away = smooth(0.66, 0.74, p) * (1 - smooth(0.84, 0.92, p));
  // It sinks through the mirror while the coins have the stage, then rises again.
  hero.position.set(0, lerp(0, FLOOR - 1.4, away) + Math.sin(t * 0.8) * 0.05 * idle, 0);
  plate.rotation.set(-0.06 + state.my * 0.12 + Math.sin(p * TAU * 2) * 0.06, ry + state.mx * 0.25 + Math.sin(t * 0.5) * 0.03 * idle, 0);

  const want = p < 0.385 ? '974' : p < 0.86 ? '55550505' : '974';
  if (want !== currentText && (Math.cos(ry) < -0.3 || away > 0.95 || Math.abs(state.target - p) > 0.05)) setPlate(want);

  // The key light glides across so a highlight runs over the lacquer.
  key.position.set(Math.sin(p * TAU * 1.5 + 3.8) * 7, 8, 7);

  // Halo, faded while the market is on screen.
  const haloO = 1 - smooth(0.47, 0.52, p) * (1 - smooth(0.86, 0.92, p));
  goldMat.opacity = haloO; halo.visible = haloO > 0.01;
  halo.position.copy(hero.position); halo.scale.copy(hero.scale);
  ring1.rotation.set(state.my * 0.2, state.mx * 0.3 + Math.sin(p * TAU) * 0.2, t * 0.05 * idle);
  ring2.rotation.set(-state.my * 0.2, -state.mx * 0.3 - Math.sin(p * TAU) * 0.2, -t * 0.04 * idle);

  // Market wall rises in turn, then sinks before the coins.
  for (const m of gallery) {
    const { base, ry: r, i } = m.userData;
    const up = smooth(0.47 + i * 0.012, 0.55 + i * 0.012, p) * (1 - smooth(0.66 + i * 0.006, 0.72 + i * 0.006, p));
    m.visible = up > 0.001;
    if (!m.visible) continue;
    m.position.set(base.x, lerp(FLOOR - 1.2, base.y, up) + Math.sin(t * 0.7 + i) * 0.06 * idle, base.z);
    m.rotation.set(-0.04, r + (1 - up) * 1.2 * (i % 2 ? 1 : -1) + Math.sin(t * 0.4 + i) * 0.05 * idle, 0);
  }

  // Coins fall into the light, spin to rest, then leave.
  const spread = camera.aspect < 1 ? 1.25 : 1.6;
  coins.forEach((c, i) => {
    const inn = smooth(0.69 + i * 0.02, 0.78 + i * 0.02, p), out = smooth(0.85, 0.9, p);
    c.visible = inn > 0.001 && out < 0.999;
    if (!c.visible) return;
    c.position.set(c.userData.side * spread, lerp(6.5, 1.15, inn) - out * 6, lerp(-1, 0.4, inn));
    c.scale.setScalar(camera.aspect < 1 ? 0.85 : 1);
    c.userData.spin.rotation.y = (1 - inn) * TAU * 2 * c.userData.side + Math.sin(t * 0.9 + i) * 0.18 * idle + state.mx * 0.3;
    c.userData.spin.rotation.x = Math.sin(t * 0.7 + i * 2) * 0.06 * idle;
  });

  const arr = dustGeo.attributes.position.array;
  for (let i = 0; i < N; i++) { arr[i * 3 + 1] += spd[i] * dt * idle; if (arr[i * 3 + 1] > 11) arr[i * 3 + 1] = -1; }
  dustGeo.attributes.position.needsUpdate = true;

  // Less glow in the close-up, where the white face fills the frame.
  scene.environmentIntensity = lerp(0.25, 0.5, smooth(0.02, 0.14, p));
  bloom.strength = lerp(0.08, 0.35, smooth(0.02, 0.14, p)) + smooth(0.68, 0.78, p) * 0.25 * (1 - smooth(0.86, 0.9, p));
  composer.render(dt);
}

/* ---------------- Page polish ---------------- */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

const loader = document.getElementById('loader');
Promise.all([
  document.fonts.load('700 120px "Readex Pro"'), document.fonts.load('500 120px "Readex Pro"'), document.fonts.load('600 120px "Readex Pro"'),
  document.fonts.load('700 120px "Barlow Condensed"'), document.fonts.load('600 120px "Barlow Condensed"'),
]).catch(() => {}).finally(() => {
  setLoad(70);
  backMat.map = drawBack(); backMat.emissiveMap = backMat.map; backMat.needsUpdate = true;
  gallery.forEach((m, i) => { const map = drawFace(GALLERY[i][0], { s: 0.5, type: GALLERY[i][3] }); m.material[4].map.dispose(); m.material[4].map = map; m.material[4].emissiveMap = map; m.material[4].needsUpdate = true; });
  coins.forEach((c, i) => { const face = c.userData.spin.children[0].material[1]; face.map.dispose(); face.bumpMap.dispose(); face.map = drawCoin(i ? 20 : 5); face.bumpMap = drawCoin(i ? 20 : 5, true); face.needsUpdate = true; });
  buildFaces(); resize(); setPlate('974');
  // Upload every texture now, so nothing is sent to the GPU in the middle of the film.
  scene.traverse((o) => { for (const m of [].concat(o.material || [])) for (const t of [m.map, m.bumpMap, m.emissiveMap]) if (t) renderer.initTexture(t); });
  for (const f of Object.values(faces)) { renderer.initTexture(f.map); renderer.initTexture(f.bump); }
  // Compile everything once so the first scroll does not stutter.
  gallery.forEach((m) => { m.visible = true; }); coins.forEach((c) => { c.visible = true; });
  renderer.compile(scene, camera);
  gallery.forEach((m) => { m.visible = false; }); coins.forEach((c) => { c.visible = false; });
  setLoad(100);
  requestAnimationFrame(frame);
  setTimeout(() => document.body.classList.add('ready'), 350);
  loader?.addEventListener('transitionend', () => loader.remove(), { once: true });
});

/* ---------------- Listing form: hands off to WhatsApp ---------------- */
const form = document.getElementById('listForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(form), err = document.getElementById('fErr');
  const what = f.get('what'), type = f.get('type');
  const num = String(f.get('number') || '').replace(/[^0-9*?]/g, '').replace(/\?/g, '*');
  const en = lang === 'en';
  const okNum = what === 'dealer' ? true
    : type === 'phone' ? (what === 'want' ? /^[0-9*]{8}$/ : /^[3567][0-9]{7}$/).test(num)
    : (what === 'want' ? /^[0-9*]{3,6}$/ : /^[1-9][0-9]{2,5}$/).test(num);
  if (!okNum) { err.textContent = type === 'phone' ? (en ? 'Phone numbers have 8 digits.' : 'رقم الهاتف من 8 أرقام.') : (en ? 'Plates have 3 to 6 digits.' : 'اللوحات من 3 إلى 6 أرقام.'); return; }
  if (!WHATSAPP) { err.textContent = en ? 'Listings open very soon.' : 'استقبال الإعلانات يبدأ قريباً جداً.'; return; }
  err.textContent = '';
  const label = (k) => (en ? EN[k] : AR[k]);
  const typeKey = { private: 'tPrivate', transport: 'tTransport', motorbike: 'tBike', phone: 'tPhone' }[type];
  const lines = [
    `Raqmi · ${label({ sell: 'fSell', want: 'fWant', dealer: 'fDealer' }[what])}`,
    `${label('fType')}: ${label(typeKey)}`,
    num && `${label('fNum')}: ${num}`,
    f.get('price') && `${label('fPrice')}: ${String(f.get('price')).replace(/\D/g, '')}`,
    f.get('name') && `${label('fName')}: ${String(f.get('name')).trim()}`,
  ].filter(Boolean);
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
});
