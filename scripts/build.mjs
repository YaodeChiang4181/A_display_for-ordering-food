import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const out = new URL('../dist/', import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const file of ['index.html', 'index.css', 'index.js', 'favicon.svg']) {
  await cp(new URL(`../${file}`, import.meta.url), new URL(file, out));
}
const url = process.env.SUPABASE_URL || '';
const key = process.env.SUPABASE_PUBLISHABLE_KEY || '';
const config = `window.YIDING_CONFIG = Object.freeze({ supabaseUrl: ${JSON.stringify(url)}, supabasePublishableKey: ${JSON.stringify(key)} });\n`;
await writeFile(new URL('runtime-config.js', out), config, 'utf8');
