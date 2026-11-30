import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 800, height: 600, deviceScaleFactor: 2 });

  const svgHorizontal = fs.readFileSync('public/w-ally-logo.svg', 'utf8');
  const svgFull = fs.readFileSync('public/w-ally-logo-full.svg', 'utf8');
  const svgWhite = fs.readFileSync('public/w-ally-logo-white.svg', 'utf8');
  const svgIcon = fs.readFileSync('public/w-ally-icon.svg', 'utf8');

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: sans-serif; background: #F1F5F9; padding: 40px; }
          .card { background: white; padding: 24px 32px; border-radius: 16px; margin-bottom: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
          .card.dark { background: #0B1120; }
          h3 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748B; margin-top: 0; margin-bottom: 16px; }
          .card.dark h3 { color: #94A3B8; }
        </style>
      </head>
      <body>
        <div class="card">
          <h3>1. Główne oficjalne logo (poziome)</h3>
          <div>${svgHorizontal}</div>
        </div>
        <div class="card">
          <h3>2. Pełny logotyp z tagline (Accessibility Platform)</h3>
          <div>${svgFull}</div>
        </div>
        <div class="card dark">
          <h3>3. Wersja na ciemne tła</h3>
          <div>${svgWhite}</div>
        </div>
        <div class="card">
          <h3>4. Sam sygnet / ikona (kwadrat)</h3>
          <div>${svgIcon}</div>
        </div>
      </body>
    </html>
  `;

  await page.setContent(html);
  await page.screenshot({ path: 'public/w-ally-logos-preview.png', fullPage: true });
  await browser.close();
  console.log('✓ Successfully generated w-ally-logos-preview.png!');
}

main();
