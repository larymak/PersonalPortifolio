import { XMLParser } from 'fast-xml-parser';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const output = new URL('../src/data/latest-articles.json', import.meta.url);
const sources = [
  { name: 'freeCodeCamp', feed: 'https://www.freecodecamp.org/news/author/larymak/rss/', host: 'www.freecodecamp.org' },
  { name: 'Hashnode', feed: 'https://larymak.hashnode.dev/rss.xml', host: 'larymak.hashnode.dev' },
];
const parser = new XMLParser({ ignoreAttributes: false, textNodeName: '#text' });
const plain = (value) => String(typeof value === 'object' ? value?.['#text'] ?? '' : value ?? '').replace(/<[^>]*>/g, '').trim();
let previous = { updated: null, sources: {} };
try { previous = JSON.parse(await readFile(output, 'utf8')); } catch {}
const next = { updated: previous.updated, sources: { ...previous.sources } };
let changed = false;

for (const source of sources) {
  try {
    const signal = AbortSignal.timeout(10000);
    const response = await fetch(source.feed, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const xml = parser.parse(await response.text());
    const channel = xml?.rss?.channel;
    if (!channel || !/Hillary Nyakundi/i.test(plain(channel.title))) throw new Error('Unexpected feed author');
    const items = [channel.item].flat().filter(Boolean).slice(0, 30).map((item) => {
      const url = new URL(plain(item.link));
      url.search = '';
      url.hash = '';
      if (url.protocol !== 'https:' || url.hostname !== source.host) return null;
      const author = plain(item['dc:creator'] ?? item.author);
      if (author && !/Hillary Nyakundi/i.test(author)) return null;
      const title = plain(item.title).slice(0, 180);
      const date = new Date(plain(item.pubDate));
      if (!title || Number.isNaN(date.valueOf())) return null;
      return { title, url: url.href, date: date.toISOString().slice(0, 10), platform: source.name };
    }).filter(Boolean);
    if (!items.length) throw new Error('No valid author articles');
    const unique = [...new Map(items.map((item) => [item.url, item])).values()];
    if (JSON.stringify(unique) !== JSON.stringify(next.sources[source.name] ?? [])) {
      next.sources[source.name] = unique;
      changed = true;
    }
    console.log(`${source.name}: ${unique.length} articles`);
  } catch (error) {
    console.warn(`${source.name}: retaining cached results (${error.message})`);
  }
}

if (changed) {
  next.updated = new Date().toISOString();
  await mkdir(new URL('../src/data/', import.meta.url), { recursive: true });
  await writeFile(output, `${JSON.stringify(next, null, 2)}\n`);
}
