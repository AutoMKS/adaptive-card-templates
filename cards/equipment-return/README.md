# Equipment due back

Reminds somebody about a borrowed device and lets them ask for more time.

![Equipment due back card](preview.png)

<!-- designer:start -->
[Open in designer](https://power.automks.com/adaptive-card-designer/#card=eyIkc2NoZW1hIjoiaHR0cDovL2FkYXB0aXZlY2FyZHMuaW8vc2NoZW1hcy9hZGFwdGl2ZS1jYXJkLmpzb24iLCJ0eXBlIjoiQWRhcHRpdmVDYXJkIiwidmVyc2lvbiI6IjEuNCIsImZhbGxiYWNrVGV4dCI6IllvdXIgbG9hbiBsYXB0b3AgTFQtMDQxNyBpcyBkdWUgYmFjayBvbiBGcmlkYXkiLCJib2R5IjpbeyJ0eXBlIjoiVGV4dEJsb2NrIiwidGV4dCI6IkxvYW4gbGFwdG9wIGR1ZSBiYWNrIiwid3JhcCI6dHJ1ZSwic2l6ZSI6IkxhcmdlIiwid2VpZ2h0IjoiQm9sZGVyIn0seyJ0eXBlIjoiRmFjdFNldCIsImZhY3RzIjpbeyJ0aXRsZSI6IkRldmljZSIsInZhbHVlIjoiU3VyZmFjZSBMYXB0b3AsIExULTA0MTcifSx7InRpdGxlIjoiQm9ycm93ZWQiLCJ2YWx1ZSI6IjEgSnVuZSJ9LHsidGl0bGUiOiJEdWUiLCJ2YWx1ZSI6IkZyaWRheSAxOSBKdW5lIn1dfSx7InR5cGUiOiJUZXh0QmxvY2siLCJ0ZXh0IjoiQnJpbmcgaXQgdG8gdGhlIElUIGRlc2sgb24gZmxvb3IgMiB3aXRoIGl0cyBjaGFyZ2VyLiBTdGlsbCBuZWVkIGl0PyBQaWNrIGEgbmV3IGRhdGUuIiwid3JhcCI6dHJ1ZX0seyJ0eXBlIjoiSW5wdXQuRGF0ZSIsImlkIjoibmV3RGF0ZSIsImxhYmVsIjoiS2VlcCBpdCB1bnRpbCIsIm1pbiI6IjIwMjYtMDYtMjAiLCJtYXgiOiIyMDI2LTA3LTE3In1dLCJhY3Rpb25zIjpbeyJ0eXBlIjoiQWN0aW9uLlN1Ym1pdCIsInRpdGxlIjoiSSdsbCByZXR1cm4gaXQgb24gdGltZSIsImRhdGEiOnsiYW5zd2VyIjoicmV0dXJuIn19LHsidHlwZSI6IkFjdGlvbi5TdWJtaXQiLCJ0aXRsZSI6IkV4dGVuZCB0aGUgbG9hbiIsImRhdGEiOnsiYW5zd2VyIjoiZXh0ZW5kIn19XX0) · [card.json](card.json)
<!-- designer:end -->

**Post it with:** "Post adaptive card and wait for a response", to the borrower.

`answer` is `return` or `extend`, and `newDate` looks like `2026-07-03`.

The date isn't marked as required on purpose. A required input holds up every submit button, so "I'll return it on time" would demand a new date as well. (Setting `"associatedInputs": "none"` on that button is the way around it.) Here the flow does the check. Name the action "Post card" for this:

```
and(equals(body('Post_card')?['data']?['answer'], 'extend'), empty(body('Post_card')?['data']?['newDate']))
```

If that is true, ask again. `min` and `max` limit the date picker. Fill them with `formatDateTime(addDays(utcNow(), 28), 'yyyy-MM-dd')` and the like, and check the date in the flow as well, since not every client enforces them.
