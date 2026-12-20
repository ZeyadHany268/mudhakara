import { readdir, stat, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');

async function walk(dir, out = []) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) await walk(full, out);
        else out.push(full);
    }
    return out;
}

const files = (await walk(dist)).filter((file) => !file.endsWith(`${path.sep}sw.js`));
const entries = [];
for (const file of files) {
    const rel = path.relative(dist, file).split(path.sep).join('/');
    const info = await stat(file);
    entries.push({ rel, size: info.size });
}
entries.sort((a, b) => a.rel.localeCompare(b.rel));

const hash = createHash('sha256');
for (const entry of entries) hash.update(`${entry.rel}:${entry.size}\n`);
const version = hash.digest('hex').slice(0, 12);

const template = await readFile(path.join(root, 'scripts', 'sw-template.js'), 'utf8');
const precache = JSON.stringify(entries.map((entry) => entry.rel), null, 4).replace(/\n/g, '\n');
const sw = template.replace('__VERSION__', version).replace('__PRECACHE__', precache);
await writeFile(path.join(dist, 'sw.js'), sw);

console.log(`sw.js: ${entries.length} files precached, version ${version}`);
