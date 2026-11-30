import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const logosDir = path.join(publicDir, 'logos');
const brainDir = 'C:\\Users\\konra\\.gemini\\antigravity\\brain\\a8594c63-d840-4b98-9f0a-dd4a683bda6f';

if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

// Load Figtree fonts
const buf800 = fs.readFileSync(path.join(__dirname, 'Figtree-800.woff'));
const font800 = opentype.parse(buf800.buffer.slice(buf800.byteOffset, buf800.byteOffset + buf800.byteLength));

const buf900 = fs.readFileSync(path.join(__dirname, 'Figtree-900.woff'));
const font900 = opentype.parse(buf900.buffer.slice(buf900.byteOffset, buf900.byteOffset + buf900.byteLength));

// Helper to convert spaced text to precise SVG paths
function getSpacedTextPaths(font, text, startX, startY, fontSize, letterSpacing = 0) {
  let curX = startX;
  const paths = [];
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const glyphPath = font.getPath(char, curX, startY, fontSize);
    paths.push(glyphPath.toPathData(2));
    curX += font.getAdvanceWidth(char, fontSize) + letterSpacing;
  }
  return {
    pathData: paths.join(' '),
    totalWidth: curX - letterSpacing - startX,
  };
}

// Eye Icon geometry inside 48x48 rounded rect (Lucide Eye centered)
// Lucide original: viewBox 0 0 24 24, center at (12, 12)
// Scale to 25px: scale = 25/24 = 1.041667; offset = 24 - 12 * 1.041667 = 11.5
const eyeIconSvgGroup = `
  <g transform="translate(11.5, 11.5) scale(1.041667)">
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="12" cy="12" r="3" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
`;

function getEyeIconSvgGroupMono(strokeColor = '#000000') {
  return `
  <g transform="translate(11.5, 11.5) scale(1.041667)">
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" fill="none" stroke="${strokeColor}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="12" cy="12" r="3" fill="none" stroke="${strokeColor}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  `;
}

// --------------------------------------------------------------------------
// 1. PRIMARY HORIZONTAL LOGO: Sygnet (48x48) + "W-ally" (font size 34)
// --------------------------------------------------------------------------
function generatePrimaryHorizontalLogo() {
  const iconWidth = 48;
  const gap = 14;
  const textStartX = iconWidth + gap;
  const fontSize = 34;

  const wallyPaths = getSpacedTextPaths(font800, 'W-ally', textStartX, 33, fontSize, -0.4);
  const totalW = Math.ceil(textStartX + wallyPaths.totalWidth + 4);
  const totalH = 48;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">
  <title>W-ally Logo</title>
  <defs>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0038F8" flood-opacity="0.22" />
    </filter>
  </defs>

  <!-- Sygnet / Icon -->
  <g id="sygnet" filter="url(#shadow)">
    <rect width="48" height="48" rx="13" fill="#0038F8"/>
    ${eyeIconSvgGroup}
  </g>

  <!-- Wordmark / Logotyp (W-ally) -->
  <path id="wordmark" d="${wallyPaths.pathData}" fill="#0F172A" />
</svg>`;
}

// --------------------------------------------------------------------------
// 2. PRIMARY HORIZONTAL WHITE (for Dark backgrounds)
// --------------------------------------------------------------------------
function generatePrimaryHorizontalWhite() {
  const iconWidth = 48;
  const gap = 14;
  const textStartX = iconWidth + gap;
  const fontSize = 34;

  const wallyPaths = getSpacedTextPaths(font800, 'W-ally', textStartX, 33, fontSize, -0.4);
  const totalW = Math.ceil(textStartX + wallyPaths.totalWidth + 4);
  const totalH = 48;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">
  <title>W-ally Logo (White)</title>
  <defs>
    <filter id="glow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="2" stdDeviation="5" flood-color="#0038F8" flood-opacity="0.4" />
    </filter>
  </defs>

  <!-- Sygnet / Icon -->
  <g id="sygnet" filter="url(#glow)">
    <rect width="48" height="48" rx="13" fill="#0038F8"/>
    ${eyeIconSvgGroup}
  </g>

  <!-- Wordmark / Logotyp (W-ally) in pure White -->
  <path id="wordmark" d="${wallyPaths.pathData}" fill="#FFFFFF" />
</svg>`;
}

