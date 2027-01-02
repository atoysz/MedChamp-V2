import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CANONICAL_MEDCHAMP_URL,
  detectInstallPlatform,
  getMedChampShareUrl,
  isAndroidDevice,
  isInAppWebView,
  isIosDevice,
  resolveInitialShortcutRoute,
} from './pwaShare';

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function readPngMeta(filePath: string): {
  width: number;
  height: number;
  colorType: number;
  sizeBytes: number;
} {
  const buf = fs.readFileSync(filePath);
  const sig = buf.subarray(0, 8);
  assert.deepEqual(
    Array.from(sig),
    [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
    `${path.basename(filePath)} must be a valid PNG`
  );
  const ihdrType = buf.subarray(12, 16).toString('ascii');
  assert.equal(ihdrType, 'IHDR');
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    colorType: buf[25],
    sizeBytes: buf.length,
  };
}

test('index.html defines complete Open Graph, Twitter/X, and mobile Home-Screen tags for medchamp-study.com', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');

  const requiredSnippets = [
    'viewport-fit=cover',
    '<link rel="canonical" href="https://medchamp-study.com/" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="MedChamp" />',
    '<meta property="og:url" content="https://medchamp-study.com/" />',
    '<meta property="og:title" content="MedChamp — Active-Recall MBBS Exam Revision" />',
    '<meta property="og:image" content="https://medchamp-study.com/og-image.png" />',
    '<meta property="og:image:secure_url" content="https://medchamp-study.com/og-image.png" />',
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:url" content="https://medchamp-study.com/" />',
    '<meta name="twitter:image" content="https://medchamp-study.com/og-image.png" />',
    '<meta name="theme-color" content="#4F86E8" />',
    '<meta name="mobile-web-app-capable" content="yes" />',
    '<meta name="apple-mobile-web-app-capable" content="yes" />',
    '<meta name="apple-mobile-web-app-status-bar-style" content="default" />',
    '<meta name="apple-mobile-web-app-title" content="MedChamp" />',
    '<link rel="manifest" href="/manifest.webmanifest" />',
    '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />',
  ];

  for (const snippet of requiredSnippets) {
    assert.ok(html.includes(snippet), `index.html missing required tag: ${snippet}`);
  }

  const ogDescMatch = html.match(/property="og:description"\s+content="([^"]+)"/);
  assert.ok(ogDescMatch && ogDescMatch[1].length > 40 && ogDescMatch[1].length <= 165);
});

test('Open Graph image and mobile Home-Screen PWA icons exist with exact dimensions and WhatsApp-safe size', () => {
  const og = readPngMeta(path.join(PUBLIC_DIR, 'og-image.png'));
  assert.equal(og.width, 1200);
  assert.equal(og.height, 630);
  assert.equal(og.colorType, 2, 'og-image.png should be opaque 24-bit RGB');
  assert.ok(
    og.sizeBytes < 300_000,
    `og-image.png (${og.sizeBytes} bytes) must stay under 300 KB for WhatsApp preview reliability`
  );

  const apple = readPngMeta(path.join(PUBLIC_DIR, 'apple-touch-icon.png'));
  assert.equal(apple.width, 180);
  assert.equal(apple.height, 180);
  assert.equal(apple.colorType, 2, 'apple-touch-icon.png must be opaque (no black corners on iOS)');

  const icon192 = readPngMeta(path.join(PUBLIC_DIR, 'icon-192.png'));
  assert.equal(icon192.width, 192);
  assert.equal(icon192.height, 192);

  const icon512 = readPngMeta(path.join(PUBLIC_DIR, 'icon-512.png'));
  assert.equal(icon512.width, 512);
  assert.equal(icon512.height, 512);

  const mask192 = readPngMeta(path.join(PUBLIC_DIR, 'icon-maskable-192.png'));
  assert.equal(mask192.width, 192);
  assert.equal(mask192.height, 192);

  const mask512 = readPngMeta(path.join(PUBLIC_DIR, 'icon-maskable-512.png'));
  assert.equal(mask512.width, 512);
  assert.equal(mask512.height, 512);

  // Dedicated safe-zone maskable icons must differ from standard icons
  assert.notEqual(
    Buffer.compare(
      fs.readFileSync(path.join(PUBLIC_DIR, 'icon-512.png')),
      fs.readFileSync(path.join(PUBLIC_DIR, 'icon-maskable-512.png'))
    ),
    0
  );
  assert.notEqual(
    Buffer.compare(
      fs.readFileSync(path.join(PUBLIC_DIR, 'icon-192.png')),
      fs.readFileSync(path.join(PUBLIC_DIR, 'icon-maskable-192.png'))
    ),
    0
  );
});

