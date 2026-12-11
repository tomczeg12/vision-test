#!/usr/bin/env node
/** Functional checks of interactive features against the preview server (port 4321). */
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
async function loadPlaywright() {
  try { return await import('playwright'); } catch {
    return createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
  }
}
const { chromium } = await loadPlaywright();
const BASE = process.env.BASE ?? 'http://localhost:4321';
const browser = await chromium.launch();
let failed = 0;
const t = async (name, fn) => {
  try { await fn(); console.log('✓', name); } catch (e) { failed++; console.log('✗', name, '\n  ', e.message); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };

// Contact form: validation + honest mailto fallback (no endpoint configured)
await t('contact form validates and opens mailto', async () => {
  const p = await browser.newPage();
  await p.goto(BASE + '/kontakt/?ydelse=lca');
  assert(await p.isChecked('input[data-id="lca"]'), 'ydelse not preselected from query');
  await p.click('[data-submit]');
  assert((await p.getAttribute('#cf-name', 'aria-invalid')) === 'true', 'name not flagged invalid');
  assert(await p.evaluate(() => document.activeElement?.id === 'cf-name'), 'focus not moved to first invalid');
  assert((await p.textContent('#cf-email-err')).length > 5, 'no email error message');
  await p.fill('#cf-name', 'Test Person');
  await p.fill('#cf-email', 'ikke-en-mail');
  await p.fill('#cf-msg', 'Vi planlægger en tilbygning.');
  await p.check('input[name="samtykke"]');
  await p.click('[data-submit]');
  assert((await p.getAttribute('#cf-email', 'aria-invalid')) === 'true', 'bad email accepted');
  await p.fill('#cf-email', 'test@example.com');
  // capture the mailto navigation instead of following it
  const req = p.waitForEvent('request', { predicate: (r) => r.url().startsWith('mailto:'), timeout: 3000 }).catch(() => null);
  await p.click('[data-submit]');
  await req;
  const status = await p.textContent('[data-status]');
  assert(/mailprogram/.test(status), 'no honest mailto status message: ' + status);
  assert(!/modtaget/.test(status), 'claims the message was received');
  await p.close();
});

await t('mobile menu opens, traps focus, closes on Escape', async () => {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(BASE + '/');
  await p.click('[data-menu-toggle]');
  await p.waitForTimeout(800);
  assert((await p.getAttribute('[data-menu-toggle]', 'aria-expanded')) === 'true', 'not expanded');
  assert(await p.isVisible('#mobile-nav a[href="/ydelser/"]'), 'menu links not visible');
  assert(await p.evaluate(() => document.querySelector('main').inert), 'main not inert');
  for (let i = 0; i < 12; i++) await p.keyboard.press('Tab');
  assert(await p.evaluate(() => document.activeElement.closest('[data-header]') !== null), 'focus escaped menu');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(800);
  assert((await p.getAttribute('[data-menu-toggle]', 'aria-expanded')) === 'false', 'not closed');
  assert(await p.isHidden('#mobile-nav'), 'panel still shown');
  await p.close();
});

await t('project filter shows matching rows and announces count', async () => {
  const p = await browser.newPage();
  await p.goto(BASE + '/projekter/');
  const total = await p.locator('[data-sector]').count();
  await p.click('[data-f="restauration"]');
  const visible = await p.locator('[data-sector]:not([hidden])').count();
  assert(visible > 0 && visible < total, `filter result ${visible}/${total}`);
  assert(/Viser/.test(await p.textContent('[data-filter-status]')), 'no live status');
  await p.click('[data-f="alle"]');
  assert((await p.locator('[data-sector]:not([hidden])').count()) === total, 'reset failed');
  await p.close();
});

await t('building section switches zones by click and arrow keys', async () => {
  const p = await browser.newPage();
  await p.goto(BASE + '/ydelser/');
  await p.click('[data-zone="indeklima"]');
  assert((await p.getAttribute('[data-bsec] svg', 'data-active')) === 'indeklima', 'zone not active');
  assert(await p.isVisible('[data-panel="indeklima"]'), 'panel not shown');
  assert((await p.locator('[data-panel]:visible').count()) === 1, 'more than one panel visible');
  await p.keyboard.press('ArrowDown');
  assert((await p.getAttribute('[data-bsec] svg', 'data-active')) === 'renovering', 'arrow key did not advance');
  await p.close();
});

await t('reduced motion: content visible without animation, blueprint static', async () => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(BASE + '/');
  assert(!(await p.evaluate(() => document.documentElement.classList.contains('motion'))), 'motion class set');
  assert(!(await p.evaluate(() => document.querySelector('[data-blueprint]').classList.contains('js-bp'))), 'blueprint animated');
  const op = await p.evaluate(() => getComputedStyle(document.querySelector('[data-reveal="fade"]')).opacity);
  assert(op === '1', 'reveal content hidden: ' + op);
  assert(await p.isVisible('[data-bp-photo] img'), 'delivery photo not visible');
  await ctx.close();
});

await t('legacy redirects file covers old WordPress routes', async () => {
  const r = (await import('node:fs')).readFileSync('dist/_redirects', 'utf8');
  for (const old of ['/services-ny/', '/om-vision/', '/kontakt-os-ny/', '/mcdonalds/', '/f24/', '/aab/']) assert(r.includes(old), 'missing ' + old);
});

await browser.close();
console.log(failed ? `\n${failed} failed` : '\nAll interaction checks passed');
process.exit(failed ? 1 : 0);