// --------------------------------------------------------------------------
// 3. FULL LOGO WITH TAGLINE: "ACCESSIBILITY PLATFORM"
// --------------------------------------------------------------------------
function generateFullLogoWithTagline(isDark = false) {
  const iconWidth = 48;
  const gap = 14;
  const textStartX = iconWidth + gap;

  // Title "W-ally"
  const titleFontSize = 29;
  const titleY = 27;
  const wallyPaths = getSpacedTextPaths(font800, 'W-ally', textStartX, titleY, titleFontSize, -0.3);

  // Tagline "ACCESSIBILITY PLATFORM"
  const taglineFontSize = 7.5;
  const taglineY = 41;
  const taglinePaths = getSpacedTextPaths(font900, 'ACCESSIBILITY PLATFORM', textStartX, taglineY, taglineFontSize, 1.4);

  const maxTextW = Math.max(wallyPaths.totalWidth, taglinePaths.totalWidth);
  const totalW = Math.ceil(textStartX + maxTextW + 4);
  const totalH = 48;

  const textColor = isDark ? '#FFFFFF' : '#0F172A';
  const tagColor = isDark ? '#60A5FA' : '#0038F8';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">
  <title>W-ally Logo Full${isDark ? ' (White)' : ''}</title>
  <defs>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0038F8" flood-opacity="${isDark ? '0.4' : '0.22'}" />
    </filter>
  </defs>

  <!-- Sygnet / Icon -->
  <g id="sygnet" filter="url(#shadow)">
    <rect width="48" height="48" rx="13" fill="#0038F8"/>
    ${eyeIconSvgGroup}
  </g>

  <!-- Wordmark / Logotyp (W-ally) -->
  <path id="wordmark" d="${wallyPaths.pathData}" fill="${textColor}" />

  <!-- Tagline (ACCESSIBILITY PLATFORM) -->
  <path id="tagline" d="${taglinePaths.pathData}" fill="${tagColor}" />
</svg>`;
}

// --------------------------------------------------------------------------
// 4. STANDALONE SYGNET / ICON (1:1 Square)
// --------------------------------------------------------------------------
function generateStandaloneIcon() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
  <title>W-ally App Icon</title>
  <defs>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0038F8" flood-opacity="0.25" />
    </filter>
  </defs>
  <rect width="48" height="48" rx="13" fill="#0038F8" filter="url(#shadow)"/>
  ${eyeIconSvgGroup}
</svg>`;
}

