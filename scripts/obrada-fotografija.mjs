/**
 * Obrada fotografija s terena → public/images/radovi/
 *
 * Izvornici (s mobitela, 1500×2000) su u fotografije-s-terena/teren-NN.jpg — lokalno, nisu u gitu.
 * Za svaku odabranu fotografiju: izrez (bez rukavice, stolice, tuđih natpisa na skeli i otpada),
 * djelomično ujednačavanje bijele (topla rasvjeta u stubištima), rastezanje kontrasta i blago izoštravanje.
 *
 * Pokretanje:  node scripts/obrada-fotografija.mjs
 * Samo neke:   set ONLY=8,14&& node scripts/obrada-fotografija.mjs
 */
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'fotografije-s-terena');
const outDir = join(root, 'public', 'images', 'radovi');
mkdirSync(outDir, { recursive: true });

// crop: [lijevo, gore, širina, visina] u pikselima izvornika
// wb: koliko srednju boju vući prema neutralno sivoj (0 = nimalo, 1 = potpuno)
const jobs = [
  { src: 1, out: 'sidra-od-vlakana-zid', crop: [150, 140, 1200, 1500], size: [1200, 1500], wb: 0.6, bright: 1.0, sat: 1.05 },
  { src: 8, out: 'sidro-od-vlakana-detalj', crop: [130, 330, 1260, 1260], size: [900, 900], wb: 0.35, bright: 1.12, sat: 1.1, clahe: true },
  { src: 3, out: 'zid-ociscen-do-opeke', crop: [0, 60, 1500, 1875], size: [1200, 1500], wb: 0.5, bright: 1.03, sat: 1.05 },
  { src: 2, out: 'sanacija-sljubnica', crop: [0, 80, 1500, 1875], size: [1200, 1500], wb: 0.5, bright: 1.03, sat: 1.05 },
  { src: 14, out: 'stubiste-skela-priprema', crop: [0, 125, 1500, 1875], size: [1200, 1500], wb: 0.3, bright: 1.02, sat: 0.95 },
  { src: 20, out: 'frcm-mrezica-na-prvi-sloj-morta', crop: [180, 125, 1320, 1650], size: [1200, 1500], wb: 0.25, bright: 1.03, sat: 1.0 },
  { src: 18, out: 'frcm-mrezica-utiskivanje', crop: [300, 250, 1200, 1500], size: [1200, 1500], wb: 0.35, bright: 1.05, sat: 1.0 },
  { src: 4, out: 'frcm-unutarnji-zid', crop: [120, 0, 1360, 1700], size: [1200, 1500], wb: 0.5, bright: 1.12, sat: 1.0 },
  { src: 16, out: 'zavrsni-sloj-morta', crop: [0, 125, 1500, 1875], size: [1200, 1500], wb: 0.45, bright: 1.03, sat: 1.0 },
  { src: 15, out: 'vanjski-zid-sloj-ojacanja', crop: [150, 125, 1350, 1688], size: [1200, 1500], wb: 0.35, bright: 1.02, sat: 1.0 },
  // Druga tura (2026-10-30). Izvornici 23 i 27/29/30 su manji (1125×1500, 1026×1824) — bez povećavanja.
  { src: 5, out: 'sidra-stubiste', crop: [420, 520, 1080, 1350], size: [1080, 1350], wb: 0.5, bright: 1.0, sat: 1.0 },
  { src: 28, out: 'sidra-snopovi-vlakana', crop: [0, 330, 1300, 1625], size: [1200, 1500], wb: 0.3, bright: 1.0, sat: 1.0 },
  { src: 29, out: 'sidra-vanjski-zid', crop: [0, 380, 1026, 1282], size: [1026, 1282], wb: 0.3, bright: 1.0, sat: 1.0 },
  { src: 30, out: 'sidro-detalj-procelje', crop: [0, 360, 1026, 1282], size: [1026, 1282], wb: 0.3, bright: 1.0, sat: 1.0 },
  { src: 21, out: 'mrezica-u-mortu-procelje', crop: [0, 120, 1100, 1375], size: [1100, 1375], wb: 0.3, bright: 1.0, sat: 1.0 },
  { src: 27, out: 'mrezica-prvi-sloj-procelje', crop: [0, 250, 1026, 1282], size: [1026, 1282], wb: 0.3, bright: 1.0, sat: 1.0 },
  { src: 22, out: 'mrezica-spalete-prozora', crop: [420, 280, 1080, 1350], size: [1080, 1350], wb: 0.4, bright: 1.02, sat: 1.0 },
  { src: 23, out: 'sljubnice-vanjski-zid', crop: [0, 0, 1124, 1405], size: [1124, 1405], wb: 0.4, bright: 1.0, sat: 1.0 },
  { src: 24, out: 'stubiste-skela-cijelom-visinom', crop: [220, 200, 1280, 1600], size: [1200, 1500], wb: 0.35, bright: 1.02, sat: 1.0 },
  { src: 25, out: 'stubiste-zastita-folijom', crop: [0, 60, 1500, 1875], size: [1200, 1500], wb: 0.35, bright: 1.02, sat: 1.0 },
  { src: 26, out: 'zid-ociscen-oprema-zasticena', crop: [0, 60, 1500, 1875], size: [1200, 1500], wb: 0.35, bright: 1.02, sat: 1.0 },
];

const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null;

for (const j of jobs) {
  if (only && !only.includes(j.src)) continue;
  const [left, top, width, height] = j.crop;
  const name = `teren-${String(j.src).padStart(2, '0')}.jpg`;
  const cropped = await sharp(join(srcDir, name)).extract({ left, top, width, height }).toBuffer();

  const { channels } = await sharp(cropped).stats();
  const means = channels.slice(0, 3).map((c) => c.mean);
  const gray = (means[0] + means[1] + means[2]) / 3;
  const gains = means.map((m) => 1 + j.wb * (gray / m - 1));

  let img = sharp(cropped).linear(gains, [0, 0, 0]).normalise({ lower: 1, upper: 99.5 });
  // Lokalni kontrast izvlači vlakna iz sivog morta (detalj sidra).
  if (j.clahe) img = sharp(await img.toBuffer()).clahe({ width: 160, height: 160, maxSlope: 3 });

  const file = join(outDir, `${j.out}.jpg`);
  const info = await img
    .modulate({ brightness: j.bright, saturation: j.sat })
    .resize(j.size[0], j.size[1], { fit: 'cover' })
    .sharpen({ sigma: 0.7 })
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(file);
  console.log(`${name} → ${j.out}.jpg  ${info.width}×${info.height}  ${(statSync(file).size / 1024).toFixed(0)} KB`);
}
