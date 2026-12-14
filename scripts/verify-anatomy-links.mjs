#!/usr/bin/env node
/**
 * Verifies all Wikipedia URLs in structureDetailsCatalog.ts and atlasStructureDetails.ts
 * resolve to existing, non-disambiguation Wikipedia articles via the MediaWiki API.
 * Run: node scripts/verify-anatomy-links.mjs
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogFiles = [
  path.join(root, 'src/muscle/curriculum/structureDetailsCatalog.ts'),
  path.join(root, 'src/muscle/curriculum/atlasStructureDetails.ts'),
];

const urlPattern = /wikipediaUrl:\s*['"](https:\/\/en\.wikipedia\.org\/wiki\/[^'"]+)['"]/g;
const uniqueUrls = new Set();

for (const filePath of catalogFiles) {
  const source = readFileSync(filePath, 'utf8');
  for (const match of source.matchAll(urlPattern)) {
    uniqueUrls.add(match[1]);
  }
}

const urls = [...uniqueUrls];
if (urls.length === 0) {
  console.error('No wikipediaUrl entries found.');
  process.exit(1);
}

let failed = 0;

for (let i = 0; i < urls.length; i += 40) {
  const batch = urls.slice(i, i + 40);
  const titleMap = batch.map((url) => ({
    url,
    title: decodeURIComponent(url.replace('https://en.wikipedia.org/wiki/', '')).replace(/_/g, ' '),
  }));

  const params = new URLSearchParams({
    action: 'query',
    prop: 'pageprops',
    ppprop: 'disambiguation',
    redirects: '1',
    format: 'json',
    formatversion: '2',
    titles: titleMap.map((t) => t.title).join('|'),
  });

  try {
    const res = await fetch(`https://en.wikipedia.org/w/api.php?${params.toString()}`, {
      headers: { 'User-Agent': 'MuscleMemoryAtlas/1.0 (https://github.com/LikeMyBread/muscle)' },
    });
    if (!res.ok) {
      console.error(`FAIL batch ${i} → HTTP ${res.status}`);
      failed += batch.length;
      continue;
    }
    const data = await res.json();
    const normalized = new Map((data.query?.normalized ?? []).map((n) => [n.from, n.to]));
    const redirects = new Map((data.query?.redirects ?? []).map((r) => [r.from, r.to]));
    const pages = new Map((data.query?.pages ?? []).map((p) => [p.title, p]));

    for (const item of titleMap) {
      let resolved = normalized.get(item.title) ?? item.title;
      while (redirects.has(resolved)) resolved = redirects.get(resolved);
      const page = pages.get(resolved);
      if (!page || page.missing) {
        console.error(`FAIL ${item.url} → missing article`);
        failed += 1;
      } else if (page.pageprops?.disambiguation !== undefined) {
        console.error(`FAIL ${item.url} → disambiguation page (${resolved})`);
        failed += 1;
      } else {
        console.log(`OK ${item.url}`);
      }
    }
  } catch (err) {
    console.error(`FAIL batch ${i} → ${err instanceof Error ? err.message : err}`);
    failed += batch.length;
  }
}

if (failed > 0) {
  console.error(`\n${failed} link(s) failed verification.`);
  process.exit(1);
}

console.log(`\nVerified ${urls.length} unique Wikipedia link(s).`);
