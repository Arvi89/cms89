import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const data = require('@emoji-mart/data');
const packageFile = require.resolve('@emoji-mart/data/package.json');
const metadata = JSON.parse(readFileSync(packageFile, 'utf8'));
const license = readFileSync(join(dirname(packageFile), 'LICENSE'), 'utf8');
const aliases = new Map();
for (const [alias, id] of Object.entries(data.aliases)) aliases.set(id, [...(aliases.get(id) || []), alias]);
const extra = {
    thumbs_up: '+1',
    thumbs_down: '-1',
    party_popper: 'tada',
    woman_technologist: 'female-technologist',
    man_technologist: 'male-technologist',
    'woman-technologist': 'female-technologist',
    'man-technologist': 'male-technologist',
};
for (const [alias, id] of Object.entries(extra))
    if (data.emojis[id]) aliases.set(id, [...(aliases.get(id) || []), alias]);
const rows = Object.values(data.emojis)
    .filter((entry) => entry.skins?.[0]?.native)
    .map((entry) => [
        entry.id,
        entry.name,
        entry.skins[0].native,
        [...new Set(aliases.get(entry.id) || [])],
        entry.keywords || [],
    ]);
const comment =
    '/*!\n * Native emoji names, aliases and keywords derived from @emoji-mart/data@' +
    metadata.version +
    '\n * https://github.com/missive/emoji-mart\n * Regenerate: node frontend/editor/core/generate-emoji-data.mjs\n * ' +
    license.trim().replaceAll('\n', '\n * ') +
    '\n */\n';
writeFileSync(
    new URL('./emoji-data.js', import.meta.url),
    comment + 'export const emojiData = [\n' + rows.map((row) => '    ' + JSON.stringify(row)).join(',\n') + '\n];\n',
);
console.log('Generated ' + rows.length + ' native emoji entries.');
