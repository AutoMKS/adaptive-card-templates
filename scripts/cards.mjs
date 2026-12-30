// Reads the cards from disk. Shared by the build, the tests and the screenshots.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DESIGNER = 'https://power.automks.com/adaptive-card-designer/';

/** The designer reads the card from the part after "#", which browsers never send to a server. */
export function designerLink(card) {
  return `${DESIGNER}#card=${Buffer.from(JSON.stringify(card)).toString('base64url')}`;
}

/** Every card with its JSON and the title and first sentence of its README. */
export function readCards() {
  return fs.readdirSync(`${ROOT}cards`).filter((name) => !name.startsWith('.')).sort().map((name) => {
    const folder = `${ROOT}cards/${name}`;
    const json = fs.readFileSync(`${folder}/card.json`, 'utf8');
    const readme = fs.readFileSync(`${folder}/README.md`, 'utf8');
    const [title, intro] = readme.split('\n\n');
    return { name, folder, json, card: JSON.parse(json), readme, title: title.replace('# ', ''), intro };
  });
}
