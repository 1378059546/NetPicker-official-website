// Shared configuration for the NetPicker official website generator.

export const LANGS = [
  { code: 'en', short: 'EN', label: 'English', hreflang: 'en', htmlLang: 'en', ogLocale: 'en_US' },
  { code: 'zh', short: '中文', label: '简体中文', hreflang: 'zh-Hans', htmlLang: 'zh-Hans', ogLocale: 'zh_CN' },
  { code: 'ja', short: '日本語', label: '日本語', hreflang: 'ja', htmlLang: 'ja', ogLocale: 'ja_JP' },
  { code: 'de', short: 'DE', label: 'Deutsch', hreflang: 'de', htmlLang: 'de', ogLocale: 'de_DE' },
  { code: 'fr', short: 'FR', label: 'Français', hreflang: 'fr', htmlLang: 'fr', ogLocale: 'fr_FR' },
  { code: 'es', short: 'ES', label: 'Español', hreflang: 'es', htmlLang: 'es', ogLocale: 'es_ES' },
  { code: 'it', short: 'IT', label: 'Italiano', hreflang: 'it', htmlLang: 'it', ogLocale: 'it_IT' },
  { code: 'ko', short: 'KO', label: '한국어', hreflang: 'ko', htmlLang: 'ko', ogLocale: 'ko_KR' },
];

export const PAGES = [
  { key: 'home', slug: '' },
  { key: 'download', slug: 'download' },
  { key: 'guide', slug: 'guide' },
  { key: 'faq', slug: 'faq' },
];

export const DEFAULT_LANG = 'en';

const trimSlash = (value) => value.replace(/\/+$/, '');

export const SITE_URL = trimSlash(process.env.SITE_URL || 'https://1378059546.github.io/NetPicker-official-website');
export const BASE_PATH = trimSlash(process.env.BASE_PATH ?? '/NetPicker-official-website');

export const REPO_URL = 'https://github.com/1378059546/NetPicker-Windows-Per-App-Router';
export const RELEASE_TAG = 'v0.1.0-test';
export const VERSION = 'v0.1.0-test';
export const RELEASE_DATE = '2026-12-21';
export const RELEASE_URL = `${REPO_URL}/releases/tag/${RELEASE_TAG}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const ZIP_NAME = 'NetPicker-friend-test.zip';
export const ZIP_SIZE_BYTES = 181726909;
export const ZIP_SIZE_LABEL = '173 MiB';
export const DOWNLOAD_URL = `${REPO_URL}/releases/download/${RELEASE_TAG}/${ZIP_NAME}`;
export const SUMS_URL = `${REPO_URL}/releases/download/${RELEASE_TAG}/SHA256SUMS.txt`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;
export const README_URL = `${REPO_URL}#readme`;
export const COMPAT_URL = `${REPO_URL}/blob/main/docs/wfp-compat-matrix.md`;
export const SHA256 = '4D15E8FEEF41DD3C26A65887AE14A0500F55DE455714C61574D803519F59DF82';
export const BUILD_DATE = new Date().toISOString().slice(0, 10);

export function relPath(langCode, pageKey) {
  const page = PAGES.find((p) => p.key === pageKey);
  if (!page) throw new Error(`Unknown page: ${pageKey}`);
  return `/${langCode}/${page.slug ? `${page.slug}/` : ''}`;
}

export function relUrl(langCode, pageKey) {
  return `${BASE_PATH}${relPath(langCode, pageKey)}`;
}

export function absUrl(langCode, pageKey) {
  return `${SITE_URL}${relPath(langCode, pageKey)}`;
}

export function assetUrl(pathname) {
  return `${BASE_PATH}/assets/${pathname}`;
}

export function absAssetUrl(pathname) {
  return `${SITE_URL}/assets/${pathname}`;
}

/** App screenshots exist in Simplified Chinese, English and Japanese; other locales reuse English captures. The app UI itself supports all 8 languages. */
export function shotLang(langCode) {
  return ['zh', 'ja'].includes(langCode) ? langCode : 'en';
}

export function outputPathForPage(langCode, pageKey) {
  const page = PAGES.find((p) => p.key === pageKey);
  return `${langCode}/${page.slug ? `${page.slug}/` : ''}index.html`;
}
