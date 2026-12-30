# Visitor at reception

Tells the host that somebody is waiting downstairs, with three quick answers for the front desk.

![Visitor at reception card](preview.png)

<!-- designer:start -->
[Open in designer](https://power.automks.com/adaptive-card-designer/#card=eyIkc2NoZW1hIjoiaHR0cDovL2FkYXB0aXZlY2FyZHMuaW8vc2NoZW1hcy9hZGFwdGl2ZS1jYXJkLmpzb24iLCJ0eXBlIjoiQWRhcHRpdmVDYXJkIiwidmVyc2lvbiI6IjEuNCIsImZhbGxiYWNrVGV4dCI6IlByaXlhIE5haXIgaXMgYXQgcmVjZXB0aW9uIGZvciB5b3UiLCJib2R5IjpbeyJ0eXBlIjoiVGV4dEJsb2NrIiwidGV4dCI6IllvdXIgdmlzaXRvciBpcyBoZXJlIiwid3JhcCI6dHJ1ZSwic2l6ZSI6IkxhcmdlIiwid2VpZ2h0IjoiQm9sZGVyIn0seyJ0eXBlIjoiQ29sdW1uU2V0IiwiY29sdW1ucyI6W3sidHlwZSI6IkNvbHVtbiIsIndpZHRoIjoic3RyZXRjaCIsIml0ZW1zIjpbeyJ0eXBlIjoiVGV4dEJsb2NrIiwidGV4dCI6IlByaXlhIE5haXIiLCJ3cmFwIjp0cnVlLCJ3ZWlnaHQiOiJCb2xkZXIifSx7InR5cGUiOiJUZXh0QmxvY2siLCJ0ZXh0IjoiTm9ydGh3aW5kIFRyYWRlcnMiLCJ3cmFwIjp0cnVlLCJpc1N1YnRsZSI6dHJ1ZSwic3BhY2luZyI6Ik5vbmUifV19LHsidHlwZSI6IkNvbHVtbiIsIndpZHRoIjoiYXV0byIsIml0ZW1zIjpbeyJ0eXBlIjoiVGV4dEJsb2NrIiwidGV4dCI6IjEwOjUyIiwid3JhcCI6dHJ1ZSwic2l6ZSI6IkV4dHJhTGFyZ2UiLCJob3Jpem9udGFsQWxpZ25tZW50IjoiUmlnaHQifV19XX0seyJ0eXBlIjoiVGV4dEJsb2NrIiwidGV4dCI6IldhaXRpbmcgYXQgdGhlIGZyb250IGRlc2ssIEJ1aWxkaW5nIEIuIFRoZSBtZWV0aW5nIGlzIGJvb2tlZCBmb3IgMTE6MDAgaW4gcm9vbSBMaXNib24uIiwid3JhcCI6dHJ1ZX1dLCJhY3Rpb25zIjpbeyJ0eXBlIjoiQWN0aW9uLlN1Ym1pdCIsInRpdGxlIjoiT24gbXkgd2F5IiwiZGF0YSI6eyJhbnN3ZXIiOiJjb21pbmcifX0seyJ0eXBlIjoiQWN0aW9uLlN1Ym1pdCIsInRpdGxlIjoiMTAgbW9yZSBtaW51dGVzIiwiZGF0YSI6eyJhbnN3ZXIiOiJkZWxheSJ9fSx7InR5cGUiOiJBY3Rpb24uU3VibWl0IiwidGl0bGUiOiJJIGNhbid0IGNvbWUgZG93biIsImRhdGEiOnsiYW5zd2VyIjoiY2Fubm90In19XX0) · [card.json](card.json)
<!-- designer:end -->

**Post it with:** "Post adaptive card and wait for a response", to the host in "Chat with Flow bot".

The three buttons have no inputs. Each one carries its own answer in `data`, so a Switch on this expression is all you need:

```
body('Post_card')?['data']?['answer']
```

It is `coming`, `delay` or `cannot`. For this the action has to be called "Post card". With another name, replace `Post_card` and write underscores for spaces.

Replace the visitor, company, time, desk and room with dynamic content. Nobody wants to stand at a front desk for long, so set a timeout of `PT15M` and have the flow tell reception to phone the host. [When nobody answers](../../README.md#when-nobody-answers) shows how.
