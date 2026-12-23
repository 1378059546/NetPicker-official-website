// HTML templates for the NetPicker official website.
// Every page is fully rendered at build time: no client-side framework, no
// runtime data fetching, and crawlable content in all supported languages.

export function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escape text, then turn {{code}} into <code> and **bold** into <strong>. */
export function inline(value) {
  return esc(value)
    .replace(/\{\{([^}]+)\}\}/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

export function plain(value) {
  return String(value).replace(/\{\{([^}]+)\}\}/g, '$1').replace(/\*\*/g, '');
}

const ICONS = {
  route:
    '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H14a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h7.5"/>',
  shield: '<path d="M12 3 19 6v5c0 4.6-2.9 8.2-7 10-4.1-1.8-7-5.4-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
  block: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/>',
  chart: '<path d="M4 4v16h16"/><path d="m7 14 4-4 3 3 4-6"/>',
  sliders: '<path d="M4 7h10"/><circle cx="17" cy="7" r="2.5"/><path d="M20 17H10"/><circle cx="7" cy="17" r="2.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  warning:
    '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18Z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  code: '<path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><path d="m14 4-4 16"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .5C5.7.5.6 5.6.6 11.9c0 5 3.3 9.3 7.8 10.8.6.1.8-.2.8-.6v-2c-3.2.7-3.8-1.4-3.8-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.1 1.2a10.8 10.8 0 0 1 5.7 0c2.1-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6 4.5-1.5 7.8-5.8 7.8-10.8C23.4 5.6 18.3.5 12 .5Z"/>',
};

function icon(name, extraClass = '') {
  const content = ICONS[name];
  if (!content) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="icon${extraClass ? ` ${extraClass}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${content}</svg>`;
}

function ext(href, label, ctx, cls = '', showIcon = true) {
  return `<a${cls ? ` class="${cls}"` : ''} href="${href}" target="_blank" rel="noopener">${esc(label)}${showIcon ? icon('external', 'icon-xs') : ''}</a>`;
}

function sectionHead(eyebrow, title, lead = '', center = false) {
  return `<div class="section-head${center ? ' is-center' : ''}">
        ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
        <h2>${esc(title)}</h2>
        ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
      </div>`;
}

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

function softwareLd(ctx, lang) {
  const c = ctx.contents[lang.code];
  const h = c.home;
  const sl = ctx.shotLang(lang.code);
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'NetPicker',
    softwareVersion: '0.1.0-test',
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'Network routing and firewall utility',
    operatingSystem: 'Windows 10 22H2, Windows 11 (64-bit)',
    description: c.home.seo.description,
    url: ctx.absUrl(lang.code, 'home'),
    downloadUrl: ctx.DOWNLOAD_URL,
    installUrl: ctx.RELEASE_URL,
    fileSize: String(ctx.ZIP_SIZE_BYTES),
    license: ctx.LICENSE_URL,
    screenshot: [
      ctx.absAssetUrl(`img/screens/${sl}/split.webp`),
      ctx.absAssetUrl(`img/screens/${sl}/picker.webp`),
      ctx.absAssetUrl(`img/screens/${sl}/block.webp`),
    ],
    featureList: h.features.items.map((item) => item.title),
    inLanguage: lang.hreflang,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'NetPicker contributors', url: ctx.REPO_URL },
    sameAs: [ctx.REPO_URL],
  };
}

function websiteLd(ctx, lang) {
  const c = ctx.contents[lang.code];
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'NetPicker',
    url: ctx.absUrl(lang.code, 'home'),
    description: c.home.seo.description,
    inLanguage: lang.hreflang,
  };
}

function breadcrumbLd(ctx, lang, pageKey) {
  const c = ctx.contents[lang.code];
  const trail = [
    { '@type': 'ListItem', position: 1, name: c.common.nav.home, item: ctx.absUrl(lang.code, 'home') },
    { '@type': 'ListItem', position: 2, name: c.common.nav[pageKey], item: ctx.absUrl(lang.code, pageKey) },
  ];
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: trail };
}

function faqLd(ctx, lang) {
  const c = ctx.contents[lang.code];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang.hreflang,
    mainEntity: c.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: plain(item.a) },
    })),
  };
}

