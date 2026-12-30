# Ticket feedback

Asks for a rating from 1 to 5 after a support ticket was closed.

![Ticket feedback card](preview.png)

<!-- designer:start -->
[Open in designer](https://power.automks.com/adaptive-card-designer/#card=eyIkc2NoZW1hIjoiaHR0cDovL2FkYXB0aXZlY2FyZHMuaW8vc2NoZW1hcy9hZGFwdGl2ZS1jYXJkLmpzb24iLCJ0eXBlIjoiQWRhcHRpdmVDYXJkIiwidmVyc2lvbiI6IjEuNCIsImZhbGxiYWNrVGV4dCI6IkhvdyBkaWQgd2UgZG8gd2l0aCB0aWNrZXQgSU5DLTIwODc_IiwiYm9keSI6W3sidHlwZSI6IlRleHRCbG9jayIsInRleHQiOiJXZSBjbG9zZWQgeW91ciB0aWNrZXQiLCJ3cmFwIjp0cnVlLCJzaXplIjoiTGFyZ2UiLCJ3ZWlnaHQiOiJCb2xkZXIifSx7InR5cGUiOiJGYWN0U2V0IiwiZmFjdHMiOlt7InRpdGxlIjoiVGlja2V0IiwidmFsdWUiOiJJTkMtMjA4NyJ9LHsidGl0bGUiOiJBYm91dCIsInZhbHVlIjoiRG9ja2luZyBzdGF0aW9uIG5vdCBkZXRlY3RlZCJ9LHsidGl0bGUiOiJDbG9zZWQgYnkiLCJ2YWx1ZSI6IlNhbSBPa2Fmb3IifV19LHsidHlwZSI6IklucHV0LkNob2ljZVNldCIsImlkIjoicmF0aW5nIiwibGFiZWwiOiJIb3cgZGlkIGl0IGdvPyIsImNob2ljZXMiOlt7InRpdGxlIjoiNSAtIEZpeGVkLCBhbmQgcXVpY2tseSIsInZhbHVlIjoiNSJ9LHsidGl0bGUiOiI0IiwidmFsdWUiOiI0In0seyJ0aXRsZSI6IjMgLSBGaXhlZCwgYnV0IGl0IHRvb2sgYSB3aGlsZSIsInZhbHVlIjoiMyJ9LHsidGl0bGUiOiIyIiwidmFsdWUiOiIyIn0seyJ0aXRsZSI6IjEgLSBTdGlsbCBicm9rZW4iLCJ2YWx1ZSI6IjEifV0sInN0eWxlIjoiZXhwYW5kZWQiLCJpc1JlcXVpcmVkIjp0cnVlLCJlcnJvck1lc3NhZ2UiOiJDaG9vc2UgYSBudW1iZXIgZmlyc3QuIn0seyJ0eXBlIjoiSW5wdXQuVGV4dCIsImlkIjoiY29tbWVudCIsImxhYmVsIjoiV2hhdCBzaG91bGQgd2UgZG8gZGlmZmVyZW50bHk_IiwicGxhY2Vob2xkZXIiOiJPcHRpb25hbCIsImlzTXVsdGlsaW5lIjp0cnVlLCJtYXhMZW5ndGgiOjUwMH1dLCJhY3Rpb25zIjpbeyJ0eXBlIjoiQWN0aW9uLlN1Ym1pdCIsInRpdGxlIjoiU2VuZCBmZWVkYmFjayJ9LHsidHlwZSI6IkFjdGlvbi5PcGVuVXJsIiwidGl0bGUiOiJPcGVuIHRoZSB0aWNrZXQiLCJ1cmwiOiJodHRwczovL2NvbnRvc28uc2hhcmVwb2ludC5jb20vc2l0ZXMvaXQvdGlja2V0cyJ9XX0) · [card.json](card.json)
<!-- designer:end -->

**Post it with:** "Post adaptive card and wait for a response", to the person who opened the ticket.

- `rating` is required and comes back as text. With an action called "Post card", `int(body('Post_card')?['data']?['rating'])` makes a number of it
- `comment` may be empty

The scale names what 1, 3 and 5 mean. Without that, some people give a 1 because they think it is the best mark.

A useful next step is a condition on `rating` below 3 that reopens the ticket. Expect many people to ignore the card. A timeout of `P7D` ends the wait after a week, and [a Terminate action](../../README.md#when-nobody-answers) keeps that from showing up as a failed run.
