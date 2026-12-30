# Event reply

Collects yes or no, the number of guests and food wishes for an office event.

![Event reply card](preview.png)

<!-- designer:start -->
[Open in designer](https://power.automks.com/adaptive-card-designer/#card=eyIkc2NoZW1hIjoiaHR0cDovL2FkYXB0aXZlY2FyZHMuaW8vc2NoZW1hcy9hZGFwdGl2ZS1jYXJkLmpzb24iLCJ0eXBlIjoiQWRhcHRpdmVDYXJkIiwidmVyc2lvbiI6IjEuNCIsImZhbGxiYWNrVGV4dCI6IlN1bW1lciBsdW5jaCBvbiBUaHVyc2RheSAxOCBKdW5lOiBwbGVhc2UgcmVwbHkgYnkgRnJpZGF5IiwiYm9keSI6W3sidHlwZSI6IlRleHRCbG9jayIsInRleHQiOiJTdW1tZXIgbHVuY2giLCJ3cmFwIjp0cnVlLCJzaXplIjoiRXh0cmFMYXJnZSIsIndlaWdodCI6IkJvbGRlciJ9LHsidHlwZSI6IlRleHRCbG9jayIsInRleHQiOiJUaHVyc2RheSAxOCBKdW5lLCAxMjozMCB0byAxNTowMCIsIndyYXAiOnRydWUsInNwYWNpbmciOiJOb25lIiwiY29sb3IiOiJBY2NlbnQifSx7InR5cGUiOiJUZXh0QmxvY2siLCJ0ZXh0IjoiUml2ZXJzaWRlIHRlcnJhY2UsIHRlbiBtaW51dGVzIG9uIGZvb3QgZnJvbSB0aGUgb2ZmaWNlLiBXZSBoYXZlIHRvIHRlbGwgdGhlIGtpdGNoZW4gYnkgRnJpZGF5LiIsIndyYXAiOnRydWV9LHsidHlwZSI6IklucHV0LkNob2ljZVNldCIsImlkIjoiYXR0ZW5kaW5nIiwibGFiZWwiOiJBcmUgeW91IGNvbWluZz8iLCJjaG9pY2VzIjpbeyJ0aXRsZSI6IlllcyIsInZhbHVlIjoieWVzIn0seyJ0aXRsZSI6Ik5vIiwidmFsdWUiOiJubyJ9LHsidGl0bGUiOiJEb24ndCBrbm93IHlldCIsInZhbHVlIjoibWF5YmUifV0sInN0eWxlIjoiZXhwYW5kZWQiLCJpc1JlcXVpcmVkIjp0cnVlLCJlcnJvck1lc3NhZ2UiOiJQaWNrIG9uZSBzbyB3ZSBjYW4gY291bnQgaGVhZHMuIn0seyJ0eXBlIjoiSW5wdXQuTnVtYmVyIiwiaWQiOiJndWVzdHMiLCJsYWJlbCI6IlBlb3BsZSB5b3UgYnJpbmcgYWxvbmciLCJtaW4iOjAsIm1heCI6MywidmFsdWUiOjAsImVycm9yTWVzc2FnZSI6IlVwIHRvIDMgZ3Vlc3RzLiJ9LHsidHlwZSI6IklucHV0LlRleHQiLCJpZCI6ImRpZXQiLCJsYWJlbCI6IkFueXRoaW5nIHRoZSBraXRjaGVuIHNob3VsZCBrbm93IiwicGxhY2Vob2xkZXIiOiJWZWdldGFyaWFuLCBudXQgYWxsZXJneS4uLiIsIm1heExlbmd0aCI6MjAwfV0sImFjdGlvbnMiOlt7InR5cGUiOiJBY3Rpb24uU3VibWl0IiwidGl0bGUiOiJTZW5kIHJlcGx5In1dfQ) · [card.json](card.json)
<!-- designer:end -->

**Post it with:** "Post adaptive card and wait for a response", one card per person. With one card for a whole channel, only the first reply would count. [Answers from many people](../../README.md#answers-from-many-people) describes the loop.

| Input | You get |
|---|---|
| `attending` | `yes`, `no` or `maybe` |
| `guests` | A number as text, or nothing if somebody clears the field |
| `diet` | Text, or nothing if it was left empty |

To add up the guests, turn the text into a number. `int()` alone fails on an empty field, so this puts a 0 there first. It expects that the action is called "Post card":

```
int(if(empty(body('Post_card')?['data']?['guests']), '0', body('Post_card')?['data']?['guests']))
```

Write each answer to a list inside the loop, together with the person's email. Then the numbers for the kitchen are ready on Friday, even if three people haven't replied by then.

Some clients [ignore](https://learn.microsoft.com/en-us/adaptive-cards/schema-explorer/input-number) `max`. If seats are limited, check the number in the flow too.
