import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { buildStructuredData, ROUTE_LIST } from '../src/data/routes';
import { SITE } from '../src/data/site';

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

function injectHeadAndBody(template: string, meta: (typeof ROUTE_LIST)[number]): string {
  const canonical = `${SITE.url}${meta.path}`;
  const jsonLd = JSON.stringify(buildStructuredData(meta.key));
  const renderedHtml = renderToString(React.createElement(App, { initialPath: meta.path }));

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
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${renderedHtml}</div>`);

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
  console.log(`[ssg] ${meta.path} -> ${path.relative(distDir, outFile)}`);
}

const notFoundRendered = renderToString(React.createElement(App, { initialPath: '/404/' }));
const notFoundHtml = template
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Sayfa Bulunamadı – Origo Danışmanlık</title>')
  .replace(
    /<meta name="robots" content="[^"]*"\s*\/>/,
    '<meta name="robots" content="noindex, nofollow" />'
  )
  .replace(/<div id="root"><\/div>/, `<div id="root">${notFoundRendered}</div>`);

fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
console.log('[ssg] 404 -> 404.html');
