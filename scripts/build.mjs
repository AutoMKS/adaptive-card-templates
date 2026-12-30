// Writes the generated parts of the README files: the designer links and the table of cards.
import fs from 'node:fs';
import { ROOT, designerLink, readCards } from './cards.mjs';

/** Replaces everything between <!-- name:start --> and <!-- name:end -->. */
function fillSection(text, name, content) {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  if (!text.includes(start) || !text.includes(end)) throw new Error(`Missing ${start} or ${end}`);
  const before = text.slice(0, text.indexOf(start) + start.length);
  return `${before}\n${content}\n${text.slice(text.indexOf(end))}`;
}

const cards = readCards();

for (const { folder, readme, card } of cards) {
  const links = `[Open in designer](${designerLink(card)}) · [card.json](card.json)`;
  fs.writeFileSync(`${folder}/README.md`, fillSection(readme, 'designer', links));
}

const rows = cards.map(({ name, title, intro, card }) =>
  `| <a href="cards/${name}/"><img src="cards/${name}/preview.png" width="260" alt="${title} card"></a> | **[${title}](cards/${name}/)**<br>${intro}<br>[Open in designer](${designerLink(card)}) |`);
const table = ['| Card | What it does |', '|---|---|', ...rows].join('\n');
const mainReadme = fs.readFileSync(`${ROOT}README.md`, 'utf8');
fs.writeFileSync(`${ROOT}README.md`, fillSection(mainReadme, 'cards', table));

console.log(`Wrote links for ${cards.length} cards.`);
