#!/usr/bin/env node
/** Renders public/og/default.png (1200×630), favicon.png and apple-touch-icon.png with Playwright. */
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

async function loadPlaywright() {
  try { return await import('playwright'); } catch {
    return createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
  }
}
const { chromium } = await loadPlaywright();
const font = readFileSync(resolve('public/fonts/archivo-wdth.woff2')).toString('base64');
const mono = readFileSync(resolve('public/fonts/plex-mono-400.woff2')).toString('base64');
const favicon = readFileSync(resolve('public/favicon.svg'), 'utf8');
mkdirSync('public/og', { recursive: true });

const og = `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono})}
*{margin:0}body{width:1200px;height:630px;background:#0d1417;color:#eeece6;font-family:A;position:relative;overflow:hidden}
.g{position:absolute;inset:0;background-image:linear-gradient(rgb(238 236 230/.06) 1px,transparent 1px),linear-gradient(90deg,rgb(238 236 230/.06) 1px,transparent 1px);background-size:40px 40px}
.m{position:absolute;left:72px;top:64px;font-family:M;font-size:18px;letter-spacing:.08em;color:#a7b0ae;text-transform:uppercase}
.w{position:absolute;left:72px;top:110px;font-weight:900;font-stretch:62%;font-size:84px;letter-spacing:-.03em}.w b{color:#9bb99c;font-weight:900}
h1{position:absolute;left:72px;bottom:72px;font-weight:800;font-stretch:72%;font-size:132px;line-height:.88;letter-spacing:-.025em}
h1 span{color:#9bb99c}
svg{position:absolute;right:72px;top:96px;width:430px;color:#9bb99c}
</style></head><body><div class="g"></div><p class="m">Rådgivende ingeniører · Hinnerup</p>
<p class="w">Vision<b>+</b></p>
<svg viewBox="0 0 430 260" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 240H430"/><path d="M40 240V90M150 240V90M260 240V90M370 240V90" stroke-dasharray="6 6" opacity=".6"/><path d="M30 90H390v12H30zM390 90l40-6v8l-40 10M60 150h60v80H60zM170 150h70v80h-70zM290 150h60v80h-60z"/></svg>
<h1>Fra vision<br><span>til virkelighed</span></h1></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og); await page.waitForTimeout(300);
await page.screenshot({ path: 'public/og/default.png' });
for (const [file, size] of [['public/favicon.png', 48], ['public/apple-touch-icon.png', 180]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>*{margin:0}svg{width:${size}px;height:${size}px;display:block}</style>${favicon}`);
  await page.screenshot({ path: file, omitBackground: true });
}
await browser.close();
console.log('assets generated');
