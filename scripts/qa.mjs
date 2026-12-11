#!/usr/bin/env node
/**
 * Visual + functional QA against a running preview server.
 *   npm run build && npm run preview &   (port 4321)
 *   node scripts/qa.mjs [--pages /,/ydelser/] [--widths 390,1440] [--reduced]
 *
 * For each page × width: full-page screenshot (after scrolling through so
 * reveals fire), console errors, failed requests, horizontal overflow,
 * missing alt text, heading order and duplicate ids. Exit code 1 on problems.
 */
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

// Use a project-local Playwright if installed, else the machine's global one.
async function loadPlaywright() {
  try { return await import('playwright'); } catch {
    const root = execSync('npm root -g').toString().trim();
    return createRequire(root + '/')('playwright');
  }
}
const { chromium } = await loadPlaywright();

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, arr) => {
    if (a.startsWith('--')) acc.push([a.slice(2), arr[i + 1]?.startsWith('--') || arr[i + 1] === undefined ? 'true' : arr[i + 1]]);
    return acc;
  }, []),
);
const BASE = args.base ?? 'http://localhost:4321';
const PAGES = (args.pages ?? '/,/ydelser/,/projekter/,/projekter/mcdonalds/,/om-os/,/kontakt/,/jobs/,/privatlivspolitik/,/404/').split(',');
const WIDTHS = (args.widths ?? '390,768,1440,1920').split(',').map(Number);
const REDUCED = args.reduced === 'true';
const OUT = args.out ?? 'qa/screenshots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
let problems = 0;

for (const width of WIDTHS) {
  const ctx = await browser.newContext({
    viewport: { width, height: width < 600 ? 844 : width < 1000 ? 1024 : 900 },
    deviceScaleFactor: 1,
    reducedMotion: REDUCED ? 'reduce' : 'no-preference',
  });
  for (const path of PAGES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
    page.on('response', (r) => r.status() >= 400 && !r.url().endsWith('/404/') && errors.push(`http ${r.status()}: ${r.url()}`));

    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    // Scroll through slowly so IntersectionObserver / ScrollTrigger fire.
    await page.evaluate(async () => {
      const step = Math.round(innerHeight * 0.6);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 140));
      }
      scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));
    });
    await page.waitForTimeout(1600);

    const report = await page.evaluate(() => {
      const issues = [];
      const docW = document.documentElement.scrollWidth;
      if (docW > innerWidth + 1) {
        const wide = [...document.querySelectorAll('body *')]
          .filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(el).position !== 'fixed')
          .slice(0, 5)
          .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`);
        issues.push(`horizontal overflow: ${docW}px > ${innerWidth}px (${wide.join(', ')})`);
      }
      document.querySelectorAll('img:not([alt])').forEach((img) => issues.push(`img without alt: ${img.src}`));
      const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
      if (hs.filter((h) => h === 1).length !== 1) issues.push(`h1 count = ${hs.filter((h) => h === 1).length}`);
      hs.forEach((h, i) => i && h > hs[i - 1] + 1 && issues.push(`heading jump h${hs[i - 1]} -> h${h}`));
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
      ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => issues.push(`duplicate id: ${id}`));
      document.querySelectorAll('a[href]').forEach((a) => {
        if (!a.textContent.trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]:not([alt=""])')) issues.push(`empty link: ${a.href}`);
      });
      return issues;
    });

    const name = `${OUT}/${(path.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home')}-${width}${REDUCED ? '-reduced' : ''}.png`;
    await page.screenshot({ path: name, fullPage: true });
    const all = [...errors, ...report];
    problems += all.length;
    console.log(`${all.length ? '✗' : '✓'} ${path} @${width}${all.length ? '\n   ' + all.join('\n   ') : ''}`);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(problems ? `\n${problems} problem(s)` : '\nAll checks passed');
process.exit(problems ? 1 : 0);
