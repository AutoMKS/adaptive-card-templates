// Takes the preview.png of every card, using Microsoft's own renderer in a browser.
import { chromium } from 'playwright';
import { ROOT, readCards } from './cards.mjs';

const CARD_WIDTH = 460; // about as wide as a card in a Teams chat

const PAGE = `<!doctype html><style>
  body { margin: 0; padding: 16px; background: #f5f5f5; font-family: "Segoe UI", system-ui, sans-serif; width: ${CARD_WIDTH}px; }
  #card { background: #fff; border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden; }
  input, textarea, select { box-sizing: border-box; width: 100%; padding: 6px 8px; border: 1px solid #d1d1d1; border-radius: 4px; font: inherit; }
  textarea { height: 56px; resize: none; }
  input[type=radio], input[type=checkbox] { width: auto; }
  .ac-pushButton { padding: 6px 14px; border: 1px solid #d1d1d1; border-radius: 4px; background: #fff; font: 600 14px "Segoe UI", system-ui, sans-serif; }
</style><div id="card"></div>`;

/** Runs inside the browser. Returns the renderer's complaints, which should be none. */
function drawCard(card) {
  const color = (value, subtle = value) => ({ default: value, subtle });
  const foregroundColors = {
    default: color('#242424', '#616161'), accent: color('#5b5fc7'), good: color('#13794b'),
    warning: color('#8a5300'), attention: color('#c4314b'),
  };
  const adaptiveCard = new AdaptiveCards.AdaptiveCard();
  adaptiveCard.hostConfig = new AdaptiveCards.HostConfig({
    fontFamily: '"Segoe UI", system-ui, sans-serif',
    spacing: { small: 4, default: 8, medium: 16, large: 24, extraLarge: 32, padding: 16 },
    separator: { lineThickness: 1, lineColor: '#e0e0e0' },
    containerStyles: {
      default: { backgroundColor: '#ffffff', foregroundColors },
      emphasis: { backgroundColor: '#f5f5f5', foregroundColors },
      warning: { backgroundColor: '#fff4ce', foregroundColors },
    },
    actions: { actionsOrientation: 'horizontal', actionAlignment: 'left', buttonSpacing: 8, maxActions: 6 },
  });
  const context = new AdaptiveCards.SerializationContext();
  adaptiveCard.parse(card, context);
  document.getElementById('card').replaceChildren(adaptiveCard.render());
  const problems = adaptiveCard.validateProperties().validationEvents.map((e) => e.message);
  for (let i = 0; i < context.eventCount; i += 1) problems.push(context.getEventAt(i).message);
  return problems;
}

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: CARD_WIDTH + 32, height: 400 } });
await page.setContent(PAGE);
await page.addScriptTag({ path: `${ROOT}node_modules/adaptivecards/dist/adaptivecards.min.js` });

for (const { name, folder, card } of readCards()) {
  const problems = await page.evaluate(drawCard, card);
  if (problems.length > 0) throw new Error(`${name}: ${problems.join(' | ')}`);
  await page.locator('body').screenshot({ path: `${folder}/preview.png` });
}
await browser.close();
console.log('Screenshots done.');
