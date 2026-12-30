// Checks every card. Needs no packages: node scripts/test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ROOT, designerLink, readCards } from './cards.mjs';

const TEAMS_LIMIT_BYTES = 28 * 1024; // Teams refuses bigger cards
// Elements and actions that exist in version 1.4 and work in a flow
const ALLOWED_TYPES = new Set([
  'AdaptiveCard', 'TextBlock', 'FactSet', 'Container', 'ColumnSet', 'Column', 'Image',
  'Input.Text', 'Input.Number', 'Input.Date', 'Input.ChoiceSet', 'Action.Submit', 'Action.OpenUrl',
]);

/** Lists every object with a "type" inside a card, however deep it sits. */
function findElements(value) {
  if (!value || typeof value !== 'object') return [];
  const inside = Object.values(value).flatMap(findElements);
  return typeof value.type === 'string' ? [value, ...inside] : inside;
}

const cards = readCards();
const mainReadme = fs.readFileSync(`${ROOT}README.md`, 'utf8');

for (const { name, folder, json, card, readme } of cards) {
  const elements = findElements(card);
  const inputs = elements.filter((e) => e.type.startsWith('Input.'));
  const links = elements.filter((e) => e.type === 'Action.OpenUrl');
  const submits = elements.filter((e) => e.type === 'Action.Submit');

  assert.equal(card.type, 'AdaptiveCard', `${name}: root type`);
  assert.equal(card.version, '1.4', `${name}: version`);
  assert.ok(card.fallbackText, `${name}: fallbackText is missing`);
  assert.ok(Buffer.byteLength(json) < TEAMS_LIMIT_BYTES, `${name}: over 28 KB`);
  for (const e of elements) assert.ok(ALLOWED_TYPES.has(e.type), `${name}: ${e.type} is not allowed`);
  for (const e of links) assert.match(e.url, /^(https:\/\/|mailto:)/, `${name}: link ${e.url}`);

  // Without an id the answer never reaches the flow
  const ids = inputs.map((e) => e.id);
  assert.ok(ids.every(Boolean), `${name}: an input has no id`);
  assert.equal(new Set(ids).size, ids.length, `${name}: two inputs share an id`);
  for (const e of inputs) assert.ok(e.label, `${name}: ${e.id} has no label`);
  for (const id of ids) assert.ok(readme.includes(`\`${id}\``) || readme.includes(`'${id}'`), `${name}: README doesn't explain ${id}`);
  if (inputs.length > 0) assert.ok(submits.length > 0, `${name}: inputs but no submit button`);

  // With several submit buttons, the flow has to know which one was pressed
  const answers = submits.map((e) => e.data?.answer);
  if (submits.length > 1) assert.equal(new Set(answers.filter(Boolean)).size, submits.length, `${name}: buttons need different answers`);
  for (const answer of answers.filter(Boolean)) assert.ok(readme.includes(`\`${answer}\``), `${name}: README doesn't explain ${answer}`);

  assert.ok(fs.existsSync(`${folder}/preview.png`), `${name}: run npm run screenshots`);
  assert.ok(readme.includes(`(${designerLink(card)})`), `${name}: old designer link, run npm run build`);
  assert.ok(mainReadme.includes(`(${designerLink(card)})`), `${name}: old main README, run npm run build`);
}

console.log(`${cards.length} cards passed.`);
