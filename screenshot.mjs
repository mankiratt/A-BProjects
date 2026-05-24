import puppeteer from 'file:///C:/Users/Home/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer/lib/puppeteer/puppeteer.js';
import { existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const screenshotDir = join(__dirname, 'temporary screenshots');
if (!existsSync(screenshotDir)) mkdirSync(screenshotDir, { recursive: true });

function nextScreenshotPath(label) {
  let n = 1;
  while (true) {
    const name = label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`;
    const full = join(screenshotDir, name);
    if (!existsSync(full)) return full;
    n++;
  }
}

const url   = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';
const outPath = nextScreenshotPath(label);

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
await new Promise(r => setTimeout(r, 800));
// Disable lazy loading so all images load immediately for accurate layout
await page.evaluate(() => {
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.setAttribute('loading', 'eager');
  });
});
// Scroll to bottom to trigger all images, then back to top
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await new Promise(r => setTimeout(r, 2000));
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise(r => setTimeout(r, 500));
// Force all scroll-animated elements visible for screenshot review
await page.evaluate(() => {
  document.querySelectorAll('[data-animate]').forEach(el => el.classList.add('is-visible'));
});
await new Promise(r => setTimeout(r, 400));
await page.screenshot({ path: outPath, fullPage: true });
await browser.close();

console.log(`Screenshot saved: ${outPath}`);
