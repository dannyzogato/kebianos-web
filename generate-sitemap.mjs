// generate-sitemap.mjs
import { readdirSync, writeFileSync, statSync } from 'fs';
import { join, relative } from 'path';

const base = 'https://kebianos.com';
const root = '.'; // carpeta donde están tus html

function walk(dir) {
    return readdirSync(dir).flatMap(f => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? walk(p) : [p];
    });
}

const urls = walk(root)
.filter(f => f.endsWith('.html') && !f.includes('404'))
.map(f => {
    let ruta = '/' + relative(root, f).replace(/\\/g, '/');
    ruta = ruta.replace(/index\.html$/, '').replace(/\.html$/, '/');
    return `  <url><loc>${base}${ruta}</loc></url>`;
});

writeFileSync('sitemap.xml',
              `<?xml version="1.0" encoding="UTF-8"?>
              <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
              ${urls.join('\n')}
              </urlset>`);
