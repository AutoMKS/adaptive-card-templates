# Quick poll

One question where people can tick several answers.

![Quick poll card](preview.png)

<!-- designer:start -->
[Open in designer](https://power.automks.com/adaptive-card-designer/#card=eyIkc2NoZW1hIjoiaHR0cDovL2FkYXB0aXZlY2FyZHMuaW8vc2NoZW1hcy9hZGFwdGl2ZS1jYXJkLmpzb24iLCJ0eXBlIjoiQWRhcHRpdmVDYXJkIiwidmVyc2lvbiI6IjEuNCIsImZhbGxiYWNrVGV4dCI6IlBvbGw6IHdoaWNoIGRheSB3b3JrcyBmb3IgdGhlIHJldHJvPyIsImJvZHkiOlt7InR5cGUiOiJUZXh0QmxvY2siLCJ0ZXh0IjoiT25lIHF1ZXN0aW9uIiwid3JhcCI6dHJ1ZSwic2l6ZSI6IlNtYWxsIiwiaXNTdWJ0bGUiOnRydWV9LHsidHlwZSI6IlRleHRCbG9jayIsInRleHQiOiJXaGljaCBkYXkgd29ya3MgZm9yIHRoZSByZXRybz8iLCJ3cmFwIjp0cnVlLCJzaXplIjoiTGFyZ2UiLCJ3ZWlnaHQiOiJCb2xkZXIiLCJzcGFjaW5nIjoiTm9uZSJ9LHsidHlwZSI6IklucHV0LkNob2ljZVNldCIsImlkIjoidm90ZSIsImxhYmVsIjoiUGljayBldmVyeSBkYXkgeW91IGNhbiBtYWtlIiwiY2hvaWNlcyI6W3sidGl0bGUiOiJUdWVzZGF5LCAxNDowMCIsInZhbHVlIjoidHVlIn0seyJ0aXRsZSI6IldlZG5lc2RheSwgMTA6MDAiLCJ2YWx1ZSI6IndlZCJ9LHsidGl0bGUiOiJUaHVyc2RheSwgMTU6MzAiLCJ2YWx1ZSI6InRodSJ9XSwic3R5bGUiOiJleHBhbmRlZCIsImlzTXVsdGlTZWxlY3QiOnRydWUsImlzUmVxdWlyZWQiOnRydWUsImVycm9yTWVzc2FnZSI6IlBpY2sgYXQgbGVhc3Qgb25lIGRheS4ifSx7InR5cGUiOiJUZXh0QmxvY2siLCJ0ZXh0IjoiQ2xvc2VzIHRvZGF5IGF0IDE3OjAwLiIsIndyYXAiOnRydWUsInNpemUiOiJTbWFsbCIsImlzU3VidGxlIjp0cnVlfV0sImFjdGlvbnMiOlt7InR5cGUiOiJBY3Rpb24uU3VibWl0IiwidGl0bGUiOiJWb3RlIn1dfQ) · [card.json](card.json)
<!-- designer:end -->

**Post it with:** "Post adaptive card and wait for a response", one card per person. In a channel, the flow would take the first vote and ignore the others. See [Answers from many people](../../README.md#answers-from-many-people) for the loop.

Several choices come back as one text with commas, such as `tue,thu`. This makes a list of it, if the action is called "Post card":

```
split(body('Post_card')?['data']?['vote'], ',')
```

If people may pick only one answer, delete `isMultiSelect`. The checkboxes turn into radio buttons.

The closing time on the card is only text. A timeout that matches it, for example `PT6H` for six hours, really ends the poll. The card doesn't show results either, so post those as a second message after the loop. Somebody won't vote, so that step has to run [even if the loop failed](../../README.md#when-nobody-answers).
