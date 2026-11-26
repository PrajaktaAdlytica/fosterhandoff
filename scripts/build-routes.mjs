import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const routes = JSON.parse(await readFile(new URL('../src/routes.json', import.meta.url), 'utf8'));
const dist = new URL('../dist/', import.meta.url);
const entry = await readFile(new URL('index.html', dist), 'utf8');

function page(title) {
  return entry.replace(/<title>[^<]+<\/title>/, `<title>${title.replaceAll('&', '&amp;')} | FosterHandoff</title>`)
    .replace(/<link rel="preload" href="\/media\/film-poster[^>]+>/g, '');
}

await Promise.all(Object.entries(routes).map(async ([route, title]) => {
  const directory = new URL(`${route}/`, dist);
  await mkdir(directory, { recursive:true });
  await writeFile(new URL('index.html', directory), page(title));
}));

await writeFile(new URL('404.html', dist), page('Page unavailable'));

const examples = new URL('examples/', dist);
await mkdir(examples, { recursive:true });
await copyFile(new URL('../src/demo-record.json', import.meta.url), new URL('fosterhandoff-demo-fh-104.json', examples));