function articleLd(ctx, lang) {
  const c = ctx.contents[lang.code];
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: c.guide.hero.title,
    description: c.guide.seo.description,
    inLanguage: lang.hreflang,
    datePublished: ctx.BUILD_DATE,
    dateModified: ctx.BUILD_DATE,
    author: { '@type': 'Organization', name: 'NetPicker contributors', url: ctx.REPO_URL },
    publisher: { '@type': 'Organization', name: 'NetPicker contributors', url: ctx.REPO_URL },
    mainEntityOfPage: ctx.absUrl(lang.code, 'guide'),
    about: { '@type': 'SoftwareApplication', name: 'NetPicker' },
  };
}

function jsonLdScripts(blocks) {
  return blocks
    .map((block) => `<script type="application/ld+json">${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`)
    .join('\n  ');
}

/* ------------------------------------------------------------------ */
/* Shared layout                                                       */
/* ------------------------------------------------------------------ */

function header(ctx, lang, active) {
  const c = ctx.contents[lang.code];
  const t = c.common;
  const navItems = [
    ['home', t.nav.home],
    ['download', t.nav.download],
    ['guide', t.nav.guide],
    ['faq', t.nav.faq],
  ];
  const navLinks = navItems
    .map(
      ([key, label]) =>
        `<a class="nav-link${active === key ? ' is-active' : ''}" href="${ctx.relUrl(lang.code, key)}"${active === key ? ' aria-current="page"' : ''}>${esc(label)}</a>`,
    )
    .join('\n        ');

  const langOptions = ctx.LANGS.map((l) => {
    const isCurrent = l.code === lang.code;
    return `<a class="lang-option${isCurrent ? ' is-current' : ''}" href="${ctx.relUrl(l.code, active)}" hreflang="${l.hreflang}" lang="${l.htmlLang}" role="menuitem"${isCurrent ? ' aria-current="true"' : ''}><span class="lang-option-name">${esc(l.label)}</span>${isCurrent ? icon('check') : ''}</a>`;
  }).join('\n          ');

  return `<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="${ctx.relUrl(lang.code, 'home')}" aria-label="NetPicker">
      <img class="brand-mark" src="${ctx.assetUrl('img/logo.svg')}" width="34" height="34" alt="">
      <span class="brand-name">NetPicker</span>
      <span class="brand-version">${esc(ctx.VERSION)}</span>
    </a>
    <nav class="main-nav" id="primary-nav" aria-label="Primary">
      <div class="main-nav-links">
        ${navLinks}
      </div>
      <a class="nav-mobile-source" href="${ctx.REPO_URL}" target="_blank" rel="noopener">${icon('github')}<span>${esc(t.nav.github)}</span>${icon('external', 'icon-xs')}</a>
    </nav>
    <div class="header-actions">
      <div class="lang-switch" data-lang-switch>
        <button type="button" class="lang-btn" aria-expanded="false" aria-haspopup="menu" aria-label="${esc(t.ui.language)}: ${esc(lang.label)}" data-lang-toggle>
          ${icon('globe')}
          <span>${esc(lang.short)}</span>
          ${icon('chevronDown', 'lang-chev')}
        </button>
        <div class="lang-menu" role="menu" hidden data-lang-menu>
          ${langOptions}
        </div>
      </div>
      <a class="icon-btn header-github" href="${ctx.REPO_URL}" target="_blank" rel="noopener" aria-label="${esc(t.nav.github)}" title="${esc(t.nav.github)}">${icon('github')}</a>
      <a class="btn btn-primary btn-sm header-cta" href="${ctx.relUrl(lang.code, 'download')}">
        ${icon('download')}
        <span>${esc(t.actions.downloadShort)}</span>
      </a>
      <button type="button" class="nav-toggle" aria-controls="primary-nav" aria-expanded="false" aria-label="${esc(t.ui.menu)}" data-label-open="${esc(t.ui.menu)}" data-label-close="${esc(t.ui.close)}" data-nav-toggle>
        <span class="nav-toggle-open">${icon('menu')}</span>
        <span class="nav-toggle-close">${icon('x')}</span>
      </button>
    </div>
  </div>
</header>`;
}

