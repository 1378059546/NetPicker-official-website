#!/usr/bin/env node
// Build the static NetPicker website into ./docs (served by GitHub Pages).
//
//   node scripts/build.mjs                     # all languages
//   LANGS=en,zh node scripts/build.mjs         # subset for local iteration
//   SITE_URL=https://netpicker.example BASE_PATH= node scripts/build.mjs
//
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as cfg from './site-config.mjs';
import {
  esc,
  pageHome,
  pageDownload,
  pageGuide,
  pageFaq,
  pageRoot,
  page404,
} from './templates.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'site');
const OUT = path.join(ROOT, 'docs');

const requested = (process.env.LANGS || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const activeLangs = requested.length ? cfg.LANGS.filter((l) => requested.includes(l.code)) : cfg.LANGS;
if (requested.length && activeLangs.length !== requested.length) {
  throw new Error(`Unknown language code in LANGS=${process.env.LANGS}. Valid: ${cfg.LANGS.map((l) => l.code).join(', ')}`);
}

// ---------------------------------------------------------------------------
// Load translations
// ---------------------------------------------------------------------------
const contents = {};
for (const lang of activeLangs) {
  const file = path.join(SRC, 'content', `${lang.code}.mjs`);
  if (!fs.existsSync(file)) {
    throw new Error(`Missing content file: ${file}\nCreate it before building this language.`);
  }
  contents[lang.code] = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default;
}

// Validate structural parity with English so templates never hit undefined.
const en = contents.en || (await import(pathToFileURL(path.join(SRC, 'content', 'en.mjs')).href)).default;
function validateContent(code, c) {
  const problems = [];
  const check = (cond, msg) => {
    if (!cond) problems.push(msg);
  };
  const sameLen = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length;

  check(c.meta && c.meta.htmlLang && c.meta.ogLocale, 'meta.htmlLang / meta.ogLocale');
  check(c.common && c.common.nav && c.common.actions && c.common.footer && c.common.ui, 'common.*');

  check(c.home && c.home.seo && c.home.hero, 'home.seo / home.hero');
  if (c.home) {
    check(sameLen(c.home.hero.chips, en.home.hero.chips), `home.hero.chips length (expected ${en.home.hero.chips.length})`);
    check(sameLen(c.home.stats, en.home.stats), `home.stats length (expected ${en.home.stats.length})`);
    check(sameLen(c.home.problem?.points, en.home.problem.points), 'home.problem.points length');
    check(sameLen(c.home.features?.items, en.home.features.items), 'home.features.items length');
    check(sameLen(c.home.how?.steps, en.home.how.steps), 'home.how.steps length');
    check(sameLen(c.home.screens?.items, en.home.screens.items), 'home.screens.items length');
    if (c.home.screens?.items) {
      check(
        c.home.screens.items.map((i) => i.key).join(',') === en.home.screens.items.map((i) => i.key).join(','),
        'home.screens.items keys/order',
      );
    }
    check(sameLen(c.home.compare?.cols, en.home.compare.cols), 'home.compare.cols length');
    check(sameLen(c.home.compare?.rows, en.home.compare.rows), 'home.compare.rows length');
    check(sameLen(c.home.safety?.points, en.home.safety.points), 'home.safety.points length');
    check(c.home.cta && c.home.cta.title, 'home.cta');
  }

  check(c.download && c.download.seo && c.download.hero && c.download.card, 'download.*');
  if (c.download) {
    check(sameLen(c.download.card.details, en.download.card.details), 'download.card.details length');
    check(sameLen(c.download.before?.items, en.download.before.items), 'download.before.items length');
    check(sameLen(c.download.install?.steps, en.download.install.steps), 'download.install.steps length');
    check(sameLen(c.download.req?.rows, en.download.req.rows), 'download.req.rows length');
    check(c.download.checksum && c.download.uninstall && c.download.cta, 'download.checksum / uninstall / cta');
  }

  check(c.guide && c.guide.seo && c.guide.hero, 'guide.*');
  if (c.guide) {
    check(sameLen(c.guide.sections, en.guide.sections), 'guide.sections length');
    if (Array.isArray(c.guide.sections) && Array.isArray(en.guide.sections)) {
      check(
        c.guide.sections.map((s) => s.id).join(',') === en.guide.sections.map((s) => s.id).join(','),
        'guide.sections ids/order',
      );
    }
    check(c.guide.cta, 'guide.cta');
  }

  check(c.faq && c.faq.seo && c.faq.hero, 'faq.*');
  if (c.faq) {
    check(sameLen(c.faq.items, en.faq.items), `faq.items length (expected ${en.faq.items.length})`);
    check(c.faq.more, 'faq.more');
  }

  return problems;
}

let validationFailed = false;
for (const lang of activeLangs) {
  if (lang.code === 'en') continue;
  const problems = validateContent(lang.code, contents[lang.code]);
  if (problems.length) {
    validationFailed = true;
    console.error(`✗ Content structure problems in ${lang.code}.mjs:`);
    for (const p of problems) console.error(`    - ${p}`);
  }
}
if (validationFailed) process.exit(1);

// ---------------------------------------------------------------------------
// Build site
// ---------------------------------------------------------------------------
const ctx = { ...cfg, contents };

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(SRC, 'assets'), path.join(OUT, 'assets'), { recursive: true });