test('manifest.webmanifest and sw.js are valid and all referenced public assets exist', () => {
  const manifestRaw = fs.readFileSync(path.join(PUBLIC_DIR, 'manifest.webmanifest'), 'utf8');
  const manifest = JSON.parse(manifestRaw) as {
    start_url: string;
    scope: string;
    display: string;
    theme_color: string;
    background_color: string;
    icons: Array<{ src: string; sizes: string; purpose?: string }>;
    screenshots: Array<{ src: string; sizes: string; form_factor?: string }>;
    shortcuts: Array<{ name: string; url: string }>;
  };

  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.scope, '/');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.theme_color, '#4F86E8');
  assert.equal(manifest.background_color, '#F9FAFD');

  assert.ok(
    manifest.icons.some((i) => i.sizes === '192x192' && i.purpose === 'any') &&
      manifest.icons.some((i) => i.sizes === '512x512' && i.purpose === 'any') &&
      manifest.icons.some((i) => i.sizes === '192x192' && i.purpose === 'maskable') &&
      manifest.icons.some((i) => i.sizes === '512x512' && i.purpose === 'maskable')
  );

  for (const asset of [...manifest.icons, ...manifest.screenshots]) {
    const filePath = path.join(PUBLIC_DIR, asset.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(filePath), `Missing manifest asset: ${asset.src}`);
    const [expW, expH] = asset.sizes.split('x').map(Number);
    const meta = readPngMeta(filePath);
    assert.equal(meta.width, expW, `Width mismatch for ${asset.src}`);
    assert.equal(meta.height, expH, `Height mismatch for ${asset.src}`);
  }

  for (const shortcut of manifest.shortcuts) {
    const search = shortcut.url.includes('?') ? shortcut.url.slice(shortcut.url.indexOf('?')) : '';
    const parsed = resolveInitialShortcutRoute(search);
    assert.ok(parsed.tab, `Shortcut ${shortcut.name} (${shortcut.url}) must resolve to a valid tab`);
  }

  const sw = fs.readFileSync(path.join(PUBLIC_DIR, 'sw.js'), 'utf8');
  assert.ok(!sw.includes("caches.match('/') ||"), 'sw.js must await/then caches.match before fallback');
  assert.ok(sw.includes('/manifest.webmanifest'));
  assert.ok(sw.includes('/icon-maskable-512.png'));
});

test('pwaShare platform detection, WebView detection, shortcut routing, and canonical share URL', () => {
  const iosSafariUa =
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
  const iosChromeUa =
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.0.0 Mobile/15E148 Safari/604.1';
  const iosWhatsAppUa = `${iosSafariUa} WhatsApp/2.24.20`;
  const androidChromeUa =
    'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  const desktopChromeUa =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

  assert.equal(isIosDevice(iosSafariUa, 'iPhone', 5), true);
  assert.equal(isIosDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel', 5), true);
  assert.equal(isAndroidDevice(androidChromeUa), true);

  assert.equal(detectInstallPlatform(iosSafariUa, 'iPhone', 5), 'ios-safari');
  assert.equal(detectInstallPlatform(iosChromeUa, 'iPhone', 5), 'ios-other');
  assert.equal(detectInstallPlatform(iosWhatsAppUa, 'iPhone', 5), 'ios-other');
  assert.equal(detectInstallPlatform(androidChromeUa, 'Linux armv8l', 5), 'android');
  assert.equal(detectInstallPlatform(desktopChromeUa, 'Win32', 0), 'desktop');

  assert.equal(isInAppWebView(iosWhatsAppUa), true);
  assert.equal(isInAppWebView('Mozilla/5.0 Telegram/11.0'), true);
  assert.equal(isInAppWebView('Mozilla/5.0 Instagram 350.0'), true);
  assert.equal(isInAppWebView(androidChromeUa), false);

  assert.deepEqual(resolveInitialShortcutRoute('?tab=practice'), {
    tab: 'practice',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('?tab=create&studio=pdf'), {
    tab: 'create',
    studio: 'pdf',
  });
  assert.deepEqual(resolveInitialShortcutRoute('?tab=rxvault'), {
    tab: 'rxvault',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/rxvault'), {
    tab: 'rxvault',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/rxvault/'), {
    tab: 'rxvault',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('?tab=anatolab'), {
    tab: 'anatolab',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/anatolab'), {
    tab: 'anatolab',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/anatolab/'), {
    tab: 'anatolab',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/leaderboard'), {
    tab: 'leaderboard',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/leaderboard/'), {
    tab: 'leaderboard',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('?tab=leaderboard'), {
    tab: 'leaderboard',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/settings'), {
    tab: 'settings',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/settings/'), {
    tab: 'settings',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('?tab=settings'), {
    tab: 'settings',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/pricing'), {
    tab: 'pricing',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/pricing/'), {
    tab: 'pricing',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('?tab=pricing'), {
    tab: 'pricing',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/admin'), {
    tab: 'admin',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('', '/admin/'), {
    tab: 'admin',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('?tab=admin'), {
    tab: 'admin',
    studio: null,
  });
  assert.deepEqual(resolveInitialShortcutRoute('?tab=unknown&studio=invalid'), {
    tab: null,
    studio: null,
  });

  assert.equal(CANONICAL_MEDCHAMP_URL, 'https://medchamp-study.com');
  assert.equal(getMedChampShareUrl('https://medchamp-study.com/'), 'https://medchamp-study.com');
});