function footer(ctx, lang) {
  const c = ctx.contents[lang.code];
  const t = c.common;
  const productLinks = [
    ['home', t.nav.home],
    ['download', t.nav.download],
    ['guide', t.nav.guide],
    ['faq', t.nav.faq],
  ]
    .map(([key, label]) => `<li><a href="${ctx.relUrl(lang.code, key)}">${esc(label)}</a></li>`)
    .join('\n          ');

  const resourceLinks = `
          <li>${ext(ctx.RELEASES_URL, t.footer.links.releases, ctx, '', false)}</li>
          <li>${ext(ctx.README_URL, t.footer.links.readme, ctx, '', false)}</li>
          <li>${ext(ctx.ISSUES_URL, t.footer.links.issues, ctx, '', false)}</li>
          <li>${ext(ctx.COMPAT_URL, t.footer.links.compat, ctx, '', false)}</li>`;

  const projectLinks = `
          <li>${ext(ctx.REPO_URL, t.footer.links.source, ctx, '', false)}</li>
          <li>${ext(ctx.LICENSE_URL, t.footer.links.license, ctx, '', false)}</li>
          <li><a href="${ctx.relUrl(lang.code, 'download')}#verify">${esc(c.download.checksum.title)}</a></li>`;

  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <a class="brand" href="${ctx.relUrl(lang.code, 'home')}" aria-label="NetPicker">
        <img class="brand-mark" src="${ctx.assetUrl('img/logo.svg')}" width="34" height="34" alt="" loading="lazy">
        <span class="brand-name">NetPicker</span>
      </a>
      <p class="footer-blurb">${esc(t.footer.blurb)}</p>
      <p class="footer-badge">${icon('shield')}<span>${esc(t.ui.testBadge)} · ${esc(ctx.VERSION)}</span></p>
    </div>
    <nav class="footer-col" aria-label="${esc(t.footer.product)}">
      <h2>${esc(t.footer.product)}</h2>
      <ul>
          ${productLinks}
      </ul>
    </nav>
    <nav class="footer-col" aria-label="${esc(t.footer.resources)}">
      <h2>${esc(t.footer.resources)}</h2>
      <ul>${resourceLinks}
      </ul>
    </nav>
    <nav class="footer-col" aria-label="${esc(t.footer.project)}">
      <h2>${esc(t.footer.project)}</h2>
      <ul>${projectLinks}
      </ul>
    </nav>
  </div>
  <div class="container footer-bottom">
    <p>${esc(t.footer.disclaimer)}</p>
    <p class="footer-copy">${esc(t.footer.rights)}</p>
  </div>
</footer>`;
}

function layout(ctx, lang, pageKey, { title, seo, jsonLd = [] }, mainHtml) {
  const canonical = ctx.absUrl(lang.code, pageKey);
  const alternates = ctx.LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${ctx.absUrl(l.code, pageKey)}">`,
  ).join('\n  ');
  const xDefault = ctx.absUrl(ctx.DEFAULT_LANG, pageKey);
  const ogAlternates = ctx.LANGS.filter((l) => l.code !== lang.code)
    .map((l) => `<meta property="og:locale:alternate" content="${l.ogLocale}">`)
    .join('\n  ');
  const ogImage = ctx.absAssetUrl(`img/og/${lang.code}.png`);

  return `<!doctype html>
<html lang="${lang.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(seo.description)}">
  <meta name="keywords" content="${esc(seo.keywords || '')}">
  <meta name="author" content="NetPicker contributors">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <meta name="theme-color" content="#0a1018">
  <meta name="color-scheme" content="dark">
  <link rel="canonical" href="${canonical}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${xDefault}">
  <link rel="icon" href="${ctx.assetUrl('img/favicon.ico')}" sizes="any">
  <link rel="icon" type="image/svg+xml" href="${ctx.assetUrl('img/logo.svg')}">
  <link rel="icon" type="image/png" sizes="32x32" href="${ctx.assetUrl('img/favicon-32.png')}">
  <link rel="apple-touch-icon" href="${ctx.assetUrl('img/apple-touch-icon.png')}">
  <link rel="manifest" href="${ctx.BASE_PATH}/site.webmanifest">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="NetPicker">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(seo.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${lang.ogLocale}">
  ${ogAlternates}
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(ctx.contents[lang.code].home.seo.title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(seo.description)}">
  <meta name="twitter:image" content="${ogImage}">
  <script>document.documentElement.classList.add('js');</script>
  <link rel="stylesheet" href="${ctx.assetUrl('css/style.css')}">
  ${jsonLdScripts(jsonLd)}
</head>
<body class="page-${pageKey}">
  <a class="skip-link" href="#main">${esc(ctx.contents[lang.code].common.skip)}</a>
  ${header(ctx, lang, pageKey)}
  <main id="main" tabindex="-1">
${mainHtml}
  </main>
  ${footer(ctx, lang)}
  <script src="${ctx.assetUrl('js/main.js')}" defer></script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ */
/* Reusable page blocks                                                */
/* ------------------------------------------------------------------ */

function ctaBand(ctx, lang, { title, lead, note }) {
  const c = ctx.contents[lang.code];
  const t = c.common;
  return `<section class="section cta-section">
      <div class="container">
        <div class="cta-band reveal">
          <div class="cta-glow" aria-hidden="true"></div>
          <h2>${esc(title)}</h2>
          <p>${esc(lead)}</p>
          <div class="cta-actions">
            <a class="btn btn-primary btn-lg" href="${ctx.DOWNLOAD_URL}" target="_blank" rel="noopener">${icon('download')}<span>${esc(t.actions.download)}</span></a>
            <a class="btn btn-ghost btn-lg" href="${ctx.REPO_URL}" target="_blank" rel="noopener">${icon('github')}<span>${esc(t.actions.source)}</span></a>
          </div>
          ${note ? `<p class="cta-note">${esc(note)}</p>` : ''}
        </div>
      </div>
    </section>`;
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export function pageHome(ctx, lang) {
  const c = ctx.contents[lang.code];
  const h = c.home;
  const t = c.common;
  const sl = ctx.shotLang(lang.code);
  const shot = (key) => ctx.assetUrl(`img/screens/${sl}/${key}.webp`);

  const stats = h.stats
    .map(
      (s) => `<div class="stat">
            <div class="stat-value">${esc(s.value)}</div>
            <p>${esc(s.label)}</p>
          </div>`,
    )
    .join('\n          ');

  const problems = h.problem.points
    .map(
      (p, i) => `<article class="problem-card reveal">
            <span class="card-index">0${i + 1}</span>
            <h3>${esc(p.title)}</h3>
            <p>${inline(p.desc)}</p>
          </article>`,
    )
    .join('\n          ');

  const features = h.features.items
    .map(
      (f) => `<article class="feature-card reveal">
            <div class="feature-icon">${icon(f.icon)}</div>
            <h3>${esc(f.title)}</h3>
            <p>${inline(f.desc)}</p>
          </article>`,
    )
    .join('\n          ');

  const steps = h.how.steps
    .map(
      (s, i) => `<li class="step reveal">
            <span class="step-num">0${i + 1}</span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.desc)}</p>
          </li>`,
    )
    .join('\n          ');

  const [featuredShot, ...smallShots] = h.screens.items;
  const shotFigure = (item, featured = false) => `<figure class="shot-card reveal">
            <div class="shot-bar" aria-hidden="true">
              <span class="shot-dots"><i></i><i></i><i></i></span>
              <span class="shot-title">NetPicker — ${esc(item.title)}</span>
            </div>
            <div class="shot-media">
              <img src="${shot(item.key)}" width="1290" height="830" loading="lazy" decoding="async" alt="${esc(`${item.title}: ${item.caption}`)}">
            </div>
            <figcaption>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.caption)}</p>
            </figcaption>
          </figure>`;

  const compareHead = h.compare.cols
    .map((col, i) => `<th scope="col"${i === 1 ? ' class="col-np"' : ''}>${esc(col)}</th>`)
    .join('');

  const compareRows = h.compare.rows
    .map(
      (row) => `<tr>
              <th scope="row">${esc(row.label)}</th>
              <td class="col-np"><span class="np-cell">${icon('check')}<span>${esc(row.np)}</span></span></td>
              <td>${esc(row.fb)}</td>
              <td>${esc(row.proxy)}</td>
            </tr>`,
    )
    .join('\n            ');

  const main = `
    <section class="hero">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="pill"><span class="pill-dot"></span>${esc(h.hero.badge)}</p>
          <h1>${esc(h.hero.title)} <span class="grad">${esc(h.hero.accent)}</span></h1>
          <p class="hero-lead">${esc(h.hero.lead)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg" href="${ctx.DOWNLOAD_URL}" target="_blank" rel="noopener">${icon('download')}<span>${esc(t.actions.download)}</span></a>
            <a class="btn btn-ghost btn-lg" href="${ctx.relUrl(lang.code, 'guide')}">${icon('book')}<span>${esc(t.actions.guide)}</span></a>
          </div>
          <p class="hero-note">${icon('warning')}<span>${esc(h.hero.note)}</span></p>
          <ul class="hero-chips">
            ${h.hero.chips.map((chip) => `<li>${icon('check')}<span>${esc(chip)}</span></li>`).join('\n            ')}
          </ul>
        </div>
        <div class="hero-visual">
          <div class="hero-glow" aria-hidden="true"></div>
          <div class="app-frame">
            <div class="app-frame-bar" aria-hidden="true">
              <span class="app-dots"><i></i><i></i><i></i></span>
              <span class="app-frame-title">NetPicker</span>
              <span class="app-frame-version">${esc(ctx.VERSION)}</span>
            </div>
            <img src="${shot('split')}" width="1290" height="830" alt="${esc(h.hero.visual.alt)}" fetchpriority="high" decoding="async">
          </div>
          <div class="float-card float-target" aria-hidden="true">
            <span class="float-label">${esc(h.hero.visual.target)}</span>
            <span class="float-value">${esc(h.hero.visual.ip)}</span>
          </div>
          <div class="float-card float-status" aria-hidden="true">
            <span class="status-dot"></span><span>${esc(h.hero.visual.status)}</span>
          </div>
          <div class="float-card float-blocked" aria-hidden="true">
            ${icon('block')}<span>${esc(h.hero.visual.blocked)}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-strip" aria-label="NetPicker">
      <div class="container stats-grid">
          ${stats}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="split-head">
          <div>
            <p class="eyebrow">${esc(h.problem.eyebrow)}</p>
            <h2>${esc(h.problem.title)}</h2>
          </div>
          <p class="lead">${esc(h.problem.lead)}</p>
        </div>
        <div class="problem-grid">
          ${problems}
        </div>
      </div>
    </section>

    <section class="section section-alt" id="features">
      <div class="container">
        ${sectionHead(h.features.eyebrow, h.features.title, h.features.lead, true)}
        <div class="feature-grid">
          ${features}
        </div>
      </div>
    </section>

    <section class="section" id="how-it-works">
      <div class="container">
        ${sectionHead(h.how.eyebrow, h.how.title, '', true)}
        <ol class="steps-grid">
          ${steps}
        </ol>
      </div>
    </section>

    <section class="section section-alt" id="screenshots">
      <div class="container">
        ${sectionHead(h.screens.eyebrow, h.screens.title, h.screens.lead, true)}
        <div class="shot-featured">
          ${shotFigure(featuredShot, true)}
        </div>
        <div class="shot-grid">
          ${smallShots.map((item) => shotFigure(item)).join('\n          ')}
        </div>
        <p class="table-note">${esc(h.screens.languageNote)}</p>
      </div>
    </section>

    <section class="section" id="compare">
      <div class="container">
        ${sectionHead(h.compare.eyebrow, h.compare.title, h.compare.lead)}
        <div class="table-wrap reveal">
          <table class="compare-table">
            <thead>
              <tr>${compareHead}</tr>
            </thead>
            <tbody>
            ${compareRows}
            </tbody>
          </table>
        </div>
        <p class="table-note">${esc(h.compare.note)}</p>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <div class="callout callout-warn reveal">
          <div class="callout-icon">${icon('warning')}</div>
          <div class="callout-body">
            <h2>${esc(h.safety.title)}</h2>
            <p>${esc(h.safety.body)}</p>
            <ul class="warn-list">
              ${h.safety.points.map((point) => `<li>${icon('check')}<span>${esc(point)}</span></li>`).join('\n              ')}
            </ul>
            <a class="text-link" href="${ctx.relUrl(lang.code, 'faq')}#safety">${esc(h.safety.link)} ${icon('arrowRight')}</a>
          </div>
        </div>
      </div>
    </section>

    ${ctaBand(ctx, lang, h.cta)}`;

  return layout(ctx, lang, 'home', { title: h.seo.title, seo: h.seo, jsonLd: [websiteLd(ctx, lang), softwareLd(ctx, lang)] }, main);
}

/* ------------------------------------------------------------------ */
/* Download                                                            */
/* ------------------------------------------------------------------ */

export function pageDownload(ctx, lang) {
  const c = ctx.contents[lang.code];
  const d = c.download;
  const t = c.common;
  const card = d.card;

  const details = card.details
    .map((row) => `<div class="detail-row"><dt>${esc(row.k)}</dt><dd>${esc(row.v)}</dd></div>`)
    .join('\n            ');

  const beforeItems = d.before.items.map((item) => `<li>${icon('check')}<span>${esc(item)}</span></li>`).join('\n            ');

  const installSteps = d.install.steps
    .map(
      (step, i) => `<li class="install-step reveal">
            <span class="step-num">0${i + 1}</span>
            <div>
              <h3>${inline(step.title)}</h3>
              <p>${inline(step.desc)}</p>
            </div>
          </li>`,
    )
    .join('\n          ');

  const reqRows = d.req.rows
    .map((row) => `<tr><th scope="row">${esc(row.k)}</th><td>${esc(row.v)}</td></tr>`)
    .join('\n            ');

  const copyLabel = t.ui.copy;
  const copiedLabel = t.ui.copied;

  const main = `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">${esc(d.hero.eyebrow)}</p>
        <h1>${esc(d.hero.title)}</h1>
        <p class="lead">${esc(d.hero.lead)}</p>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container download-grid">
        <div class="download-card reveal">
          <div class="dl-head">
            <span class="pill pill-blue">${icon('bolt')}<span>${esc(card.tag)}</span></span>
            <span class="dl-version">${esc(card.version)}</span>
          </div>
          <h2 class="dl-filename">${esc(card.filename)}</h2>
          <p class="dl-desc">${esc(card.description)}</p>
          <div class="dl-actions">
            <a class="btn btn-primary btn-lg btn-block" href="${ctx.DOWNLOAD_URL}" target="_blank" rel="noopener">${icon('download')}<span>${esc(card.primary)}</span></a>
            <a class="btn btn-ghost" href="${ctx.RELEASE_URL}" target="_blank" rel="noopener">${icon('github')}<span>${esc(card.secondary)}</span>${icon('external', 'icon-xs')}</a>
          </div>
          <div class="hash-box">
            <div class="hash-head">
              <span>${esc(card.hashLabel)}</span>
              <button type="button" class="copy-btn" data-copy="${ctx.SHA256}" data-copied-label="${esc(copiedLabel)}" data-label="${esc(copyLabel)}">${icon('copy')}<span>${esc(copyLabel)}</span></button>
            </div>
            <code>${ctx.SHA256}</code>
          </div>
          <p class="dl-warning">${icon('warning')}<span>${esc(card.warning)}</span></p>
        </div>
        <aside class="details-card reveal">
          <dl class="details-list">
            ${details}
          </dl>
          <div class="details-links">
            ${ext(ctx.SUMS_URL, card.checksumLink, ctx, 'text-link')}
            ${ext(ctx.REPO_URL, card.sourceLink, ctx, 'text-link')}
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-tight" id="verify">
      <div class="container two-col">
        <div class="panel reveal">
          <div class="panel-icon">${icon('shield')}</div>
          <h2>${esc(d.checksum.title)}</h2>
          <p>${esc(d.checksum.text)}</p>
          <div class="code-block">
            <div class="code-head">
              <span>PowerShell</span>
              <button type="button" class="copy-btn" data-copy="${esc(d.checksum.ps)}" data-copied-label="${esc(copiedLabel)}" data-label="${esc(copyLabel)}">${icon('copy')}<span>${esc(copyLabel)}</span></button>
            </div>
            <pre><code>${esc(d.checksum.ps)}</code></pre>
          </div>
          <p class="small-label">SHA-256</p>
          <div class="hash-box">
            <code>${ctx.SHA256}</code>
            <button type="button" class="copy-btn" data-copy="${ctx.SHA256}" data-copied-label="${esc(copiedLabel)}" data-label="${esc(copyLabel)}">${icon('copy')}<span>${esc(copyLabel)}</span></button>
          </div>
        </div>
        <div class="panel panel-warn reveal">
          <div class="panel-icon">${icon('warning')}</div>
          <h2>${esc(d.before.title)}</h2>
          <ul class="check-list">
            ${beforeItems}
          </ul>
        </div>
      </div>
    </section>

    <section class="section" id="install">
      <div class="container">
        ${sectionHead(d.install.eyebrow, d.install.title, '', false)}
        <ol class="install-steps">
          ${installSteps}
        </ol>
        <p class="install-note">${icon('warning')}<span>${esc(d.install.note)}</span></p>
        <div class="callout callout-plain reveal">
          <div class="callout-icon">${icon('lock')}</div>
          <div class="callout-body">
            <h2>${esc(d.uninstall.title)}</h2>
            <p>${inline(d.uninstall.text)}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt" id="requirements">
      <div class="container narrow">
        ${sectionHead(d.req.eyebrow, d.req.title, '', false)}
        <div class="table-wrap reveal">
          <table class="req-table">
            <tbody>
            ${reqRows}
            </tbody>
          </table>
        </div>
        <p class="table-note">${esc(d.req.note)}</p>
      </div>
    </section>

    <section class="section cta-section">
      <div class="container">
        <div class="cta-band reveal">
          <div class="cta-glow" aria-hidden="true"></div>
          <h2>${esc(d.cta.title)}</h2>
          <p>${esc(d.cta.lead)}</p>
          <div class="cta-actions">
            <a class="btn btn-primary btn-lg" href="${ctx.relUrl(lang.code, 'guide')}">${icon('book')}<span>${esc(t.actions.guide)}</span></a>
            <a class="btn btn-ghost btn-lg" href="${ctx.relUrl(lang.code, 'faq')}">${icon('shield')}<span>${esc(t.nav.faq)}</span></a>
          </div>
        </div>
      </div>
    </section>`;

  return layout(
    ctx,
    lang,
    'download',
    { title: d.seo.title, seo: d.seo, jsonLd: [breadcrumbLd(ctx, lang, 'download'), softwareLd(ctx, lang)] },
    main,
  );
}

/* ------------------------------------------------------------------ */
/* Guide                                                               */
/* ------------------------------------------------------------------ */

export function pageGuide(ctx, lang) {
  const c = ctx.contents[lang.code];
  const g = c.guide;
  const t = c.common;

  const toc = g.sections
    .map((section) => `<li><a href="#${section.id}">${esc(section.title)}</a></li>`)
    .join('\n            ');

  const sections = g.sections
    .map((section) => {
      const paragraphs = (section.paragraphs || []).map((p) => `<p>${inline(p)}</p>`).join('\n          ');
      const bullets = section.bullets
        ? `<ul class="guide-list">${section.bullets.map((b) => `<li>${inline(b)}</li>`).join('')}</ul>`
        : '';
      const steps = section.steps
        ? `<ol class="guide-steps">${section.steps
            .map((step) => `<li><h3>${esc(step.title)}</h3><p>${inline(step.desc)}</p></li>`)
            .join('')}</ol>`
        : '';
      const table = section.table
        ? `<div class="table-wrap"><table class="data-table"><thead><tr>${section.table.headers
            .map((header) => `<th scope="col">${esc(header)}</th>`)
            .join('')}</tr></thead><tbody>${section.table.rows
            .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th scope="row">${inline(cell)}</th>` : `<td>${inline(cell)}</td>`)).join('')}</tr>`)
            .join('')}</tbody></table></div>`
        : '';
      const note = section.note ? `<p class="guide-note">${icon('bolt')}<span>${inline(section.note)}</span></p>` : '';
      return `<section class="guide-section reveal" id="${section.id}">
          <h2>${esc(section.title)}</h2>
          ${paragraphs}
          ${steps}
          ${bullets}
          ${table}
          ${note}
        </section>`;
    })
    .join('\n        ');

  const main = `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">${esc(g.hero.eyebrow)}</p>
        <h1>${esc(g.hero.title)}</h1>
        <p class="lead">${esc(g.hero.lead)}</p>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container guide-layout">
        <aside class="guide-toc">
          <nav aria-label="${esc(t.ui.toc)}">
            <p class="toc-title">${esc(t.ui.toc)}</p>
            <ol>
            ${toc}
            </ol>
          </nav>
        </aside>
        <article class="guide-article">
        ${sections}
        </article>
      </div>
    </section>

    ${ctaBand(ctx, lang, g.cta)}`;

  return layout(
    ctx,
    lang,
    'guide',
    { title: g.seo.title, seo: g.seo, jsonLd: [breadcrumbLd(ctx, lang, 'guide'), articleLd(ctx, lang)] },
    main,
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function pageFaq(ctx, lang) {
  const c = ctx.contents[lang.code];
  const f = c.faq;
  const t = c.common;

  const items = f.items
    .map((item, i) => {
      const attrs = `${i === 2 ? ' id="safety"' : ''}${i === 0 ? ' open' : ''}`;
      return `<details class="faq-item reveal"${attrs}>
            <summary>
              <span class="faq-q">${esc(item.q)}</span>
              <span class="faq-icon">${icon('chevronDown')}</span>
            </summary>
            <div class="faq-answer">
              <p>${inline(item.a)}</p>
            </div>
          </details>`;
    })
    .join('\n          ');

  const main = `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">${esc(f.hero.eyebrow)}</p>
        <h1>${esc(f.hero.title)}</h1>
        <p class="lead">${esc(f.hero.lead)}</p>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container narrow">
        <div class="faq-list">
          ${items}
        </div>
        <div class="more-card reveal">
          <div>
            <h2>${esc(f.more.title)}</h2>
            <p>${inline(f.more.text)}</p>
          </div>
          <a class="btn btn-ghost" href="${ctx.ISSUES_URL}" target="_blank" rel="noopener">${icon('github')}<span>${esc(f.more.link)}</span>${icon('external', 'icon-xs')}</a>
        </div>
      </div>
    </section>`;

  return layout(
    ctx,
    lang,
    'faq',
    { title: f.seo.title, seo: f.seo, jsonLd: [breadcrumbLd(ctx, lang, 'faq'), faqLd(ctx, lang)] },
    main,
  );
}

/* ------------------------------------------------------------------ */
/* Root language gateway and 404                                       */
/* ------------------------------------------------------------------ */

export function pageRoot(ctx) {
  const links = ctx.LANGS.map(
    (l) => `<li><a href="./${l.code}/" hreflang="${l.hreflang}" lang="${l.htmlLang}">${esc(l.label)}</a></li>`,
  ).join('\n        ');
  const alternates = ctx.LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${ctx.absUrl(l.code, 'home')}">`,
  ).join('\n  ');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>NetPicker — Per-App Split Routing &amp; Internet Blocker for Windows</title>
  <meta name="description" content="NetPicker uses a Windows Filtering Platform (WFP) kernel driver to bind each app to the adapter you choose or block its internet entirely.">
  <meta name="robots" content="noindex,follow">
  <meta name="theme-color" content="#0a1018">
  <link rel="canonical" href="${ctx.absUrl('en', 'home')}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${ctx.absUrl('en', 'home')}">
  <link rel="icon" href="./assets/img/favicon.ico" sizes="any">
  <link rel="icon" type="image/svg+xml" href="./assets/img/logo.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="./assets/img/favicon-32.png">
  <link rel="stylesheet" href="./assets/css/style.css">
  <script>
    (function () {
      var supported = ${JSON.stringify(ctx.LANGS.map((l) => l.code))};
      var map = { zh: 'zh', ja: 'ja', de: 'de', fr: 'fr', es: 'es', it: 'it', ko: 'ko' };
      var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
      var target = 'en';
      for (var i = 0; i < list.length; i++) {
        var base = String(list[i] || '').toLowerCase().split('-')[0];
        if (map[base] && supported.indexOf(map[base]) !== -1) { target = map[base]; break; }
      }
      location.replace('./' + target + '/');
    })();
  </script>
  <noscript><meta http-equiv="refresh" content="1; url=./en/"></noscript>
