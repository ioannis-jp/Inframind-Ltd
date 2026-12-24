// Builds el.html, the Greek page that inframind.gr serves, from index.html.
// Same page and same scripts: only the texts and the head tags are already in Greek,
// so that search engines and link previews see Greek without running JavaScript.
// Runs on every Netlify build; no dependencies.
import { readFileSync, writeFileSync } from 'node:fs';
let h = readFileSync('index.html', 'utf8');

const a = h.indexOf('const I18N = {'), b = h.indexOf('\n  };', a);
if (a < 0 || b < 0) throw new Error('I18N dictionary not found');
const gr = new Function(h.slice(a, b + 5) + '\nreturn I18N;')().gr;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = s => esc(s).replace(/"/g, '&quot;');

// texts: find each marked element in the markup before the scripts, replace what it holds
const cut = h.lastIndexOf('<script', a);
let body = h.slice(0, cut), n = 0;
const open = /<([a-z][a-z0-9]*)\b[^>]*?\sdata-i18n(-html)?="([^"]+)"[^>]*>/g;
let m, out = '', pos = 0;
while ((m = open.exec(body))) {
  const [tag, name, html, key] = m;
  if (gr[key] == null) continue;
  const re = new RegExp(`<(/?)${name}\\b[^>]*>`, 'g');
  re.lastIndex = open.lastIndex;
  let d = 1, e;
  while (d && (e = re.exec(body))) d += e[1] ? -1 : 1;
  if (d) throw new Error('unclosed ' + key);
  out += body.slice(pos, open.lastIndex) + (html ? gr[key] : esc(gr[key]));
  pos = e.index; open.lastIndex = e.index; n++;
}
body = out + body.slice(pos);
for (const [data, at] of [['placeholder', 'placeholder'], ['alt', 'alt']])
  body = body.replace(new RegExp(`<[^>]*data-i18n-${data}="([^"]+)"[^>]*>`, 'g'), (t, k) =>
    gr[k] == null ? t : t.replace(new RegExp(`(\\s${at}=)"[^"]*"`), (_, p) => `${p}"${attr(gr[k])}"`));

// head
const set = (re, v) => { if (!re.test(body)) throw new Error('missing ' + re); body = body.replace(re, (_, p, q) => p + v + q); };
const D = attr(gr['meta.description']), T = attr(gr['meta.title']), U = 'https://inframind.gr/';
set(/(<html lang=")[^"]*(")/, 'el');
set(/(<link rel="canonical" href=")[^"]*(")/, U);
set(/(<meta name="description"[^>]*content=")[^"]*(")/, D);
set(/(<meta property="og:title" content=")[^"]*(")/, T);
set(/(<meta property="og:description" content=")[^"]*(")/, D);
set(/(<meta property="og:url" content=")[^"]*(")/, U);
set(/(<meta property="og:locale" content=")[^"]*(")/, 'el_GR');
set(/(<meta property="og:locale:alternate" content=")[^"]*(")/, 'en_US');
set(/(<meta name="twitter:title" content=")[^"]*(")/, T);
set(/(<meta name="twitter:description" content=")[^"]*(")/, D);
if (n < 150) throw new Error('only ' + n + ' texts replaced');
writeFileSync('el.html', body + h.slice(cut));
console.log('el.html:', n, 'texts in Greek');
