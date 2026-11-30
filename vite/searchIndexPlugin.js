import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Builds `virtual:search-index`: a map of post slug → the plain text of that
// post's article, so the home-page search can match words inside posts, not
// just their titles, excerpts and tags. The text is extracted from the JSX
// source at build time and loaded only when someone starts searching.

const VIRTUAL_ID = 'virtual:search-index';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

const ENTITIES = {
  '&rsquo;': '’', '&lsquo;': '‘', '&rdquo;': '”', '&ldquo;': '“',
  '&mdash;': '—', '&ndash;': '–', '&hellip;': '…', '&nbsp;': ' ',
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
};

export function extractText(source) {
  return source
    .replace(/^\s*import\s[^;]*;?\s*$/gm, ' ') // import lines
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ') // JSX comments
    .replace(/\/\*[\s\S]*?\*\//g, ' ') // block comments
    .replace(/^\s*\/\/.*$/gm, ' ') // line comments
    .replace(/<\/?[A-Za-z][^<>]*?>/g, ' ') // tags, with their attributes
    .replace(/&[a-z#0-9]+;/gi, (e) => ENTITIES[e] ?? ' ')
    .replace(/\{'\s*'\}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function buildIndex(articlesDir, watch) {
  const registryPath = resolve(articlesDir, 'index.js');
  watch(registryPath);
  const registry = readFileSync(registryPath, 'utf8');

  const fileFor = {};
  for (const m of registry.matchAll(/import\s*\{\s*(\w+)\s*\}\s*from\s*'\.\/([^']+)'/g)) {
    fileFor[m[1]] = m[2];
  }

  const index = {};
  for (const m of registry.matchAll(/^\s*'([^']+)'\s*:\s*(\w+)\s*,?\s*$/gm)) {
    const [, slug, component] = m;
    const file = fileFor[component];
    if (!file) continue;
    const path = resolve(articlesDir, file.endsWith('.jsx') ? file : `${file}.jsx`);
    try {
      watch(path);
      index[slug] = extractText(readFileSync(path, 'utf8'));
    } catch {
      // A missing file just means that post isn't searchable by content.
    }
  }
  return index;
}

export function searchIndexPlugin() {
  let articlesDir;
  return {
    name: 'search-index',
    configResolved(config) {
      articlesDir = resolve(config.root, 'src/content/articles');
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;
      const index = buildIndex(articlesDir, (p) => this.addWatchFile(p));
      return `export default ${JSON.stringify(index)};`;
    },
  };
}