</head>
<body class="page-404">
  <main class="error-page">
    <img src="./assets/img/logo.svg" width="56" height="56" alt="">
    <h1>NetPicker</h1>
    <p>Choose your language to continue.</p>
    <ul class="lang-fallback">
        ${links}
    </ul>
    <p><a class="btn btn-primary" href="./en/">English</a></p>
  </main>
</body>
</html>
`;
}

export function page404(ctx) {
  const links = ctx.LANGS.map(
    (l) => `<li><a href="${ctx.relUrl(l.code, 'home')}" hreflang="${l.hreflang}" lang="${l.htmlLang}">${esc(l.label)}</a></li>`,
  ).join('\n        ');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>404 — NetPicker</title>
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#0a1018">
  <link rel="icon" href="${ctx.assetUrl('img/favicon.ico')}" sizes="any">
  <link rel="icon" type="image/svg+xml" href="${ctx.assetUrl('img/logo.svg')}">
  <link rel="stylesheet" href="${ctx.assetUrl('css/style.css')}">
</head>
<body class="page-404">
  <main class="error-page">
    <img src="${ctx.assetUrl('img/logo.svg')}" width="56" height="56" alt="">
    <p class="eyebrow">Error 404</p>
    <h1>Page not found</h1>
    <p class="error-lead">The page you are looking for does not exist or has moved. Pick a language to head back to the NetPicker overview.</p>
    <ul class="lang-fallback">
        ${links}
    </ul>
    <div class="cta-actions">
      <a class="btn btn-primary" href="${ctx.relUrl('en', 'home')}">English home</a>
      <a class="btn btn-ghost" href="${ctx.relUrl('zh', 'home')}">返回中文首页</a>
    </div>
  </main>
</body>
</html>
`;
}