// --------------------------------------------------------------------------
// 5. STACKED / VERTICAL CENTERED LOGO
// --------------------------------------------------------------------------
function generateStackedLogo(isDark = false) {
  const totalW = 160;
  const totalH = 110;

  // Icon centered at top: x = (160 - 48)/2 = 56, y = 8
  const iconX = 56;
  const iconY = 8;

  // Title "W-ally" centered: width approx 90
  const titleFontSize = 28;
  const wallyMeas = getSpacedTextPaths(font800, 'W-ally', 0, 0, titleFontSize, -0.3);
  const titleStartX = (totalW - wallyMeas.totalWidth) / 2;
  const titleY = 78;
  const wallyPaths = getSpacedTextPaths(font800, 'W-ally', titleStartX, titleY, titleFontSize, -0.3);

  // Tagline centered
  const tagFontSize = 7.2;
  const tagMeas = getSpacedTextPaths(font900, 'ACCESSIBILITY PLATFORM', 0, 0, tagFontSize, 1.3);
  const tagStartX = (totalW - tagMeas.totalWidth) / 2;
  const tagY = 93;
  const tagPaths = getSpacedTextPaths(font900, 'ACCESSIBILITY PLATFORM', tagStartX, tagY, tagFontSize, 1.3);

  const textColor = isDark ? '#FFFFFF' : '#0F172A';
  const tagColor = isDark ? '#60A5FA' : '#0038F8';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">
  <title>W-ally Vertical Logo</title>
  <defs>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0038F8" flood-opacity="${isDark ? '0.4' : '0.22'}" />
    </filter>
  </defs>

  <!-- Sygnet / Icon Centered -->
  <g transform="translate(${iconX}, ${iconY})" filter="url(#shadow)">
    <rect width="48" height="48" rx="13" fill="#0038F8"/>
    ${eyeIconSvgGroup}
  </g>

  <!-- Wordmark / Logotyp (W-ally) -->
  <path id="wordmark" d="${wallyPaths.pathData}" fill="${textColor}" />

  <!-- Tagline (ACCESSIBILITY PLATFORM) -->
  <path id="tagline" d="${tagPaths.pathData}" fill="${tagColor}" />
</svg>`;
}

// --------------------------------------------------------------------------
// 6. MONOCHROME BLACK (for Single-Color Printing, Stamps, Laser)
// --------------------------------------------------------------------------
function generateMonochromeBlack() {
  const iconWidth = 48;
  const gap = 14;
  const textStartX = iconWidth + gap;
  const fontSize = 34;

  const wallyPaths = getSpacedTextPaths(font800, 'W-ally', textStartX, 33, fontSize, -0.4);
  const totalW = Math.ceil(textStartX + wallyPaths.totalWidth + 4);
  const totalH = 48;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">
  <title>W-ally Logo (Monochrome Black)</title>
  <!-- Sygnet / Icon in pure black -->
  <rect width="48" height="48" rx="13" fill="#000000"/>
  ${eyeIconSvgGroup}

  <!-- Wordmark / Logotyp in black -->
  <path id="wordmark" d="${wallyPaths.pathData}" fill="#000000" />
</svg>`;
}

// Generate all files
const filesToGenerate = [
  { name: 'w-ally-logo.svg', content: generatePrimaryHorizontalLogo(), desc: 'Główne oficjalne logo poziome (kolor, jasne tło)' },
  { name: 'w-ally-logo-white.svg', content: generatePrimaryHorizontalWhite(), desc: 'Oficjalne logo poziome na ciemne tła (biały logotyp)' },
  { name: 'w-ally-logo-full.svg', content: generateFullLogoWithTagline(false), desc: 'Pełny logotyp z tagline ACCESSIBILITY PLATFORM' },
  { name: 'w-ally-logo-full-white.svg', content: generateFullLogoWithTagline(true), desc: 'Pełny logotyp z tagline na ciemne tła' },
  { name: 'w-ally-icon.svg', content: generateStandaloneIcon(), desc: 'Sam sygnet / ikona aplikacji (kwadrat 48x48)' },
  { name: 'w-ally-logo-vertical.svg', content: generateStackedLogo(false), desc: 'Wersja pionowa / wyśrodkowana (stacked logo)' },
  { name: 'w-ally-logo-mono-black.svg', content: generateMonochromeBlack(), desc: 'Wersja monochromatyczna czarna (do druku jednobarwnego)' },
];

console.log('🚀 Saving W-ally SVG vector logos...');

for (const file of filesToGenerate) {
  // Save to public root
  const pubPath = path.join(publicDir, file.name);
  fs.writeFileSync(pubPath, file.content, 'utf8');

  // Save to public/logos/
  const logoSubPath = path.join(logosDir, file.name);
  fs.writeFileSync(logoSubPath, file.content, 'utf8');

  // Save to brain artifacts directory
  try {
    const brainFilePath = path.join(brainDir, file.name);
    fs.writeFileSync(brainFilePath, file.content, 'utf8');
  } catch (e) {
    // ignore if brain dir not reachable
  }

  console.log(`✓ Generated ${file.name} (${file.desc})`);
}

console.log('🎉 All W-ally SVG logos created successfully!');
