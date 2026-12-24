import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLIENTS } from '../src/data/clients';
import { buildStructuredData, ROUTE_LIST, RouteKey } from '../src/data/routes';
import {
  FAQ_ITEMS,
  KVKK_DOCUMENTS,
  PRIVACY_TEXT_PARAGRAPHS,
  PROCESS_STEPS,
  SITE,
  VALUES,
} from '../src/data/site';
import { TESTIMONIALS } from '../src/data/testimonials';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSemanticBody(key: RouteKey): string {
  const nav = `<header><a href="/">${escapeHtml(SITE.brand)}</a><nav><a href="/hakkimizda/">Hakkımızda</a><a href="/hizmetlerimiz/">Hizmetlerimiz</a><a href="/referanslarimiz/">Referanslarımız</a><a href="/kvkk/">KVKK</a><a href="/iletisim/">İletişim</a></nav></header>`;
  const footer = `<footer><p>${escapeHtml(SITE.legalName)} · ${escapeHtml(SITE.addressFull)} · ${escapeHtml(SITE.phoneDisplay)} · <a href="mailto:${SITE.email}">${SITE.email}</a></p><p>${escapeHtml(SITE.iskurNotice)}</p><p><a href="/kvkk/">KVKK</a> · <a href="/gizlilik-politikamiz/">Gizlilik Politikamız</a></p></footer>`;

  if (key === 'home') {
    const steps = PROCESS_STEPS.map((s) => `<li><strong>${s.number}. ${escapeHtml(s.title)}:</strong> ${escapeHtml(s.detail)}</li>`).join('');
    const vals = VALUES.map((v) => `<li><strong>${escapeHtml(v.title)}:</strong> ${escapeHtml(v.description)}</li>`).join('');
    const faqs = FAQ_ITEMS.map((f) => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`).join('');
    return `${nav}<main><h1>Doğru yetenek ve doğru kurum arasında kalıcı köprü.</h1><p>Origo Danışmanlık, Mayıs 2008’den bu yana İstanbul merkezli olarak seçme ve yerleştirme süreçlerini etik, şeffaf ve insan odaklı yönetir.</p><section><h2>Seçme ve Yerleştirme Danışmanlığı</h2><ol>${steps}</ol></section><section><h2>Değerlerimiz</h2><ul>${vals}</ul></section><section><h2>Sıkça Sorulan Sorular</h2><dl>${faqs}</dl></section></main>${footer}`;
  }

  if (key === 'hakkimizda') {
    const stories = TESTIMONIALS.map(
      (t) =>
        `<article><h3>${escapeHtml(t.name)} — ${escapeHtml(t.company)} (${escapeHtml(t.role)})</h3>${t.paragraphs
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('')}</article>`
    ).join('');
    return `${nav}<main><h1>Hakkımızda</h1><p>2008 yılının Mayıs ayında kurulan Origo Danışmanlık, iş ortaklarıyla kurduğu uzun vadeli işbirliğiyle İnsan Kaynakları alanında değer yaratmayı hedefleyen bir danışmanlık firmasıdır.</p><p>Kelime anlamı “Başlangıç, kaynak, merkez” olan Origo, her şeyin temelinde “İnsan” olduğu yaklaşımını benimser.</p><section id="basari-hikayelerimiz"><h2>Başarı Hikayelerimiz</h2>${stories}</section></main>${footer}`;
  }

  if (key === 'hizmetlerimiz') {
    const steps = PROCESS_STEPS.map(
      (s) => `<li><h3>${s.number}. ${escapeHtml(s.title)}</h3><p>${escapeHtml(s.detail)}</p></li>`
    ).join('');
    return `${nav}<main><h1>Seçme ve Yerleştirme Danışmanlığı</h1><p>Her pozisyon için oluşturulan Pozisyon Profil Formu ve Oracle altyapılı raporlama sistemi ile hızlı, kaliteli ve gizlilik ilkelerine bağlı işe alım süreçleri yönetiyoruz.</p><ol>${steps}</ol></main>${footer}`;
  }

  if (key === 'referanslarimiz') {
    const list = CLIENTS.map((c) => `<li>${escapeHtml(c.name)} (${escapeHtml(c.sector)})</li>`).join('');
    return `${nav}<main><h1>Referanslarımız</h1><p>2008 yılından bu yana farklı sektörlerden ${CLIENTS.length} ulusal ve uluslararası kurumla çalışıyoruz.</p><ul>${list}</ul></main>${footer}`;
  }

  if (key === 'gizlilik-politikamiz') {
    return `${nav}<main><h1>Gizlilik Politikamız</h1>${PRIVACY_TEXT_PARAGRAPHS.map(
      (p) => `<p>${escapeHtml(p)}</p>`
    ).join('')}<p><a href="/kvkk/">KVKK Dokümanlarımız</a></p></main>${footer}`;
  }

  if (key === 'kvkk') {
    const docs = KVKK_DOCUMENTS.map(
      (d) => `<li><a href="${d.filename}">${escapeHtml(d.title)}</a> — ${escapeHtml(d.description)}</li>`
    ).join('');
    return `${nav}<main><h1>Kişisel Verilerin Korunması (KVKK)</h1><ul>${docs}</ul></main>${footer}`;
  }

  return `${nav}<main><h1>İletişim</h1><p>E-posta: <a href="mailto:${SITE.email}">${SITE.email}</a></p><p>Telefon: <a href="tel:${SITE.phoneRaw}">${SITE.phoneDisplay}</a></p><p>Faks: ${SITE.faxDisplay}</p><p>Adres: ${escapeHtml(SITE.addressFull)}</p><p>${escapeHtml(SITE.iskurNotice)}</p></main>${footer}`;
}

function injectHeadAndBody(template: string, meta: (typeof ROUTE_LIST)[number]): string {
  const canonical = `${SITE.url}${meta.path}`;
  const jsonLd = JSON.stringify(buildStructuredData(meta.key));

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<script id="origo-ld-json" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="origo-ld-json" type="application/ld+json">${jsonLd}</script>`
  );

  // Put lightweight SEO/AISEO semantic HTML inside <div id="root"> so non-JS bots read exact copy.
  // React's createRoot().render() cleanly replaces this subtree on client hydration/mount.
  html = html.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${renderSemanticBody(meta.key)}</div>`
  );

  return html;
}

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run vite build first.');
}

const template = fs.readFileSync(templatePath, 'utf-8');

for (const meta of ROUTE_LIST) {
  const outHtml = injectHeadAndBody(template, meta);
  const outFile =
    meta.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, meta.path.replace(/^\/|\/$/g, ''), 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, outHtml, 'utf-8');
  console.log(`[prerender] ${meta.path} -> ${path.relative(distDir, outFile)}`);
}

// Generate dedicated 404.html for Cloudflare Pages
let notFoundHtml = template
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Sayfa Bulunamadı – Origo Danışmanlık</title>')
  .replace(
    /<meta name="robots" content="[^"]*"\s*\/>/,
    '<meta name="robots" content="noindex, nofollow" />'
  )
  .replace(
    /<div id="root"><\/div>/,
    '<div id="root"><main><h1>Sayfa Bulunamadı</h1><p>Aradığınız sayfa kaldırılmış veya taşınmış olabilir. <a href="/">Ana sayfaya dönün</a>.</p></main></div>'
  );
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
console.log('[prerender] 404 -> 404.html');
