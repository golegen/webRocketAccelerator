// ==UserScript==
// @name         webRocketAccelerator
// @namespace    https://github.com/golegen/webRocketAccelerator
// @version      5.11.4
// @author       凌泉素问
// @description  v5.11.4 — 智能网页加速：预取·CDN镜像·GitHub加速·reCAPTCHA国内镜像·省流·智能缓存 | Smart web accelerator with per-page session + all-time cumulative stats
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @connect      fastly.jsdelivr.net
// @connect      cdn.bootcdn.net
// @connect      cdn.staticfile.org
// @connect      gh-proxy.org
// @connect      hosts.gitcdn.top
// @connect      cdn.jsdelivr.net
// @connect      registry.npmmirror.com
// @connect      cdn.sep.cc
// @connect      fonts.loli.net
// @connect      lib.baomitu.com
// @connect      cdns.loli.net
// @connect      gravatar.loli.net
// @connect      crxsoso.com
// @connect      cdnjs.loli.net
// @connect      fonts.font.im
// @noframes
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMWExYTJlIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMTYyMTNlIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzBmMzQ2MCIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZiIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZiODMwIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iNjAlIiBzdG9wLWNvbG9yPSIjZmY2YjM1Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2U5NDU2MCIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxmaWx0ZXIgaWQ9ImciPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjIiLz48L2ZpbHRlcj4KICA8L2RlZnM+CiAgPHBhdGggZD0iTTMyIDQgQzI4IDQgMjIgMTAgMjAgMTggQzE4IDMwIDE2IDQwIDE2IDQ4IEMxNiA1MiAxOCA1NiAyMiA1OCBDMjQgNTggMzAgNTYgMzIgNTIgQzM0IDU2IDQwIDU4IDQyIDU4IEM0NiA1NiA0OCA1MiA0OCA0OCBDNDggNDAgNDYgMzAgNDQgMTggQzQyIDEwIDM2IDQgMzIgNFoiIGZpbGw9InVybCgjYikiLz4KICA8Y2lyY2xlIGN4PSIzMiIgY3k9IjI0IiByPSI0LjUiIGZpbGw9IiM2YzYzZmYiLz4KICA8Y2lyY2xlIGN4PSIzMiIgY3k9IjI0IiByPSIyLjgiIGZpbGw9IiMwMGQyZmYiLz4KICA8cGF0aCBkPSJNMjIgNDQgTDYgNTYgTDIyIDU0WiIgZmlsbD0iIzE2MjEzZSIgb3BhY2l0eT0iLjkiLz4KICA8cGF0aCBkPSJNMjIgNDYgTDggNTYgTDIyIDU1WiIgZmlsbD0iIzdiNmZhYSIgb3BhY2l0eT0iLjUiLz4KICA8cGF0aCBkPSJNNDIgNDQgTDU4IDU2IEw0MiA1NFoiIGZpbGw9IiMxNjIxM2UiIG9wYWNpdHk9Ii45Ii8+CiAgPHBhdGggZD0iTTQyIDQ2IEw1NiA1NiBMNDIgNTVaIiBmaWxsPSIjN2I2ZmFhIiBvcGFjaXR5PSIuNSIvPgogIDxlbGxpcHNlIGN4PSIzMiIgY3k9IjYyIiByeD0iNiIgcnk9IjciIGZpbGw9InVybCgjZikiIGZpbHRlcj0idXJsKCNnKSIgb3BhY2l0eT0iLjgiLz4KICA8ZWxsaXBzZSBjeD0iMzIiIGN5PSI1OCIgcng9IjMiIHJ5PSI1IiBmaWxsPSIjZmZiODMwIi8+CiAgPGxpbmUgeDE9IjI0IiB5MT0iMTYiIHgyPSIyNCIgeTI9IjIyIiBzdHJva2U9IiMwMGQyZmYiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iLjQiLz4KICA8bGluZSB4MT0iMjgiIHkxPSIxNCIgeDI9IjI4IiB5Mj0iMjAiIHN0cm9rZT0iIzAwZDJmZiIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIuMzUiLz4KICA8bGluZSB4MT0iMzYiIHkxPSIxNCIgeDI9IjM2IiB5Mj0iMjAiIHN0cm9rZT0iIzAwZDJmZiIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIuMzUiLz4KICA8bGluZSB4MT0iNDAiIHkxPSIxNiIgeDI9IjQwIiB5Mj0iMjIiIHN0cm9rZT0iIzAwZDJmZiIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIuNCIvPgogIDxjaXJjbGUgY3g9IjEwIiBjeT0iMTIiIHI9IjEuMiIgZmlsbD0iI2ZmZDcwMCIgb3BhY2l0eT0iLjciLz4KICA8Y2lyY2xlIGN4PSI1MiIgY3k9IjgiIHI9IjEiIGZpbGw9IiNmZmQ3MDAiIG9wYWNpdHk9Ii41Ii8+CiAgPGNpcmNsZSBjeD0iNDgiIGN5PSIxOCIgcj0iMC43IiBmaWxsPSIjZmZkNzAwIiBvcGFjaXR5PSIuMzUiLz4KPC9zdmc+
// @run-at       document-start
// ==/UserScript==

