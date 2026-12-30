import fs from 'node:fs';
import path from 'node:path';

const IMAGE_EXTENSIONS = new Set(['.webp', '.avif', '.jpg', '.jpeg', '.png']);
const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DESKTOP_DIR = path.join(PUBLIC_DIR, 'frames', 'desktop');
const MOBILE_DIR = path.join(PUBLIC_DIR, 'frames', 'mobile');
const OUT_FILE = path.join(ROOT_DIR, 'src', 'generated', 'heroFrames.json');

function readSortedFrames(dirPath, publicPrefix) {
  if (!fs.existsSync(dirPath)) return [];
  const files = fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  return files.map((file) => `${publicPrefix}/${file}`);
}

const desktop = readSortedFrames(DESKTOP_DIR, '/frames/desktop');
const mobile = readSortedFrames(MOBILE_DIR, '/frames/mobile');

if (desktop.length === 0) {
  console.warn('[generate-frame-manifest] Warning: No frames found in public/frames/desktop.');
}

const manifest = {
  desktop,
  mobile: mobile.length > 0 ? mobile : desktop,
  hasDedicatedMobileFrames: mobile.length > 0,
  desktopCount: desktop.length,
  mobileCount: mobile.length > 0 ? mobile.length : desktop.length,
  firstDesktopFrame: desktop[0] ?? null,
  lastDesktopFrame: desktop[desktop.length - 1] ?? null,
  firstMobileFrame: (mobile.length > 0 ? mobile : desktop)[0] ?? null,
  lastMobileFrame: (mobile.length > 0 ? mobile : desktop)[(mobile.length > 0 ? mobile : desktop).length - 1] ?? null,
};

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
const serialized = JSON.stringify(manifest, null, 2) + '\n';
const existing = fs.existsSync(OUT_FILE) ? fs.readFileSync(OUT_FILE, 'utf8') : '';
if (existing !== serialized) {
  fs.writeFileSync(OUT_FILE, serialized, 'utf8');
}

console.log(
  `[generate-frame-manifest] Indexed ${manifest.desktopCount} desktop frames and ${manifest.mobileCount} mobile frames.`
);