const writers = {
  home: (lang) => pageHome(ctx, lang),
  download: (lang) => pageDownload(ctx, lang),
  guide: (lang) => pageGuide(ctx, lang),
  faq: (lang) => pageFaq(ctx, lang),
};

let pageCount = 0;
for (const lang of activeLangs) {
  for (const page of cfg.PAGES) {
    const html = writers[page.key](lang);
    const outFile = path.join(OUT, cfg.outputPathForPage(lang.code, page.key));
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, 'utf8');
    pageCount++;
  }
}

fs.writeFileSync(path.join(OUT, 'index.html'), pageRoot(ctx), 'utf8');
fs.writeFileSync(path.join(OUT, '404.html'), page404(ctx), 'utf8');
fs.writeFileSync(path.join(OUT, '.nojekyll'), '', 'utf8');

// robots.txt
fs.writeFileSync(
  path.join(OUT, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${cfg.SITE_URL}/sitemap.xml\n`,
  'utf8',
);

// sitemap.xml (only include languages that were actually generated in this build)
const priority = { home: '1.0', download: '0.8', guide: '0.7', faq: '0.6' };
const sitemapEntries = [];
for (const page of cfg.PAGES) {
  for (const lang of activeLangs) {
    const alternates = activeLangs
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${esc(cfg.absUrl(l.code, page.key))}"/>`)
      .join('\n');
    sitemapEntries.push(
      `  <url>\n    <loc>${esc(cfg.absUrl(lang.code, page.key))}</loc>\n    <lastmod>${cfg.BUILD_DATE}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority[page.key]}</priority>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(cfg.absUrl('en', page.key))}"/>\n  </url>`,
    );
  }
}
fs.writeFileSync(
  path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries.join('\n')}\n</urlset>\n`,
  'utf8',
);

// Web app manifest (relative paths work at project-page or custom-domain root)
fs.writeFileSync(
  path.join(OUT, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'NetPicker — Per-App Split Routing & Internet Blocker',
      short_name: 'NetPicker',
      description:
        'Open-source WFP kernel driver that binds each Windows app to the network adapter you choose — or blocks its internet completely.',
      start_url: './en/',
      scope: './',
      display: 'standalone',
      background_color: '#0a1018',
      theme_color: '#0a1018',
      icons: [
        { src: 'assets/img/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
        { src: 'assets/img/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
      ],
    },
    null,
    2,
  ) + '\n',
  'utf8',
);

// Basic sanity: make sure every static asset referenced exists and every
// language has an OG image (generated by scripts/gen_og.py).
for (const lang of activeLangs) {
  const og = path.join(OUT, 'assets', 'img', 'og', `${lang.code}.png`);
  if (!fs.existsSync(og)) console.warn(`⚠ Missing OG image for ${lang.code}: ${path.relative(ROOT, og)} (run python scripts/gen_og.py)`);
}

console.log(`✓ Built ${pageCount} pages for ${activeLangs.map((l) => l.code).join(', ')} (+ root gateway, 404, sitemap, robots, manifest)`);
console.log(`  Output: ${path.relative(ROOT, OUT)}/   Site URL: ${cfg.SITE_URL}/   Base path: ${cfg.BASE_PATH || '/'}`);