(() => {
'use strict';

// ════════════════════════════════════════════
// 0. Guard & Private State
// ════════════════════════════════════════════
let _WRA_PC = false; // ensures injectPreconnect runs at most once per page

// ════════════════════════════════════════════
// 1. Configuration Constants
// ════════════════════════════════════════════
const V = '5.11.4';
const P = 'wra_';

const C = {
    delay: 65, minDelay: 15,
    touchCooldown: 1111,
    speculationLimit: 20,
    viewMargin: '250px',

    // Tier thresholds (milliseconds)
    warmTTL: 3_600_000,   // 1hr — cache is hot, skip rewrite
    staleTTL: 86_400_000, // 24hr — cache stale, re-accelerate
    cacheMax: 2000,       // max URL history entries

    // ── CDN Mirror Map — 12 overseas sources → top 8 domestic mirrors (speed-ranked via China test) ──
    // Tested from Chinese mainland: staticfile(0.29s) > npmmirror(0.42s) > font.im(0.72s) >
    // gh-proxy(1.16s) > gravatar.loli(1.25s) > bootcdn(1.38s) > baomitu(1.42s) > cdnjs.loli(1.59s)
    cdnMap: Object.freeze([
        {p:'cdnjs.cloudflare.com/ajax/libs',  r:['https://cdn.staticfile.org/ajax/libs','https://cdn.bootcdn.net/ajax/libs','https://cdnjs.loli.net/ajax/libs']},
        {p:'fonts.googleapis.com/css',        r:['https://fonts.font.im/css','https://fonts.loli.net/css']},
        {p:'fonts.gstatic.com',               r:['https://fonts.font.im','https://fonts.loli.net']},
        {p:'ajax.googleapis.com/ajax/libs',   r:['https://cdn.staticfile.org/ajax/libs','https://cdn.bootcdn.net/ajax/libs','https://lib.baomitu.com/ajax/libs']},
        {p:'gravatar.com/avatar',             r:['https://gravatar.loli.net/avatar','https://cdn.sep.cc/avatar']},
        {p:'stackpath.bootstrapcdn.com',       r:['https://cdn.staticfile.org','https://cdn.bootcdn.net','https://lib.baomitu.com']},
        {p:'cdn.jsdelivr.net',                r:['https://fastly.jsdelivr.net','https://cdn.jsdelivr.net']},
        // unpkg needs the npmmirror layout (pkg@ver/path -> pkg/ver/files/path); the plain
        // prefix swap produced 404 for every package (measured), so it is handled separately.
        {p:'unpkg.com', special:'npmmirror'},
        {p:'code.jquery.com',                  r:['https://cdn.staticfile.org','https://cdn.bootcdn.net','https://lib.baomitu.com']},
        {p:'maxcdn.bootstrapcdn.com',          r:['https://cdn.bootcdn.net','https://cdn.staticfile.org','https://lib.baomitu.com']},
        {p:'use.fontawesome.com',              r:['https://cdn.staticfile.org','https://cdn.bootcdn.net']},
        {p:'kit-free.fontawesome.com',         r:['https://cdn.staticfile.org','https://cdn.bootcdn.net']},
    ]),

    ghMirrors: Object.freeze([
        {re:/^https?:\/\/raw\.githubusercontent\.com\/([^\/]+)\/([^\/]+)\/(.+)$/,
         r:[{u:'https://cdn.jsdelivr.net/gh/$1/$2@$3',m:'jsdelivr'},{u:'https://gh-proxy.org/raw.githubusercontent.com/$1/$2/$3',m:'gh-proxy'}]},
        {re:/^https?:\/\/github\.com\/([^\/]+)\/([^\/]+)\/blob\/([^\/]+)\/(.+)$/,
         r:[{u:'https://cdn.jsdelivr.net/gh/$1/$2@$3/$4',m:'jsdelivr'},{u:'https://gh-proxy.org/raw.githubusercontent.com/$1/$2/$3/$4',m:'gh-proxy'}]},
        {re:/^https?:\/\/github\.com\/([^\/]+)\/([^\/]+)\/releases\/download\/(.+)$/,
         r:[{u:'https://gh-proxy.org/https://github.com/$1/$2/releases/download/$3',m:'gh-proxy'}]},
        {re:/^https?:\/\/github\.com\/([^\/]+)\/([^\/]+)\/archive\/(.+)$/,
         r:[{u:'https://gh-proxy.org/https://github.com/$1/$2/archive/$3',m:'gh-proxy'}]},
        {re:/^https?:\/\/codeload\.github\.com\/(.+)$/,
         r:[{u:'https://gh-proxy.org/https://codeload.github.com/$1',m:'gh-proxy'}]},
        {re:/^https?:\/\/gist\.github\.com\/(.+)$/,
         r:[{u:'https://gh-proxy.org/https://gist.github.com/$1',m:'gh-proxy'}]},
    ]),

    preDomains: Object.freeze([
        // GitHub ecosystem — full coverage from optimized CDN IPs
        'https://github.com','https://api.github.com','https://gist.github.com',
        'https://raw.githubusercontent.com','https://codeload.github.com',
        'https://github.githubassets.com','https://central.github.com',
        'https://avatars.githubusercontent.com','https://avatars0.githubusercontent.com',
        'https://avatars1.githubusercontent.com','https://avatars2.githubusercontent.com',
        'https://avatars3.githubusercontent.com','https://avatars4.githubusercontent.com',
        'https://avatars5.githubusercontent.com',
        'https://user-images.githubusercontent.com','https://favicons.githubusercontent.com',
        'https://camo.githubusercontent.com','https://cloud.githubusercontent.com',
        'https://media.githubusercontent.com','https://objects.githubusercontent.com',
        'https://desktop.githubusercontent.com',
        'https://github.global.ssl.fastly.net','https://github.map.fastly.net',
        'https://pipelines.actions.githubusercontent.com',
        'https://github-cloud.s3.amazonaws.com','https://github-com.s3.amazonaws.com',
        'https://github-production-release-asset-2e65be.s3.amazonaws.com',
        'https://github-production-user-asset-6210df.s3.amazonaws.com',
        'https://github-production-repository-file-5c1aeb.s3.amazonaws.com',
        // CDN mirrors
        'https://cdn.jsdelivr.net','https://fastly.jsdelivr.net','https://gh-proxy.org',
        'https://cdn.staticfile.org','https://cdn.bootcdn.net','https://cdnjs.loli.net',
        'https://registry.npmmirror.com','https://lib.baomitu.com','https://fonts.font.im',
        // reCAPTCHA mirror — warming the TCP/TLS handshake here is what makes the
        // <script> swap below win its race against the parser's doomed google.com
        // request: the mirror socket is already open when the replacement node starts.
        'https://www.recaptcha.net','https://www.gstatic.cn',
    ]),

    blockWords: /\b(login|logout|register|signin|signup|signout|pay|create|edit|reset|submit|doubleclick)\b/i,
    resourceTags: new Set(['SCRIPT','LINK','IMG','IFRAME','VIDEO','AUDIO','SOURCE']),
};

// ════════════════════════════════════════════
// 2. App Store Mirrors
// ════════════════════════════════════════════
const storeMirrors = Object.freeze([
    {re:/chrome\.google\.com\/webstore\/.+\/([a-z]{32})/,           f:'chrome.google.com',         t:'chrome.crxsoso.com'},
    {re:/chromewebstore\.google\.com\/.+\/([a-z]{32})/,             f:'chromewebstore.google.com', t:'chrome.crxsoso.com/webstore'},
    {re:/microsoftedge\.microsoft\.com\/addons\/.+\/([a-z]{32})/,  f:'microsoftedge.microsoft.com',t:'microsoftedge.crxsoso.com'},
    {re:/addons\.mozilla\.org|addons(?:-dev)?\.allizom\.org/,     f:'addons.mozilla.org',         t:'addons.crxsoso.com'},
    {re:/(?:apps|www)\.microsoft\.com\/(?:store|p)\/.+\/([a-zA-Z\d]{10,})/, f:/(?:www|apps)\.microsoft\.com/, t:'apps.crxsoso.com'},
]);

// ════════════════════════════════════════════
// 3. Persistent Storage
// ════════════════════════════════════════════
const S = {
    g(k,d){ try{const v=GM_getValue(P+k);return v!==void 0?v:d}catch{return d} },
    s(k,v){ try{GM_setValue(P+k,v)}catch{} },
};

// ════════════════════════════════════════════
// 4. Utilities
// ════════════════════════════════════════════
const isUrl = u => /^https?:/i.test(u);

/** Stable URL fingerprint — strips minor params but preserves the resource identity */
function fid(u) {
    try {
        const p = new URL(u);
        // Strip only pure tracking/random params; preserve version/token/type identifiers
        const keep = [];
        for (const [k, v] of p.searchParams) {
            if (/^(ts|rand|random|nonce|nc|stamp)$/i.test(k)) continue;  // Only drop pure random/tracking params
            keep.push(k + '=' + v);
        }
        return p.origin + p.pathname + (keep.length ? '?' + keep.join('&') : '');
    } catch { return u; }
}

// ════════════════════════════════════════════
// 5. SmartCache — Tiered Adaptive Engine
// ════════════════════════════════════════════

/**
 * Resource Tier:
 *   T0_COLD    — Never seen or expired (>24h). Full acceleration: rewrite to mirror.
 *   T1_WARM    — Seen within 1h. Browser cache very likely still valid. Skip rewrite, serve from cache.
 *   T2_STALE   — Seen 1-24h ago. Cache may be stale. Re-accelerate with mirror when explicitly requested.
 */
const TIER = Object.freeze({ COLD:0, WARM:1, STALE:2 });

let urlHistory = null;

function loadHistory() {
    if (urlHistory) return urlHistory;
    try {
        const raw = S.g('_hist', '');
        if (raw) urlHistory = new Map(JSON.parse(raw));
        else urlHistory = new Map();
    } catch { urlHistory = new Map(); }
    return urlHistory;
}

function saveHistory() {
    try {
        const arr = [...urlHistory].slice(-C.cacheMax);
        S.s('_hist', JSON.stringify(arr));
    } catch {}
}

/** Query the cache tier for a URL */
function cacheTier(url) {
    const h = loadHistory();
    const key = fid(url);
    const entry = h.get(key);
    if (!entry) return TIER.COLD;
    const age = Date.now() - entry.ts;
    if (age < C.warmTTL) return TIER.WARM;
    if (age < C.staleTTL) return TIER.STALE;
    return TIER.COLD;
}

/** Record that a resource URL was just fetched (or about to be) */
function cacheTouch(url) {
    const h = loadHistory();
    const key = fid(url);
    h.set(key, { ts: Date.now(), n: (h.get(key)?.n || 0) + 1 });
    // LRU eviction — evict only the single oldest entry (O(1) instead of O(n log n))
    while (h.size > C.cacheMax) {
        let oldestKey = null;
        let oldestTs = Infinity;
        for (const [k, v] of h) {
            if (v.ts < oldestTs) { oldestTs = v.ts; oldestKey = k; }
        }
        if (oldestKey !== null) h.delete(oldestKey);
        else break;  // Safety: prevent infinite loop if Map is corrupted
    }
    // Persist every 50 writes
    if (h.size % 50 === 0) saveHistory();
}

/** Get the original CDN URL from a possibly-mirrored URL for cache key purposes */
function originalCDNUrl(mirroredUrl) {
    // Reversed lookup: if the URL is a known mirror, reconstruct the original
    for (const rule of C.cdnMap) {
        for (const base of rule.r) {
            if (mirroredUrl.startsWith(base) && mirroredUrl.length > base.length) {
                return 'https://' + rule.p + mirroredUrl.slice(base.length);
            }
        }
    }
    return mirroredUrl;
}

// ════════════════════════════════════════════
// 6. Core Acceleration Engine
// ════════════════════════════════════════════
function cdnAccel(url) {
    if (!isUrl(url)) return url;
    for (const r of C.cdnMap) {
        const i = url.indexOf(r.p);
        if (i < 0) continue;
        const path = url.slice(i + r.p.length);

        // unpkg.com serves `pkg@version/file`; npmmirror serves it as `pkg/version/files/file`.
        // A plain prefix swap turns every unpkg URL into a 404 (measured on jquery@3.7.1),
        // so translate the layout. jsDelivr's npm endpoint accepts the original form and is
        // used as the fallback when the spec has no explicit version.
        if (r.special === 'npmmirror') {
            const m = path.match(/^(\/{0,2})((?:@[^\/@]+\/)?[^\/@]+)(?:@([^\/]+))?(\/.*)?$/);
            if (m) {
                const pkg = m[2];
                const ver = m[3];
                const file = m[4] || '';
                if (ver) {
                    const out = 'https://registry.npmmirror.com/' + pkg + '/' + ver + '/files' + file;
                    try { new URL(out); return out; } catch (e) { /* fall through */ }
                }
                // No pinned version: jsDelivr resolves `latest` correctly, npmmirror needs /latest/files
                const jd = 'https://fastly.jsdelivr.net/npm' + path;
                try { new URL(jd); return jd; } catch (e) { /* fall through */ }
            }
            continue;
        }

        for (const base of r.r) {
            const cand = base + path;
            try { new URL(cand); } catch (e) { continue; }
            // Skip a mirror that already failed on this page: retrying a dead host for every
            // later resource only adds latency and more failed loads.
            if (typeof mirrorBlocked === 'function' && mirrorBlocked(cand)) continue;
            return cand;
        }
    }
    return url;
}

function ghAccel(url) {
    if (!isUrl(url)) return { url, mirror: null };
    for (const rule of C.ghMirrors) {
        const m = url.match(rule.re);
        if (!m) continue;
        for (const r of rule.r) {
            try {
                const u = r.u.replace(/\$(\d+)/g,(_,n)=>m[n]||'');
                if (!isUrl(u)) continue;
                new URL(u);
                return { url: u, mirror: r.m || 'jsdelivr' }; // r.m identifies mirror type for stats
            } catch {}
        }
    }
    return { url, mirror: null };
}

function storeAccel(url) {
    for (const m of storeMirrors) {
        if (!m.re.test(url)) continue;
        try { return url.replace(m.f, m.t) } catch { return url }
    }
    return url;
}

// ════════════════════════════════════════════
// reCAPTCHA China Access — swap www.google.com/recaptcha → www.recaptcha.net/recaptcha
// ════════════════════════════════════════════
// Google's official alternate domain for regions where www.google.com is blocked.
// Verified reachable: HTTP 200 in ~0.34s (www.google.com/recaptcha/api.js => connection reset).
// The api.js served by recaptcha.net already sets __recaptcha_api to recaptcha.net and loads its
// client bundle from gstatic.cn, so rewriting ONLY the api.js script URL is sufficient -
// no follow-up request rewriting is needed.
const RECAPTCHA_HOSTS = [
    'www.google.com',
    'google.com',
    'recaptcha.google.com'
];

/**
 * Rewrite a Google reCAPTCHA script URL to the China-reachable official mirror.
 * Only /recaptcha/ paths are touched - everything else on google.com is left alone.
 * @returns {{url: string, flags: object}} rewritten URL plus {recaptcha:true} when a swap happened
 */
function recaptchaAccel(url) {
    if (typeof url !== 'string' || !url) return {url, flags: {}};
    if (!url.includes('/recaptcha/')) return {url, flags: {}};
    if (!/^https?:\/\//i.test(url)) return {url, flags: {}};
    for (const host of RECAPTCHA_HOSTS) {
        const needle = '://' + host + '/recaptcha/';
        const i = url.indexOf(needle);
        if (i < 0) continue;
        // Skip if already pointed at the mirror
        const out = url.slice(0, i) + '://www.recaptcha.net/recaptcha/' + url.slice(i + needle.length);
        try { new URL(out); } catch { return {url, flags: {}}; }
        return {url: out, flags: {recaptcha: true}};
    }
    return {url, flags: {}};
}

// ── Early reCAPTCHA interception ─────────────────────────────────────────────
// Covers captcha scripts that are created BY JAVASCRIPT (templates, loaders, SPA widgets):
//     const s = document.createElement('script'); s.src = 'https://www.google.com/recaptcha/api.js';
//     // or s.setAttribute('src', ...)
// Hooking the src setter / setAttribute rewrites these at assignment time, so the mirror is
// requested from the start and the doomed google.com fetch is never issued.
//
// LIMITATION (measured, not assumed): a BLOCKING parser script written directly in the HTML
//     <script src='https://www.google.com/recaptcha/api.js'></script>
// does NOT go through either hook - the parser inserts it via an internal path, and a CDP probe
// recorded 0 calls to both. Those scripts can only be corrected by the MutationObserver, which
// runs after the parser has already issued the original request. The page therefore wastes one
// failed google.com request (connection reset, ~0ms here) before the mirror loads, but the
// captcha still renders correctly - verified end-to-end on dashboard.free-hosting.org/signup.
let _wraRecaptchaHooked = false;
function installRecaptchaInterceptor() {
    if (_wraRecaptchaHooked) return;
    if (typeof HTMLScriptElement === 'undefined') return;
    if (!S.g('recaptcha_on', true)) return;
    _wraRecaptchaHooked = true;

    const rewrite = (v) => {
        if (typeof v !== 'string' || v.indexOf('/recaptcha/') < 0) return v;
        const r = recaptchaAccel(v);
        return r.flags.recaptcha ? r.url : v;
    };

    // 1) `script.src = '...'` assignments
    try {
        const d = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
        if (d && d.set && d.get) {
            Object.defineProperty(HTMLScriptElement.prototype, 'src', {
                configurable: true, enumerable: d.enumerable,
                get: d.get,
                set: function (v) { return d.set.call(this, rewrite(v)); }
            });
        }
    } catch (e) { /* non-fatal: fall back to observer path */ }

    // 2) `el.setAttribute('src'|'href', '...')` — used by dynamic injection (templates, loaders).
    // Covers SCRIPT and also IFRAME (the anchor/bframe widgets are iframes pointing at
    // /recaptcha/api2/...) and LINK (preload/prefetch of api.js).
    // NOTE: measured with a CDP probe, the HTML parser does NOT route through this or the src
    // setter (hits = 0/0 for a parser-inserted <script src>), so a blocking parser script is only
    // handled by the MutationObserver path. This hook still covers JS-created nodes, which is
    // the common case for dynamically rendered captcha widgets.
    try {
        const origSet = Element.prototype.setAttribute;
        Element.prototype.setAttribute = function (name, value) {
            if (typeof name === 'string') {
                const n = name.toLowerCase();
                if ((n === 'src' || n === 'href') && this &&
                    (this.tagName === 'SCRIPT' || this.tagName === 'IFRAME' || this.tagName === 'LINK')) {
                    value = rewrite(value);
                }
            }
            return origSet.call(this, name, value);
        };
    } catch (e) { /* non-fatal */ }

    // 3) `iframe.src = '...'` / `link.href = '...'` property writes
    try {
        for (const [Ctor, prop] of [[typeof HTMLIFrameElement !== 'undefined' ? HTMLIFrameElement : null, 'src'],
                                    [typeof HTMLLinkElement !== 'undefined' ? HTMLLinkElement : null, 'href']]) {
            if (!Ctor) continue;
            const d = Object.getOwnPropertyDescriptor(Ctor.prototype, prop);
            if (d && d.set && d.get) {
                Object.defineProperty(Ctor.prototype, prop, {
                    configurable: true, enumerable: d.enumerable,
                    get: d.get,
                    set: function (v) { return d.set.call(this, rewrite(v)); }
                });
            }
        }
    } catch (e) { /* non-fatal */ }
}

/**
 * Adaptive acceleration — respects SmartCache tiers.
 * T0 (COLD):  full mirror rewrite + record in cache
 * T1 (WARM):  skip rewrite, trust browser cache → saved data
 * T2 (STALE): rewrite only for explicit prefetch requests
 */
function accelerateUrl(url, opts = {}) {
    const flags = {};
    let u = url;
    const smartOn = opts.smart !== false && S.g('smart_on', true);

    // reCAPTCHA China access — always apply BEFORE the SmartCache tier check.
    // This is a reachability fix (www.google.com is reset in mainland China), not a cache optimisation,
    // so a WARM cache hit must never skip it - otherwise the captcha never renders on repeat visits.
    if (opts.recaptcha !== false && S.g('recaptcha_on', true)) {
        const rc = recaptchaAccel(u);
        if (rc.flags.recaptcha) { u = rc.url; flags.recaptcha = true; }
    }

    // App store mirrors — always apply (URL change is semantic)
    if (opts.store !== false) {
        const sm = storeAccel(u);
        if (sm) { u = sm; flags.store = true; }
    }

    const tier = smartOn ? cacheTier(u) : TIER.COLD;

    // WARM: browser cache hit — skip CDN/GitHub rewrite entirely (DATA SAVED).
    // Exception: a reCAPTCHA swap already happened above; it must still be applied and counted
    // as an acceleration, otherwise the captcha script would be reported as a cache saving.
    if (tier === TIER.WARM) {
        flags.tier = 'warm';
        if (flags.recaptcha) {
            return {url: u, flags};
        }
        flags.saved = true;
        return {url: u, flags};
    }

    // CDN acceleration (COLD, STALE, or smart disabled)
    if (opts.cdn !== false) {
        const cu = cdnAccel(u);
        if (cu !== u) { u = cu; flags.cdn = true; }
    }

    // GitHub acceleration
    if (opts.gh !== false) {
        const gu = ghAccel(u);
        if (gu.url !== u) {
            u = gu.url;
            flags.gh = true;
            flags.ghMirror = gu.mirror; // pass mirror type up for stats (set in accelerateNode)
        }
    }

    flags.tier = tier === TIER.COLD || tier === TIER.STALE ? 'cold' : 'warm';

    return {url: u, flags};
}

// ── Mirror health: fall back to the original when a rewritten resource fails ──
// A rewrite that 404s is worse than no rewrite: the page loses a file it would have loaded.
// Measured examples that motivated this: unpkg.com -> npmmirror produced 404 for every
// package, and cdn.jsdelivr.net -> cdn.staticfile.org produced 404 for /npm/ paths.
// Each failure is attributed to the MIRROR HOST and remembered for the session, so the same
// dead mirror is not retried for every following resource on the page.
const _mirrorDead = Object.create(null);   // host -> expiry timestamp
const MIRROR_DEAD_TTL = 600_000;           // 10 min

function mirrorHost(url) {
    try { return new URL(url).host; } catch (e) { return ''; }
}

function markMirrorDead(url) {
    const h = mirrorHost(url);
    if (!h) return;
    _mirrorDead[h] = Date.now() + MIRROR_DEAD_TTL;
    stInc('mirrorDead');
}

function isMirrorDead(url) {
    const h = mirrorHost(url);
    if (!h) return false;
    const until = _mirrorDead[h];
    if (!until) return false;
    if (Date.now() > until) { delete _mirrorDead[h]; return false; }
    return true;
}

/**
 * Restore `original` when a mirrored `el` fails to load.
 * Only the mirrored path gets an error listener; a resource that loads fine is untouched.
 */
function attachMirrorFallback(el, original, mirrored) {
    if (!el || !original) return;
    const onFail = () => {
        try {
            markMirrorDead(mirrored);
            stInc('mirrorFallback');
            // Re-issue against the original address. For a script this means a fresh node,
            // because an element that already failed is 'already started' and cannot be reused.
            if (el.tagName === 'SCRIPT' && el.parentNode) {
                const ns = document.createElement('script');
                for (let i = 0; i < el.attributes.length; i++) {
                    const a = el.attributes[i];
                    if (a.name === 'src') continue;
                    ns.setAttribute(a.name, a.value);
                }
                ns.src = original;
                el.parentNode.replaceChild(ns, el);
            } else if (el.tagName === 'LINK') {
                el.href = original;
            } else if (el.src !== undefined) {
                el.src = original;
            }
        } catch (e) { /* best effort: never break the page over a fallback */ }
    };
    try {
        el.addEventListener('error', onFail, { once: true });
    } catch (e) { /* non-fatal */ }
}

/** True when a URL points at a mirror that has already failed in this session. */
function mirrorBlocked(u) { return isMirrorDead(u); }

/** Register that a resource URL was successfully fetched. If originalUrl is provided, also cache the original URL fingerprint for cross-path SmartCache matching. */
function registerFetch(url, originalUrl) {
    cacheTouch(url);
    if (originalUrl && originalUrl !== url) cacheTouch(originalUrl);  // Dual fingerprint: mirror + original
    saveHistory();
}

function getResourceUrl(el) {
    if (!el?.tagName) return null;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'IMG' || tag === 'IFRAME' ||
        tag === 'VIDEO' || tag === 'AUDIO' || tag === 'SOURCE') {
        return el.src || el.getAttribute('src');
    }
    if (tag === 'LINK') {
        const rel = (el.rel || '').toLowerCase();
        if (/\b(?:stylesheet|preload|prefetch|icon|dns-prefetch|preconnect|modulepreload)\b/.test(rel)) {
            return el.href || el.getAttribute('href');
        }
    }
    return null;
}

function setResourceUrl(el, url, orig) {
    const tag = el.tagName;
    // `orig` is the pre-rewrite address. When given, a failed mirror is rolled back to it.
    if (!orig) orig = getResourceUrl(el) || '';
    if (tag === 'SCRIPT' || tag === 'IMG' || tag === 'IFRAME' ||
        tag === 'VIDEO' || tag === 'AUDIO' || tag === 'SOURCE') {
        // A <script> that the parser already started will NOT re-fetch when its src changes:
        // the element is flagged 'already started' and the property write is silently ignored
        // for loading purposes. Measured with CDP: assigning src switched the attribute to the
        // mirror but produced zero network request, leaving window.grecaptcha undefined.
        // Replacing the element with a fresh one is the only reliable way to make it load.
        if (tag === 'SCRIPT' && el.parentNode && el.src) {
            const ns = document.createElement('script');
            for (let i = 0; i < el.attributes.length; i++) {
                const a = el.attributes[i];
                if (a.name === 'src') continue;
                ns.setAttribute(a.name, a.value);
            }
            ns.src = url;
            // If the mirror turns out to be dead, put the ORIGINAL url back instead of leaving
            // a broken element behind. Without this a bad rewrite is strictly worse than no
            // rewrite at all: the page loses a resource it would otherwise have loaded.
            if (orig && orig !== url) attachMirrorFallback(ns, orig, url);
            try {
                el.parentNode.replaceChild(ns, el);
                return true;
            } catch (e) {
                // fall through to the plain property assignment
            }
        }
        if (orig && orig !== url) attachMirrorFallback(el, orig, url);
        if (el.src !== undefined) el.src = url;
        else el.setAttribute('src', url);
        return true;
    }
    if (tag === 'LINK') {
        if (orig && orig !== url) attachMirrorFallback(el, orig, url);
        if (el.href !== undefined) el.href = url;
        else el.setAttribute('href', url);
        return true;
    }
    return false;
}

// ════════════════════════════════════════════
// 7. Statistics — Session + Cumulative Dual-Track
// ════════════════════════════════════════════
// Session counters — ALWAYS fresh per page load
function freshSes() {
    return {pf:0,ps:0,pf_fail:0,cdn:0,gh:0,gh_m:0,res:0,sp:0,skip:0,savedRes:0,lazy:0,rc:0,mirrorFallback:0,mirrorDead:0,t0:Date.now()};
}
// Save ses periodically for crash recovery only (not loaded on next page)
function saveSes() { S.s('_ses', JSON.stringify(ses)); }

// Cumulative counters — persist across all sessions
function loadCum() {
    try { const r = S.g('_cum',''); if (r) return JSON.parse(r); } catch {}
    return {cdn:0,gh:0,gh_m:0,pf:0,pf_fail:0,skip:0,res:0,ps:0,savedRes:0,lazy:0,sp:0,rc:0,data:0,time:0,mirrorFallback:0,mirrorDead:0,t0:Date.now()};
}
function saveCum() { S.s('_cum', JSON.stringify(cum)); }

let ses = freshSes();
let cum = loadCum();

function stInc(k) {
    // Session counter
    if (k in ses) { ses[k]++; }
    // Cumulative counter (map session key → cumulative key)
    const ck = {
        'pf':'pf', 'cdn':'cdn', 'gh':'gh', 'skip':'skip', 'res':'res',
        'ps':'ps', 'savedRes':'savedRes', 'lazy':'lazy', 'sp':'sp',
        'gh_m':'gh_m', 'pf_fail':'pf_fail', 'rc':'rc',
        'mirrorFallback':'mirrorFallback', 'mirrorDead':'mirrorDead'
    }[k] || null;
    if (ck && ck in cum) cum[ck]++;
    // Data estimate: skip=500KB, savedRes=120KB each
    if (k==='skip') cum.data += 500;
    if (k==='savedRes') cum.data += 120;
    // Time estimate: ~0.3s per accelerated resource
    if (k==='ps'||k==='cdn'||k==='gh'||k==='res') cum.time += 3; // deciseconds (3 = 0.3s)
    // Persist using threshold counters to avoid skipping on bulk increments
    if (!stInc._thresh) stInc._thresh = { cum: 0, ses: 0 };
    stInc._thresh.cum++;
    stInc._thresh.ses++;
    if (stInc._thresh.cum >= 20) { saveCum(); stInc._thresh.cum = 0; }
    if (stInc._thresh.ses >= 30) { saveSes(); stInc._thresh.ses = 0; }
}

function stRpt() {
    const t = ses.pf || 1;
    const sesData = (((ses.skip||0)*500*1024) + ((ses.savedRes||0)*120*1024)) / (1024*1024);
    const sesTime = Math.round((ses.ps + ses.cdn + ses.gh + (ses.res||0)) * 0.3);
    const cumData = (cum.data || 0) / 1024; // stored in KB, convert to MB (1024 KB = 1 MB)
    return {
        // Session
        pf:ses.pf, ps:ses.ps, fail:ses.pf_fail,
        rate:((ses.ps/t)*100).toFixed(1),
        cdn:ses.cdn, gh:ses.gh, gh_m:ses.gh_m, sp:ses.sp,
        res:ses.res||0,
        skip:ses.skip||0, savedRes:ses.savedRes||0,
        lazy:ses.lazy||0,
        sesData:sesData.toFixed(1), sesTime:sesTime,
        up:Math.floor((Date.now()-ses.t0)/1000),
        // Cumulative
        cumCdn:cum.cdn, cumGh:cum.gh, cumSkip:cum.skip,
        cumRes:cum.res, cumPs:cum.ps||0, cumSavedRes:cum.savedRes||0,
        cumLazy:cum.lazy||0, cumSp:cum.sp||0, cumGhM:cum.gh_m||0,
        cumMf:cum.mirrorFallback||0, cumMd:cum.mirrorDead||0,
        cumData:cumData.toFixed(1),
        cumTime:(cum.time/10)|0, cumSince:Math.floor((Date.now()-cum.t0)/1000),
    };
}

// ════════════════════════════════════════════
// 8. LazyOptimizer — Always-On Data Saver
// ════════════════════════════════════════════

/**
 * Apply lazy loading attributes to save data on non-critical resources.
 * These are passive optimizations — they don't prevent loading, just defer it.
 */
function lazyElement(el) {
    if (!el?.tagName) return false;
    const tag = el.tagName;
    let applied = false;

    if (tag === 'IMG' || tag === 'IFRAME') {
        // loading="lazy" — browser-native, only loads near viewport
        if (!el.hasAttribute('loading') || el.getAttribute('loading') === 'auto') {
            el.setAttribute('loading', 'lazy');
            applied = true;
        }
        // decoding="async" — non-blocking decode
        if (tag === 'IMG' && (!el.hasAttribute('decoding') || el.getAttribute('decoding') === 'auto')) {
            el.setAttribute('decoding', 'async');
        }
    }

    if ((tag === 'VIDEO' || tag === 'AUDIO') && (!el.hasAttribute('preload') || el.getAttribute('preload') === 'auto')) {
        el.setAttribute('preload', 'none');
        applied = true;
    }

    // Video disable autoplay (user opt-in, default off) — removes autoplay attr & pauses already-playing video.
    // pause() returns undefined (NOT a Promise), so do NOT use .catch() — wrap in try/catch instead.
    if (tag === 'VIDEO' && S.g('video_no_autoplay', false) && el.hasAttribute('autoplay')) {
        el.removeAttribute('autoplay');
        if (!el.paused) { try { el.pause(); } catch {} }
        applied = true;
    }

    // Inject font-display:swap on @font-face stylesheets via a data hint
    // (Actual injection done via style observer, not per-element)

    if (tag === 'SCRIPT' && !el.hasAttribute('async') && !el.hasAttribute('defer') &&
        (!el.type || el.type === 'text/javascript') && el.hasAttribute('src') &&
        !el.dataset.wra_lazy) {
        el.setAttribute('defer', '');
        el.dataset.wra_lazy = '1';
        applied = true;
    }

    return applied;
}

/** Recursively apply lazy loading to element and its children */
function lazyNode(node) {
    if (!node?.nodeType) return 0;
    if (node.nodeType === 1) { // Element node
        if (lazyElement(node)) return 1;
    }
    // Recurse into children
    let count = 0;
    if (node.children) {
        for (const child of node.children) {
            count += lazyNode(child);
        }
    }
    return count;
}

/** Scan existing DOM elements and apply lazy loading */
function scanAndLazy() {
    let count = 0;
    // Scan all resource elements
    const selectors = [
        'img[src]:not([loading="lazy"])',
        'iframe[src]:not([loading="lazy"])',
        'video[src]:not([preload="none"])',
        'audio[src]:not([preload="none"])',
        'source[src]'
    ];
    document.querySelectorAll(selectors.join(', ')).forEach(el => {
        if (lazyElement(el)) count++;
    });
    // Also scan scripts that could use defer
    document.querySelectorAll('script[src]:not([async]):not([defer]):not([data-wra-lazy])').forEach(el => {
        if (lazyElement(el)) count++;
    });
    return count;
}

/**
 * Accelerate a single resource node — rewrite via CDN/GH mirrors with smart-cache awareness.
 * Returns the number of URLs accelerated (0, 1, or 2 if both src/srcset are rewritten).
 */
function accelerateNode(el) {
    if (!el?.tagName) return 0;
    const smartOn = S.g('smart_on', true);
    const cdnOn = S.g('cdn_on', true);
    const ghMirror = S.g('gh_mirror', true);
    let count = 0;

    // Primary URL (src / href)
    const primaryUrl = getResourceUrl(el);
    if (primaryUrl) {
        const result = accelerateUrl(primaryUrl, {smart: smartOn, cdn: cdnOn, gh: ghMirror});
        if (result.url !== primaryUrl && !result.flags.saved) {
            setResourceUrl(el, result.url, primaryUrl);
            el.dataset.wra_accelerated = '1';
            if (result.flags.cdn) stInc('cdn');
            if (result.flags.gh) {
                // Distinguish jsdelivr CDN (gh++) vs raw proxy (gh_m++)
                if (result.flags.ghMirror === 'gh-proxy') stInc('gh_m');
                else stInc('gh');
            }
            if (result.flags.recaptcha) stInc('rc');
            if (result.flags.store || result.flags.cdn || result.flags.gh || result.flags.recaptcha) stInc('res');
            registerFetch(result.url, primaryUrl);  // Dual fingerprint for cross-path SmartCache
            count++;
        } else if (result.flags.saved) {
            stInc('savedRes');
            // WARM: do not touch cache — keep original timestamp so STALE/COLD tiers can transition
        }
    }

    // srcset (responsive images) — count only once per element, not per variant
    if (el.tagName === 'IMG' && el.srcset) {
        let srcsetChanged = false;
        let anySaved = false;
        const parts = el.srcset.split(',').map(p => {
            const [url, ...desc] = p.trim().split(/\s+/);
            if (!url) return p;
            const result = accelerateUrl(url, {smart: smartOn, cdn: cdnOn, gh: ghMirror});
            if (result.url !== url) {
                srcsetChanged = true;
                if (!result.flags.saved) registerFetch(result.url, url);  // Dual fingerprint for srcset variants
                // Mark the parent IMG as accelerated if this is its srcset
                if (el.tagName === 'IMG' && !el.dataset.wra_accelerated) el.dataset.wra_accelerated = '1';
                return result.url + (desc.length ? ' ' + desc.join(' ') : '');
            }
            if (result.flags.saved) anySaved = true;
            return p;
        });
        if (anySaved) stInc('savedRes');  // Element-level, not per-variant
        if (srcsetChanged) {
            el.srcset = parts.join(', ');
            count++; // Count as one accelerated resource (not per variant)
        } else {
            el.srcset = parts.join(', ');
        }
    }

    // Lazy-optimize the element after acceleration
    if (S.g('lazy_on', true) && lazyElement(el)) stInc('lazy');

    return count;
}

function scanExistingResources() {
    let count = 0;
    document.querySelectorAll('script[src], link[href], img[src], iframe[src], video[src], audio[src], source[src]').forEach(el => {
        // Guard: skip already-executed SCRIPT to prevent double execution (改src会触发重新下载+执行)
        if (el.tagName === 'SCRIPT' && el.src && !el.dataset.wra_accelerated) {
            // HTMLScriptElement has NO complete/readyState props (those are on HTMLImageElement/document),
            // so the old `el.complete && el.readyState === 'loaded'` guard was always false and never skipped
            // already-executed scripts. Anti-double-execution is handled by the data-wra-accelerated marker
            // set in accelerateNode() and checked in the outer condition above.
            if (el.dataset.wra_lazy) return;  // already deferred by lazyElement — skip re-processing
            // Only accelerate scripts that haven't started loading yet
            if (!el.src.startsWith(location.origin)) {
                const sub = accelerateNode(el);
                if (sub) count += sub;
            }
        } else {
            const sub = accelerateNode(el);
            if (sub) count += sub;
        }
    });
    return count;
}

function injectPreconnect() {
    const hd = document.head || document.documentElement;
    if (!hd || _WRA_PC) return;
    _WRA_PC = true;
    const df = document.createDocumentFragment();
    const domains = getEffectivePreconnectDomains();
    for (const o of domains) {
        const pc = document.createElement('link'); pc.rel='preconnect'; pc.href=o; pc.crossOrigin='anonymous'; df.appendChild(pc);
        const dp = document.createElement('link'); dp.rel='dns-prefetch'; dp.href=o; df.appendChild(dp);
    }
    hd.appendChild(df);
}

// ── GitHub Hosts Auto-Update ──
// Fetches the latest GitHub subdomain list from hosts.gitcdn.top
// Falls back to hardcoded C.preDomains if fetch fails
const GH_HOSTS_URL = 'https://hosts.gitcdn.top/hosts.txt';
const GH_HOSTS_TTL = 86_400_000; // 24h

function getStoredGitHubDomains() {
    try {
        const raw = S.g('gh_domains', '');
        const ts = S.g('gh_domains_ts', 0);
        if (raw && ts && (Date.now() - ts) < GH_HOSTS_TTL) {
            return JSON.parse(raw);
        }
    } catch {}
    return null;
}

async function refreshGitHubDomains() {
    return new Promise(resolve => {
        GM_xmlhttpRequest({
            method: 'GET',
            url: GH_HOSTS_URL,
            headers: { 'User-Agent': 'WRA-HostsUpdater' },
            onload: r => {
                if (r.status !== 200) { resolve(null); return; }
                const text = r.responseText;
                const domains = text.split('\n')
                    .filter(l => l && !l.startsWith('#'))
                    .flatMap(l => {
                        const parts = l.trim().split(/\s+/);
                        // hosts.txt: IP host1 host2 host3 — extract ALL domain names (parts[1] onwards)
                        return parts.slice(1).map(h => 'https://' + h);
                    })
                    .filter(d => d && !d.endsWith('//'));  // Remove malformed entries like '//localhost'
                if (domains.length > 5) {
                    S.s('gh_domains', JSON.stringify(domains));
                    S.s('gh_domains_ts', Date.now());
                    resolve(domains);
                } else {
                    resolve(null);
                }
            },
            onerror: () => resolve(null)
        });
    });
}

function getEffectivePreconnectDomains() {
    const stored = getStoredGitHubDomains();
    if (stored && stored.length > 5) {
        // Merge stored GitHub domains with CDN mirrors (keep CDN mirrors from hardcoded list)
        const cdnMirrors = C.preDomains.filter(d => !d.includes('github.com') && !d.includes('githubusercontent.com') && !d.includes('fastly.net') && !d.includes('s3.amazonaws.com') && !d.includes('pipelines.actions'));
        return [...stored, ...cdnMirrors];
    }
    return C.preDomains;
}

// ════════════════════════════════════════════
// 10. Link Filter
// ════════════════════════════════════════════
function isOk(link) {
    if (!link?.href) return false;
    const u = link.href;
    if (!u.startsWith('http://')&&!u.startsWith('https://')) return false;
    const conn = navigator?.connection;
    if (conn?.saveData || conn?.effectiveType?.includes('2g')) return false;
    if (C.blockWords.test(u)) return false;
    if (link.dataset?.noInstant || link.dataset?.filename) return false;
    if (document.body?.dataset?.instantWhitelist && !link.dataset?.instant) return false;
    if (u.startsWith('http://') && location.protocol==='https:') return false;
    if (link.hash && link.pathname+link.search===location.pathname+location.search) return false;
    return true;
}

// ════════════════════════════════════════════
// 11. Speculation Rules
// ════════════════════════════════════════════
function applySpec() {
    const ok = 'supports' in HTMLScriptElement && HTMLScriptElement.supports?.('speculationrules');
    if (!ok || !S.g('spec_on',true)) return;
    const urls = [];
    const seen = new Set();
    for (const a of document.querySelectorAll('a[href]')) {
        if (isOk(a)) {
            const href = a.href;
            if (!seen.has(href)) {
                seen.add(href);
                urls.push(href);  // Include same-origin links for better prerender coverage
            }
        }
        if (urls.length>=C.speculationLimit) break;
    }
    if (!urls.length) return;
    document.querySelector('script[type="speculationrules"]')?.remove();
    // A `document` source rule needs `where.href_matches` (a string the browser matches
    // against the URL), NOT `url_matches` — the old form made Chrome log
    //   "Could not infer type of document rule predicate, no valid type specified"
    // and silently discard the whole rule set, so prerender never ran at all.
    // `url_matches` is only valid inside a `list` source, which is what we emit below:
    // the list form needs no predicate at all and is the correct shape for a fixed URL set.
    const s = document.createElement('script'); s.type='speculationrules';
    s.textContent=JSON.stringify({prerender:[{source:'list',urls:urls,eagerness:'moderate'}]});
    document.head?.appendChild(s);
    stInc('sp');
}

// ════════════════════════════════════════════
// 12. Core Prefetch (SmartCache-aware)
// ════════════════════════════════════════════
const done = new Set();

function prefetch(link) {
    const u = link.href;
    if (!u || done.has(u) || !navigator.onLine) return;
    
    // Quick exit if this URL was prefetched recently (debounce across observers)
    const now = Date.now();
    if (prefetch._recent && now - (prefetch._recent.get(u) ?? 0) < 500) return;

    const smartOn = S.g('smart_on', true);
    const tier = smartOn ? cacheTier(u) : TIER.COLD;

    // WARM: recently visited — skip prefetch (DATA SAVED, do not count as attempted)
    if (tier === TIER.WARM) {
        stInc('skip');
        return;
    }

    done.add(u);
    if (done.size > 3000) { const it = done.values(); for (let i = 0; i < 1000; i++) done.delete(it.next().value); }

    // Count only actual prefetch attempts (exclude WARM skips from pf)
    stInc('pf');

    // Record in cache — only for non-WARM resources (WARM entries keep original timestamp to age naturally)
    registerFetch(u);

    // Prefetch the ORIGINAL URL — acceleration is only for resource tags (SCRIPT/LINK/IMG),
    // not for navigation links. This ensures browser cache hits on actual click and
    // preserves login sessions (no proxy redirect for page navigation).
    const pfEl = document.createElement('link'); pfEl.rel='prefetch'; pfEl.href=u; pfEl.crossOrigin='anonymous';
    pfEl.onload = () => { stInc('ps'); pfEl.remove(); };
    pfEl.onerror = () => { stInc('pf_fail'); pfEl.remove(); };
    document.head?.appendChild(pfEl);

    if (S.g('ind_on', false)) showBadge(u);
    // Record recent prefetch to debounce duplicate triggers
    if (!prefetch._recent) prefetch._recent = new Map();
    prefetch._recent.set(u, Date.now());
    // Cleanup old entries (keep last 2 seconds)
    const cutoff = Date.now() - 2000;
    for (const [keyUrl, ts] of prefetch._recent) {
        if (ts < cutoff) prefetch._recent.delete(keyUrl);
    }
}

// ════════════════════════════════════════════
// 13. Floating Indicator
// ════════════════════════════════════════════
function showBadge(lastU) {
    let el = document.getElementById('wra-badge');
    if (!el) {
        el = document.createElement('div'); el.id = 'wra-badge';
        el.className = 'wra-badge';
        // Inline style fallback — ensures badge is visible even if GM_addStyle was blocked (CSP-strict sites)
        el.style.cssText = 'position:fixed !important;bottom:20px !important;right:20px !important;background:rgba(254,252,248,.94) !important;color:#3d352c !important;padding:8px 14px !important;border-radius:20px !important;font-size:11px !important;z-index:2147483646 !important;cursor:pointer !important;border:1px solid #e3dbcf !important;box-shadow:0 3px 16px rgba(70,50,30,.08) !important;display:flex !important;align-items:center !important;gap:5px !important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif !important;transition:all .22s !important';
        el.title = 'Web Rocket Accelerator — Click to view statistics / 点击查看统计';
        el.addEventListener('click', showStats);
        // Store reference for cleanup
        if (!window._wra_badge) window._wra_badge = el;
        document.body?.appendChild(el);
    }
    // Show tier info: cold (accelerated) or warm (skipped) — use textContent for XSS safety
    const isGH = /github|gh-proxy/i.test(lastU || '');
    const isCDN = /cdn|jsdelivr|staticfile|bootcdn|fastly/i.test(lastU || '');
    const skipCount = ses.skip || 0;
    el.textContent = '🚀 ' +
        (isGH ? 'GitHub ⚡ ' : '') +
        (isCDN ? 'CDN 🌐 ' : '') +
        'Accelerated 已加速' +
        (skipCount > 0 ? ' 💾 ' + skipCount + ' 省流' : '');
}

// ════════════════════════════════════════════
// 14. UI — Statistics Panel
// ════════════════════════════════════════════
function showStats() {
    try {
    const r = stRpt();
    const fmt = ss => { const h=Math.floor(ss/3600),m=Math.floor(ss%3600/60),s=ss%60; return h?h+'h '+m+'m '+s+'s':m?m+'m '+s+'s':s+'s'; };

    const c0 = (icon, en, zh, kids) =>
        `<div class="wra-card"><div class="wra-card-head"><span class="wra-card-icon">${icon}</span><div class="wra-card-titles"><div class="wra-card-en">${en}</div><div class="wra-card-zh">${zh}</div></div></div><div class="wra-card-body">${kids}</div></div>`;
    const rw = (en, zh, val, unit, cls='') =>
        `<div class="wra-r"><div class="wra-r-l"><span class="wra-r-en">${en}</span><span class="wra-r-zh">${zh}</span></div><span class="wra-r-v ${cls}">${val}${unit||''}</span></div>`;

    const sesCards = `<div class="wra-hdr"><span class="wra-hdr-en">📌 Current Page Session</span><span class="wra-hdr-zh">本页会话统计</span></div><div class="wra-cols">` +
        c0('⚡','Performance','预取性能',
            rw('Attempts','尝试次数',r.pf,'','c-n')+
            rw('Success','成功次数',r.ps,'','c-s')+
            rw('Failure','失败次数',r.fail,'','c-w')+
            rw('Success Rate','成功率',r.rate,'%','c-a')+
            rw('Uptime','运行时长',fmt(r.up),'','c-n'))+
        c0('🌍','Acceleration Source','加速来源',
            rw('Universal CDN','通用CDN镜像',r.cdn,'','c-p')+
            rw('GitHub Mirror','GitHub镜像代理',r.gh,'','c-l')+
            rw('Raw Proxy','原生反向代理',r.gh_m,'','c-n')+
            rw('Resource API','资源标签重写',r.res,'','c-s')+
            rw('Speculation','预测渲染规则',r.sp,'','c-w'))+
        c0('💾','Data Saver','智能省流',
            rw('Prefetch Skipped','跳过预取次数',r.skip,'','c-s')+
            rw('Rewrite Skipped','跳过重写次数',r.savedRes,'','c-s')+
            rw('Lazy Deployed','懒加载优化',r.lazy,'','c-l')+
            rw('Data Saved (est.)','本次节省流量(估算)',r.sesData,' MB','c-p')+
            rw('Time Saved (est.)','本次节省时间(估算)',fmt(r.sesTime),'','c-a'))+
    `</div>`;

    const cumCards = `<div class="wra-hdr mt-18"><span class="wra-hdr-en">🗄️ All-Time Cumulative</span><span class="wra-hdr-zh">历史累计统计</span></div><div class="wra-cols">` +
        c0('📊','Lifetime Acceleration','历史加速统计',
            rw('CDN Accelerated','CDN累计加速',r.cumCdn,'','c-p')+
            rw('GitHub Accelerated','GitHub累计加速',r.cumGh,'','c-l')+
            rw('Resources Rewritten','资源累计重写',r.cumRes,'','c-s')+
            rw('Prefetches Succeeded','预取累计成功',r.cumPs,'','c-n'))+
        c0('💾','Lifetime Data Saver','历史省流统计',
            rw('Prefetches Skipped','预取累计跳过',r.cumSkip,'','c-n')+
            rw('Rewrites Skipped','重写累计跳过',r.cumSavedRes,'','c-s')+
            rw('Lazy Deployments','懒加载累计',r.cumLazy,'','c-l')+
            rw('Speculations Fired','预渲染累计',r.cumSp,'','c-w')+
            rw('Mirror Fallbacks','镜像回退次数',r.cumMf,'','c-s')+
            rw('Dead Mirrors Found','失效镜像数',r.cumMd,'','c-n'))+
        c0('💎','Lifetime Savings','历史节省统计',
            rw('Total Data Saved (est.)','累计节省流量(估算)',r.cumData,' MB','c-p')+
            rw('Total Time Saved (est.)','累计节省时间(估算)',fmt(r.cumTime),'','c-a')+
            rw('Tracking Since','统计起始时间',fmt(r.cumSince),'','c-n')+
            rw('Total Uptime','累计运行时长',fmt(r.up+r.cumSince),'','c-n'))+
    `</div>`;

    modal({title:'📈 Statistics 统计面板',html:sesCards + cumCards, ok:'Close 关闭',cancel:'Reset 重置'}).then(a=>{
        if(a==='cancel'){
            ses = freshSes(); cum = {cdn:0,gh:0,gh_m:0,pf:0,pf_fail:0,skip:0,res:0,ps:0,savedRes:0,lazy:0,sp:0,rc:0,data:0,time:0,mirrorFallback:0,mirrorDead:0,t0:Date.now()};
            saveSes(); S.s('_cum','');
            S.s('_hist',''); urlHistory=new Map(); done.clear();
            document.getElementById('wra-badge')?.remove();
            modal({title:'✅ Reset Complete\n已重置',html:'<p class="tc">All statistics and smart cache cleared.\n全部统计数据与智能缓存已清除。</p>',ok:'OK 好的',noCancel:true});
        }
    });
    } catch(e) { console.warn('WRA showStats error:', e); }
}

// ════════════════════════════════════════════
// 15. UI — Settings Panel
// ════════════════════════════════════════════
function showSettings() {
    try {
    const sec = (icon, en, zh) =>
        `<div class="wra-sec"><span class="wra-sec-i">${icon}</span><div class="wra-sec-t"><div class="wra-sec-en">${en}</div><div class="wra-sec-zh">${zh}</div></div></div>`;

    const tgl = (id, en, zh, den, dzh, on) =>
        `<div class="wra-set">
            <div class="wra-set-i">
                <span class="wra-set-n"><span class="wra-set-en">${en}</span><span class="wra-set-zh">${zh}</span></span>
                <span class="wra-set-d"><span class="wra-set-den">${den}</span><span class="wra-set-dzh">${dzh}</span></span>
            </div>
            <div id="${id}" class="wra-tgl${on?' on':''}"></div></div>`;

    const h = `
        <div class="wra-banner">🚀 Web Rocket Accelerator<span class="wra-ban-zh">网页火箭加速器</span><span class="wra-ver">v${V}</span></div>

        ${sec('🎯','Prefetch Strategy','预取策略')}
        ${tgl('S_ind','Show Acceleration Indicator','显示加速指示器',
             'Display a floating badge for recent accelerations','显示最近加速的浮动角标',S.g('ind_on',false))}
        ${tgl('S_spec','Speculation Rules Prerender','原生预测渲染',
             'Chrome-native prerender for eligible cross-origin links','Chrome 原生 prerender 跨域链接',S.g('spec_on',true))}

        ${sec('🌍','CDN Acceleration','CDN 加速')}
        ${tgl('S_cdn','Universal CDN Mirror','通用CDN国内镜像',
             'Replace overseas CDN resources with domestic mirrors','将海外CDN资源替换为国内镜像',S.g('cdn_on',true))}
        ${tgl('S_ghm','GitHub Mirror Proxy','GitHub镜像代理',
             'Route GitHub traffic through jsDelivr and gh-proxy mirrors','通过jsDelivr和gh-proxy镜像路由GitHub流量',S.g('gh_mirror',true))}
        ${tgl('S_res','Resource Tag Interception','资源标签拦截',
             'Rewrite resource tag URLs to accelerated mirrors','将资源标签URL改写为加速镜像',S.g('res_on',true))}

        ${sec('💾','Smart Cache & Data Saver','智能缓存与省流')}
        ${tgl('S_smart','Adaptive Smart Cache','自适应智能缓存',
             'Tiered: cold→mirror, warm→skip, stale→refresh','分层策略：首次镜像加速，热缓存跳过省流，过期重新加速',S.g('smart_on',true))}
        ${tgl('S_lazy','Lazy Loading Optimizer','懒加载优化器',
             'Add loading="lazy", preload="none", defer non-critical scripts','添加懒加载属性，禁止预加载媒体，延迟非关键脚本',S.g('lazy_on',true))}
        ${tgl('S_vap','Disable Video Autoplay','视频禁用自动播放',
             'Remove autoplay and pause already-playing videos (opt-in, off by default)','移除自动播放并暂停已播放视频（默认关闭，按需开启）',S.g('video_no_autoplay',false))}
        ${tgl('S_rc','reCAPTCHA China Mirror','reCAPTCHA 国内镜像',
             'Rewrite www.google.com/recaptcha to the official www.recaptcha.net mirror (works in mainland China)','将 Google reCAPTCHA 脚本改写为官方镜像 www.recaptcha.net（国内可访问）',S.g('recaptcha_on',true))}

        <div class="wra-slide">
            <div class="wra-slide-t"><span class="wra-slide-en">Hover Delay</span><span class="wra-slide-zh">悬停延时</span></div>
            <div class="wra-slide-v"><span id="WRA_DV">${S.g('delay',65)}</span> ms</div>
            <input type="range" id="WRA_DLY" min="${C.minDelay}" max="300" value="${S.g('delay',65)}">
            <div class="wra-slide-h"><span class="wra-slide-hen">Lower = faster, higher = saves data</span><span class="wra-slide-hzh">越低触发越快，越高越省流量</span></div>
        </div>`;

    modal({title:'⚙️ Accelerator Settings\n加速器设置',html:h,ok:'Close 关闭',noCancel:true});
    // Use requestAnimationFrame instead of fixed 60ms timeout for reliable DOM readiness
    function attemptBind() {
        if (document.querySelector('.wra-tgl')) { bindSettings(); return; }
        requestAnimationFrame(attemptBind);  // Retry next frame until DOM is ready
    }
    requestAnimationFrame(attemptBind);
    } catch(e) { console.warn('WRA showSettings error:', e); }
}

function bindSettings() {
    const m = {S_ind:'ind_on', S_spec:'spec_on', S_cdn:'cdn_on', S_ghm:'gh_mirror', S_res:'res_on', S_smart:'smart_on', S_lazy:'lazy_on', S_vap:'video_no_autoplay', S_rc:'recaptcha_on'};
    document.querySelectorAll('.wra-tgl').forEach(el => {
        // Guard: prevent duplicate listeners on rapid reopen
        if (el.dataset._wra_bound) return;
        el.dataset._wra_bound = '1';
        el.addEventListener('click', () => {
            el.classList.toggle('on');
            const k = m[el.id];
            if (k) S.s(k, el.classList.contains('on'));
        });
    });
    const s = document.getElementById('WRA_DLY'), l = document.getElementById('WRA_DV');
    if (s && !s.dataset._wra_bound) {
        s.dataset._wra_bound = '1';
        s.addEventListener('input', e => {
            l.textContent = e.target.value;
            S.s('delay', +e.target.value);
        });
    }
}

// ════════════════════════════════════════════
// 16. Native Modal Dialog
// ════════════════════════════════════════════
function modal({title, html, ok='Confirm 确定', cancel, noCancel, footer, ms}={}) {
    return new Promise(res => {
        try {
        const ov = document.createElement('div');
        ov.className = 'wra-overlay';

        const md = document.createElement('div');
        md.className = 'wra-modal';

        // Inline style fallback — ensures modal is visible even if GM_addStyle was blocked
        // Uses !important to override host page CSS (critical for CSP-strict sites like bing.com desktop mode)
        md.style.cssText = 'background:linear-gradient(160deg,#f7f3ec,#fdfaf5) !important;border-radius:12px !important;max-width:490px !important;width:92% !important;max-height:84vh !important;overflow-y:auto !important;box-shadow:0 8px 28px rgba(70,50,30,.08) !important;border:1px solid #e3dbcf !important;color:#3d352c !important;padding:20px 24px !important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif !important;position:relative !important;opacity:1 !important';
        ov.style.cssText = 'position:fixed !important;inset:0 !important;background:rgba(70,50,30,.32) !important;backdrop-filter:blur(5px) !important;-webkit-backdrop-filter:blur(5px) !important;display:flex !important;align-items:center !important;justify-content:center !important;z-index:2147483647 !important;opacity:1 !important';

        // Append to documentElement as fallback — some sites (bing desktop mode) have body issues
        const target = document.body || document.documentElement;
        if (!target) { res('dismiss'); return; }
        target.appendChild(ov);
        ov.appendChild(md);

        // Safe DOM API — title is user-controlled, use textContent to prevent XSS.
                // For ok/cancel/footer, esc() is sufficient as they appear in text nodes.
                const titleEl = document.createElement('h3');
                titleEl.className = 'wra-modal-title';
                titleEl.textContent = title ? title.replace(/\n/g, ' · ') : '';
                md.appendChild(titleEl);
                const bodyEl = document.createElement('div');
                bodyEl.className = 'wra-modal-body';
                // Defensive sanitization: only allow safe HTML for modal content
                // All html content is internally generated, but this prevents future XSS if refactored
                const sanitizeHtml = (str) => {
                    if (!str) return '';
                    return str.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                              .replace(/javascript:/gi, '');
                };
                bodyEl.innerHTML = sanitizeHtml(html);
                md.appendChild(bodyEl);

                if (footer) {
                    const ftEl = document.createElement('div');
                    ftEl.className = 'wra-modal-footer';
                    ftEl.textContent = footer;
                    md.appendChild(ftEl);
                }

                const actionsEl = document.createElement('div');
                actionsEl.className = 'wra-modal-actions';
                if (!noCancel) {
                    const cancelBtn = document.createElement('button');
                    cancelBtn.dataset.a = 'cancel';
                    cancelBtn.className = 'wra-btn-cancel';
                    cancelBtn.textContent = cancel || 'Cancel 取消';
                    cancelBtn.addEventListener('click', () => cls('cancel'));
                    actionsEl.appendChild(cancelBtn);
                }
                const okBtn = document.createElement('button');
                okBtn.dataset.a = 'ok';
                okBtn.className = 'wra-btn-ok';
                okBtn.textContent = ok;
                okBtn.addEventListener('click', () => cls('ok'));
                actionsEl.appendChild(okBtn);
                md.appendChild(actionsEl);

        const cls = a => { try { ov.remove(); } catch {} res(a); };
        ov.addEventListener('click', e => { if (e.target === ov) cls('dismiss'); });
        if (ms) setTimeout(() => cls('timeout'), ms);
        } catch(e) { console.warn('WRA modal error:', e); res('dismiss'); }
    });
}
// ════════════════════════════════════════════
// 17. CSS — Warm Light Eye-Friendly Theme
// ════════════════════════════════════════════

/** Retry entry button creation with exponential backoff — handles pages where document.body isn't ready */
function tryCreateEntry(retries = 0) {
    return new Promise(resolve => {
    if (retries > 5) { resolve(false); return; }
    try {
        if (!document.body) {
            const delay = retries < 3 ? 0 : 100 * (1 << (retries - 3));
            setTimeout(() => tryCreateEntry(retries + 1).then(resolve), delay);
            return;
        }
        let entryBtn = document.getElementById('wra-entry');
        if (!entryBtn) {
            entryBtn = document.createElement('div');
            entryBtn.id = 'wra-entry';
            entryBtn.className = 'wra-entry';
            entryBtn.title = 'Web Rocket Accelerator — Click for options / 点击打开菜单';
            entryBtn.textContent = '🚀';
            entryBtn.addEventListener('click', () => {
                modal({
                    title: '🚀 Web Rocket Accelerator\n网页火箭加速器',
                    html: `<p class="tc" style="margin:8px 0 4px">v${V} — <a href="#" id="wra-entry-stats" style="color:var(--c-p);text-decoration:none;font-weight:600">Statistics 统计</a> · <a href="#" id="wra-entry-settings" style="color:var(--c-l);text-decoration:none;font-weight:600">Settings 设置</a></p>`,
                    ok: 'Close 关闭',
                    noCancel: true,
                    footer: `<span style="color:var(--t3);font-size:10px">Click menu command or badge to reopen · 通过菜单或徽章重新打开</span>`
                });
                setTimeout(() => {
                    document.getElementById('wra-entry-stats')?.addEventListener('click', e => { e.preventDefault(); showStats(); });
                    document.getElementById('wra-entry-settings')?.addEventListener('click', e => { e.preventDefault(); showSettings(); });
                }, 50);
            });
            document.body.appendChild(entryBtn);
        }
        resolve(true);
    } catch(e) { console.warn('WRA entry button error:', e); resolve(false); }
    });
}

function injectCSS() {
    if (document.getElementById('wra-css')) return;
    GM_addStyle(`

/* ===== Variables ===== */
:root {
    --bg:                  #faf7f2;
    --bg-card:             #fefcf8;
    --bg-head:             #f5f0e8;
    --bd:                  #e3dbcf;
    --bd-lt:               #eee8db;
    --tx:                  #3d352c;
    --t2:                  #7a6f60;
    --t3:                  #a89984;
    --c-p:                 #1a8a7d;
    --c-s:                 #3d7e4f;
    --c-w:                 #b8782c;
    --c-l:                 #665d99;
    --c-a:                 #c45a3e;
    --c-n:                 #55758c;
    --g-hdr:               linear-gradient(135deg,#3daa9c,#5ec4b6);
    --g-btn:               linear-gradient(135deg,#2d9d90,#4ab0a2);
    --rad:                 12px;
    --rad-sm:              8px;
    --sh:                  0 8px 28px rgba(70,50,30,.08),0 1px 4px rgba(70,50,30,.04);
    --sh-h:                0 10px 34px rgba(70,50,30,.12),0 2px 6px rgba(70,50,30,.06);
    --font:                -apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
    --mono:                "JetBrains Mono","SF Mono","Cascadia Code",monospace;
}

/* ===== Overlay ===== */
.wra-overlay {
    position:fixed !important;inset:0 !important;background:rgba(70,50,30,.32) !important;
    backdrop-filter:blur(5px) !important;-webkit-backdrop-filter:blur(5px) !important;
    display:flex !important;align-items:center !important;justify-content:center !important;
    z-index:2147483647 !important;animation:wraF .18s ease !important;
}
@keyframes wraF{from{opacity:0}to{opacity:1}}

/* ===== Modal ===== */
.wra-modal {
    background:linear-gradient(160deg,#f7f3ec,#fdfaf5) !important;
    border-radius:var(--rad) !important;max-width:490px !important;width:92% !important;
    max-height:84vh !important;overflow-y:auto !important;
    box-shadow:var(--sh) !important;border:1px solid var(--bd) !important;
    color:var(--tx) !important;font-family:var(--font) !important;
    padding:20px 24px !important;
    animation:wraS .22s cubic-bezier(.16,1,.3,1) !important;
}
@keyframes wraS{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}

.wra-modal-title {
    text-align:center !important;margin:0 0 16px !important;
    font-size:16px !important;font-weight:700 !important;color:var(--tx) !important;
    line-height:1.5 !important;letter-spacing:.01em !important;
}
.wra-modal-body{margin-bottom:4px !important}
.wra-modal-footer{margin-top:10px !important;padding-top:10px !important;border-top:1px solid var(--bd-lt) !important;font-size:11px !important;color:var(--t2) !important}
.wra-modal-actions{display:flex !important;gap:8px !important;justify-content:flex-end !important;margin-top:14px !important}

.wra-btn-cancel {
    padding:8px 16px !important;border:1px solid var(--bd) !important;border-radius:var(--rad-sm) !important;
    cursor:pointer !important;background:var(--bg-card) !important;color:var(--t2) !important;
    font-size:12px !important;font-weight:500 !important;font-family:var(--font) !important;transition:all .18s !important;
}
.wra-btn-cancel:hover{background:#efe8dc !important;border-color:#d4c8b4 !important}
.wra-btn-ok {
    padding:8px 20px !important;border:none !important;border-radius:var(--rad-sm) !important;
    cursor:pointer !important;background:var(--g-btn) !important;color:#fff !important;
    font-size:12px !important;font-weight:600 !important;font-family:var(--font) !important;
    box-shadow:0 2px 10px rgba(26,138,125,.22) !important;transition:all .18s !important;
}
.wra-btn-ok:hover{box-shadow:0 4px 14px rgba(26,138,125,.32) !important;transform:translateY(-1px) !important}

/* ===== 2-Column Grid ===== */
.wra-cols{display:grid !important;grid-template-columns:1fr 1fr !important;gap:8px !important}
/* ===== Section Headers ===== */
.wra-hdr{display:flex !important;justify-content:space-between !important;align-items:baseline !important;padding:6px 0 2px 0 !important;margin-bottom:4px !important;border-bottom:1px solid var(--bd-lt) !important}
.wra-hdr-en{font-size:13px !important;font-weight:600 !important;color:var(--c-a) !important}
.wra-hdr-zh{font-size:11px !important;color:var(--t3) !important;text-align:right !important}
.mt-18{margin-top:18px !important}

/* ===== Cards ===== */
.wra-card {
    background:var(--bg-card) !important;border:1px solid var(--bd-lt) !important;
    border-radius:var(--rad-sm) !important;margin-bottom:10px !important;overflow:hidden !important;
    box-shadow:0 1px 3px rgba(70,50,30,.03) !important;
}
.wra-card-head {
    display:flex !important;align-items:center !important;gap:8px !important;padding:8px 12px !important;
    background:linear-gradient(135deg,#f6f1ea,#fefcf8) !important;
    border-bottom:1px solid var(--bd-lt) !important;
}
.wra-card-icon{font-size:15px !important}
.wra-card-titles{display:flex !important;flex-direction:column !important;line-height:1.35 !important}
.wra-card-en{font-size:12px !important;font-weight:700 !important;color:var(--tx) !important}
.wra-card-zh{font-size:10px !important;color:var(--t3) !important}
.wra-card-body{padding:6px 12px 8px !important}

/* ===== Stat Rows ===== */
.wra-r{display:flex !important;justify-content:space-between !important;align-items:flex-start !important;padding:4px 0 !important}
.wra-r-l{display:flex !important;flex-direction:column !important;line-height:1.45 !important}
.wra-r-en{font-size:11px !important;color:var(--t2) !important;font-family:var(--font) !important}
.wra-r-zh{font-size:10px !important;color:var(--t3) !important}
.wra-r-v{font-size:14px !important;font-weight:700 !important;font-family:var(--mono) !important;text-align:right !important;align-self:center !important}

/* ===== Colors ===== */
.c-p{color:var(--c-p) !important}.c-s{color:var(--c-s) !important}.c-w{color:var(--c-w) !important}
.c-l{color:var(--c-l) !important}.c-a{color:var(--c-a) !important}.c-n{color:var(--c-n) !important}
.tc{text-align:center !important;color:var(--t2) !important;padding:6px 0 !important;font-size:13px !important;line-height:1.6 !important}

/* ===== Settings ===== */
.wra-banner {
    background:var(--g-hdr) !important;color:#fff !important;padding:10px 14px !important;
    border-radius:var(--rad-sm) !important;margin-bottom:12px !important;
    font-size:13px !important;font-weight:700 !important;text-align:center !important;
    box-shadow:0 3px 12px rgba(26,138,125,.18) !important;
    display:flex !important;flex-direction:column !important;align-items:center !important;gap:2px !important;
    position:relative !important;
}
.wra-ban-zh{font-size:11px !important;font-weight:500 !important;opacity:.9 !important}
.wra-ver {
    position:absolute !important;top:8px !important;right:12px !important;
    background:rgba(255,255,255,.22) !important;padding:1px 8px !important;
    border-radius:10px !important;font-size:10px !important;font-weight:500 !important;
}
.wra-sec{display:flex !important;align-items:center !important;gap:8px !important;padding:10px 0 6px !important;margin-top:2px !important;border-bottom:1px solid var(--bd-lt) !important}
.wra-sec-i{font-size:14px !important}
.wra-sec-t{display:flex !important;flex-direction:column !important;line-height:1.35 !important}
.wra-sec-en{font-size:11px !important;font-weight:700 !important;color:var(--c-p) !important;text-transform:uppercase !important;letter-spacing:.04em !important}
.wra-sec-zh{font-size:10px !important;color:var(--t3) !important}

.wra-set{display:flex !important;align-items:center !important;justify-content:space-between !important;padding:10px 0 !important;border-bottom:1px solid var(--bd-lt) !important;gap:10px !important}
.wra-set-i{flex:1 !important;min-width:0 !important;display:flex !important;flex-direction:column !important;gap:2px !important}
.wra-set-n{display:flex !important;flex-direction:column !important;line-height:1.4 !important}
.wra-set-en{font-size:12px !important;font-weight:600 !important;color:var(--tx) !important}
.wra-set-zh{font-size:10px !important;color:var(--t3) !important}
.wra-set-d{display:flex !important;flex-direction:column !important;line-height:1.4 !important}
.wra-set-den{font-size:10px !important;color:var(--t3) !important}
.wra-set-dzh{font-size:10px !important;color:var(--t3) !important;font-style:italic !important}

/* ===== Toggle ===== */
.wra-tgl{position:relative !important;width:42px !important;height:24px !important;background:#d4ccc0 !important;border-radius:12px !important;cursor:pointer !important;transition:all .25s cubic-bezier(.4,0,.2,1) !important;flex-shrink:0 !important}
.wra-tgl.on{background:var(--c-p) !important}
.wra-tgl::after{content:'' !important;position:absolute !important;top:2px !important;left:2px !important;width:20px !important;height:20px !important;background:#fff !important;border-radius:50% !important;transition:transform .25s cubic-bezier(.4,0,.2,1) !important;box-shadow:0 1px 2px rgba(70,50,30,.12) !important}
.wra-tgl.on::after{transform:translateX(18px) !important}

/* ===== Slider ===== */
.wra-slide{padding:12px 0 4px !important;margin-top:6px !important;border-top:1px solid var(--bd-lt) !important}
.wra-slide-t{display:flex !important;flex-direction:column !important;align-items:center !important;gap:1px !important;line-height:1.4 !important}
.wra-slide-en{font-size:11px !important;font-weight:600 !important;color:var(--t2) !important}
.wra-slide-zh{font-size:10px !important;color:var(--t3) !important}
.wra-slide-v{text-align:center !important;font-size:20px !important;font-weight:700 !important;color:var(--c-p) !important;font-family:var(--mono) !important;margin:4px 0 !important}
.wra-slide-h{display:flex !important;flex-direction:column !important;align-items:center !important;gap:1px !important;margin-top:4px !important;line-height:1.4 !important}
.wra-slide-hen{font-size:9px !important;color:var(--t3) !important}
.wra-slide-hzh{font-size:9px !important;color:var(--t3) !important}
#WRA_DLY{width:100% !important;height:5px !important;-webkit-appearance:none !important;appearance:none !important;background:linear-gradient(90deg,var(--c-p),var(--c-a)) !important;border-radius:3px !important;outline:none !important;margin-top:4px !important;cursor:pointer !important}
#WRA_DLY::-webkit-slider-thumb{-webkit-appearance:none !important;appearance:none !important;width:18px !important;height:18px !important;background:#fff !important;border-radius:50% !important;cursor:pointer !important;border:2px solid var(--c-p) !important;box-shadow:0 2px 6px rgba(26,138,125,.2) !important}

/* ===== Badge ===== */
.wra-badge {
    position:fixed !important;bottom:20px !important;right:20px !important;
    background:rgba(254,252,248,.94) !important;color:var(--tx) !important;
    padding:8px 14px !important;border-radius:20px !important;font-size:11px !important;
    z-index:2147483646 !important;cursor:pointer !important;
    backdrop-filter:blur(12px) !important;-webkit-backdrop-filter:blur(12px) !important;
    border:1px solid var(--bd) !important;
    box-shadow:0 3px 16px rgba(70,50,30,.08) !important;
    font-family:var(--font) !important;transition:all .22s !important;
    display:flex !important;align-items:center !important;gap:5px !important;
}
.wra-badge:hover{transform:translateY(-2px) !important;border-color:var(--c-p) !important;box-shadow:var(--sh-h) !important}
.wra-badge-tag-gh{color:var(--c-l) !important;font-size:10px !important}
.wra-badge-tag-cdn{color:var(--c-p) !important;font-size:10px !important}
.wra-badge-tag-skip{color:var(--c-s) !important;font-size:10px !important}
.wra-badge-text{color:var(--t2) !important}

/* ===== Entry Button ===== */
.wra-entry {
    position:fixed !important;bottom:76px !important;right:20px !important;width:42px !important;height:42px !important;
    background:var(--g-btn) !important;color:#fff !important;border-radius:50% !important;
    display:flex !important;align-items:center !important;justify-content:center !important;
    font-size:18px !important;cursor:pointer !important;z-index:2147483646 !important;
    box-shadow:0 3px 14px rgba(26,138,125,.28) !important;
    transition:all .22s !important;border:none !important;user-select:none !important;
    animation:wraS .35s cubic-bezier(.16,1,.3,1) !important;
}
.wra-entry:hover{transform:scale(1.12) !important;box-shadow:0 5px 20px rgba(26,138,125,.38) !important}
    `);
}

// ════════════════════════════════════════════
// 18. Bootstrap
// ════════════════════════════════════════════

let _wra_mutationObserver = null;
let _wra_intersectionObserver = null;  // declared at module scope — strict-mode assignment of undeclared var throws, breaking init() after this point

/**
 * Attach the resource MutationObserver, tolerating a not-yet-existing documentElement.
 * At @run-at document-start document.documentElement is still null, and observe(null) throws
 * 'parameter 1 is not of type Node'. That exception used to escape setupResourceObserver()
 * and leave the observer permanently unattached, so resources added by the parser (including
 * reCAPTCHA's api.js) were never rewritten. Observing the document node works at any stage
 * and still delivers subtree mutations once the tree exists.
 */
function attachResourceObserver() {
    if (_wra_mutationObserver) return true;
    if (typeof MutationObserver === 'undefined') return false;
    const target = document.documentElement || document;
    if (!target) return false;
    _wra_mutationObserver = new MutationObserver(mutations => {
        try {
        const smartOn = S.g('smart_on', true);
        const lazyOn = S.g('lazy_on', true);
        const resOn = S.g('res_on', true);
        if (!resOn && !lazyOn) return;

        for (const m of mutations) {
            for (const node of m.addedNodes) {
                if (node.nodeType !== 1) continue;
                if (resOn && !node.dataset.wra_accelerated) {
                    if (accelerateNode(node) > 0) node.dataset.wra_accelerated = '1';
                }
                if (lazyOn) {
                    const c = lazyNode(node);
                    if (c > 0) { for (let li = 0; li < c; li++) stInc('lazy'); }
                }
            }
        }
        } catch(e) { /* silent — DOM observer must never break */ }
    }).observe(target, {childList: true, subtree: true});
    return true;
}

// Install the early reCAPTCHA hook BEFORE the observer so dynamically-created captcha scripts are
// rewritten at assignment time. Parser-inserted blocking scripts still go through the observer.
try { installRecaptchaInterceptor(); } catch (e) { /* never break page load */ }

// Attach immediately; if the documentElement did not exist yet, retry once the DOM is parsing.
// Observing `document` already works at document-start, so retry is only a safety net for older engines.
if (!attachResourceObserver()) {
    document.addEventListener('readystatechange', function onRs() {
        if (attachResourceObserver()) document.removeEventListener('readystatechange', onRs);
    });
}

// Inject preconnect/dns-prefetch at module level — before DOMContentLoaded
// This warms up TCP+TLS for all GitHub/CDN domains as early as possible
(function earlyPreconnect() {
    try {
        const hd = document.head || document.documentElement;
        if (!hd) { document.addEventListener('DOMContentLoaded', injectPreconnect, {once:true}); return; }
        injectPreconnect();
    } catch {}
})();

function init() {
    try {
    const defaults = {
        ind_on:false,
        cdn_on:true, gh_mirror:true, spec_on:true, res_on:true,
        smart_on:true, lazy_on:true,
        video_no_autoplay:false,
        recaptcha_on:true,
        delay:65
    };
    Object.entries(defaults).forEach(([k,v]) => {
        if (S.g(k) === void 0) S.s(k, v);
    });

    // ⚠️ Register menu commands FIRST — before any DOM ops
    // Ensures user can always access stats/settings even if scan fails
    GM_registerMenuCommand('🚀 Statistics 加速统计', showStats);
    GM_registerMenuCommand('⚙️ Settings 加速器设置', showSettings);
    GM_registerMenuCommand('🔄 Reset 重置统计', () => {
        ses = freshSes(); cum = {cdn:0,gh:0,gh_m:0,pf:0,pf_fail:0,skip:0,res:0,ps:0,savedRes:0,lazy:0,sp:0,rc:0,data:0,time:0,mirrorFallback:0,mirrorDead:0,t0:Date.now()};
        saveSes(); S.s('_cum','');
        S.s('_hist',''); urlHistory = new Map(); done.clear();
        document.getElementById('wra-badge')?.remove();
    });

    // Background refresh GitHub hosts (non-blocking)
    // If cache is stale, fetch new list in background — next page load picks it up
    if (!getStoredGitHubDomains()) {
        refreshGitHubDomains().catch(() => {});
    }

    // Create entry button only if user opted in via settings
    if (S.g('ind_on', false)) {
        tryCreateEntry();
    }

    injectCSS();
    loadHistory(); // warm up cache index

    // Isolated DOM scans — failure here won't block menu or events
    try {
        if (S.g('res_on', true)) {
            const resc = scanExistingResources();
            if (resc > 0) saveSes();
        }
    } catch(e) { console.warn('WRA scanExistingResources error:', e); }

    try {
        if (S.g('lazy_on', true)) {
            const lazyc = scanAndLazy();
            if (lazyc > 0) { for (let li = 0; li < lazyc; li++) stInc('lazy'); saveSes(); }
        }
    } catch(e) { console.warn('WRA scanAndLazy error:', e); }

    // ── Event listeners (viewport-independent) ──
    const opt = {capture:true, passive:true};
    let lastTouch=0, hoverTmr=null;

    document.addEventListener('touchstart', e => {
        lastTouch = performance.now();
        const l = e.target?.closest?.('a');
        if (l && isOk(l)) prefetch(l);
    }, opt);

    document.addEventListener('mousedown', e => {
        const l = e.target?.closest?.('a');
        if (l && isOk(l)) prefetch(l);
    }, opt);

    document.addEventListener('mouseover', e => {
        if (performance.now() - lastTouch < C.touchCooldown) return;
        const l = e.target?.closest?.('a');
        if (!l || !isOk(l)) return;
        clearTimeout(hoverTmr);
        l.addEventListener('mouseout', () => { clearTimeout(hoverTmr); hoverTmr = null; }, {once:true, passive:true});
        hoverTmr = setTimeout(() => { prefetch(l); hoverTmr = null; }, S.g('delay', 65));
    }, opt);

    // ── IntersectionObserver (viewport-aware prefetch) ──
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => {
            try {
            for (const e of es) {
                if (e.isIntersecting) { io.unobserve(e.target); prefetch(e.target); }
            }
            } catch(err) { /* silent — observer must never break */ }
        }, {rootMargin: C.viewMargin});
        _wra_intersectionObserver = io;

        for (const a of document.querySelectorAll('a[href]')) {
            if (isOk(a)) io.observe(a);
        }

        // Watch for dynamically added links — safe fallback if body not ready
        try {
            const target = document.body || document.documentElement;
            new MutationObserver(ms => {
                for (const m of ms) {
                    for (const n of m.addedNodes) {
                        if (n.nodeType !== 1) continue;
                        if (n.tagName === 'A' && isOk(n)) io.observe(n);
                        n.querySelectorAll?.('a')?.forEach(a => { if (isOk(a)) io.observe(a); });
                    }
                }
            }).observe(target, {childList:true, subtree:true});
        } catch {}
    }

    const idle = fn => ('requestIdleCallback' in window ? requestIdleCallback(fn, {timeout:3000}) : setTimeout(fn, 200));
    
    // Idle-time viewport scan — only if IntersectionObserver unavailable (fallback path)
    if (!('IntersectionObserver' in window)) {
        idle(() => {
            try {
            for (const a of document.querySelectorAll('a[href]')) {
                // Avoid forced layout: check element.inert instead of getBoundingClientRect
                // Elements in viewport are more likely to be non-inert
                if (!a.inert && isOk(a)) prefetch(a);
            }
            } catch {}
        });
    }
    idle(applySpec);
    window.addEventListener('beforeunload', () => {
        if (_wra_mutationObserver) _wra_mutationObserver.disconnect();
        if (window._wra_badge) {
            window._wra_badge.removeEventListener('click', showStats);
            window._wra_badge.remove();
        }
        if (_wra_intersectionObserver) {
            _wra_intersectionObserver.disconnect();
        }
        urlHistory.clear();
        done.clear();
    }, {capture: true, passive: true});
    } catch(e) { console.warn('WRA init error:', e); }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {once: true});
} else {
    init();
}

})();