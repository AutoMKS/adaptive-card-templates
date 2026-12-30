// Writes the generated parts of the README files: the designer links and the table of cards.
import fs from 'node:fs';
import { ROOT, designerLink, readCards } from './cards.mjs';

const PICTURE_WIDTH = 260; // of the pictures in the table, in pixels

/** Replaces everything between <!-- name:start --> and <!-- name:end -->. */
function fillSection(text, name, content) {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  if (!text.includes(start) || !text.includes(end)) throw new Error(`Missing ${start} or ${end}`);
  const before = text.slice(0, text.indexOf(start) + start.length);
  return `${before}\n${content}\n${text.slice(text.indexOf(end))}`;
}

/** How high a picture gets at that width. A PNG file keeps its own size in bytes 16 to 23. */
function pictureHeight(folder) {
  const png = fs.readFileSync(`${folder}/preview.png`);
  return Math.round((PICTURE_WIDTH * png.readUInt32BE(20)) / png.readUInt32BE(16));
}

/**
 * One card in the table. The cell of the picture has a fixed size, which only HTML can do. Without it,
 * the pictures push the page down while they load, and a link to a section below them lands too high.
 * The empty lines make GitHub read the text as Markdown.
 */
function tableRow({ name, folder, title, intro, card }) {
  // GitHub leaves 13 px free on the left and right of a cell, and a bit less above and below
  const size = `width="${PICTURE_WIDTH + 26}" height="${pictureHeight(folder) + 24}"`;
  return `<tr>
<td ${size}><a href="cards/${name}/"><img src="cards/${name}/preview.png" width="${PICTURE_WIDTH}" alt="${title} card"></a></td>
<td>

**[${title}](cards/${name}/)**<br>${intro}<br>[Open in designer](${designerLink(card)})

</td>
</tr>`;
}

const cards = readCards();

for (const { folder, readme, card } of cards) {
  const links = `[Open in designer](${designerLink(card)}) · [card.json](card.json)`;
  fs.writeFileSync(`${folder}/README.md`, fillSection(readme, 'designer', links));
}

const table = ['<table>', '<tr><th>Card</th><th>What it does</th></tr>', ...cards.map(tableRow), '</table>'].join('\n');
const mainReadme = fs.readFileSync(`${ROOT}README.md`, 'utf8');
fs.writeFileSync(`${ROOT}README.md`, fillSection(mainReadme, 'cards', table));

console.log(`Wrote links for ${cards.length} cards.`);
