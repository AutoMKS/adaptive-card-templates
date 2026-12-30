# Adding a card

1. Create `cards/<name>/card.json`. Use lower case and hyphens for the name.
2. Fill it with believable example values and invented names. No real people, tenants or addresses. `contoso.com` is fine for links.
3. Write `cards/<name>/README.md`. Copy the layout of another card: title, one sentence, picture, the two `designer` comments, then your notes. Say which Teams action it needs and what comes back.
4. Run this:

```
npm install
npx playwright install chromium
npm run screenshots
npm run build
npm test
```

`npm run build` writes the designer links and the table in the main README, so don't edit those by hand.

A card is a good fit if it solves one everyday job and isn't here yet. Tell us in the pull request whether you posted it in Teams, and on which clients.
