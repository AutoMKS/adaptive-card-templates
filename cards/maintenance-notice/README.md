# Planned maintenance

Announces downtime and says what will stop working.

![Planned maintenance card](preview.png)

<!-- designer:start -->
[Open in designer](https://power.automks.com/adaptive-card-designer/#card=eyIkc2NoZW1hIjoiaHR0cDovL2FkYXB0aXZlY2FyZHMuaW8vc2NoZW1hcy9hZGFwdGl2ZS1jYXJkLmpzb24iLCJ0eXBlIjoiQWRhcHRpdmVDYXJkIiwidmVyc2lvbiI6IjEuNCIsImZhbGxiYWNrVGV4dCI6IlNoYXJlUG9pbnQgaXMgcmVhZC1vbmx5IG9uIFNhdHVyZGF5IGZyb20gMjI6MDAgdG8gMDI6MDAiLCJib2R5IjpbeyJ0eXBlIjoiQ29udGFpbmVyIiwic3R5bGUiOiJ3YXJuaW5nIiwiYmxlZWQiOnRydWUsIml0ZW1zIjpbeyJ0eXBlIjoiVGV4dEJsb2NrIiwidGV4dCI6IlBsYW5uZWQgbWFpbnRlbmFuY2UiLCJ3cmFwIjp0cnVlLCJ3ZWlnaHQiOiJCb2xkZXIifSx7InR5cGUiOiJUZXh0QmxvY2siLCJ0ZXh0IjoiU2F0dXJkYXkgMjAgSnVuZSwgMjI6MDAgdG8gMDI6MDAgQ0VTVCIsIndyYXAiOnRydWUsInNwYWNpbmciOiJOb25lIn1dfSx7InR5cGUiOiJUZXh0QmxvY2siLCJ0ZXh0IjoiU2hhcmVQb2ludCB3aWxsIGJlIHJlYWQtb25seSIsIndyYXAiOnRydWUsInNpemUiOiJMYXJnZSIsIndlaWdodCI6IkJvbGRlciJ9LHsidHlwZSI6IlRleHRCbG9jayIsInRleHQiOiJZb3UgY2FuIG9wZW4gYW5kIGRvd25sb2FkIGZpbGVzLiBTYXZpbmcsIHVwbG9hZGluZyBhbmQgY28tYXV0aG9yaW5nIHdpbGwgZmFpbCB1bnRpbCAwMjowMC4iLCJ3cmFwIjp0cnVlfSx7InR5cGUiOiJUZXh0QmxvY2siLCJ0ZXh0IjoiRmxvd3MgdGhhdCB3cml0ZSB0byBhIGxpc3Qgd2lsbCBmYWlsIHRvby4gVHVybiB0aGVtIG9mZiBiZWZvcmUgMjI6MDAgb3IgcmVzdWJtaXQgdGhlIGZhaWxlZCBydW5zIG9uIFN1bmRheS4iLCJ3cmFwIjp0cnVlfV0sImFjdGlvbnMiOlt7InR5cGUiOiJBY3Rpb24uT3BlblVybCIsInRpdGxlIjoiU3RhdHVzIHBhZ2UiLCJ1cmwiOiJodHRwczovL3N0YXR1cy5jb250b3NvLmNvbSJ9LHsidHlwZSI6IkFjdGlvbi5PcGVuVXJsIiwidGl0bGUiOiJBc2sgSVQiLCJ1cmwiOiJtYWlsdG86aXRAY29udG9zby5jb20ifV19) · [card.json](card.json)
<!-- designer:end -->

**Post it with:** "Post card in a chat or channel", or a webhook from the Workflows app. It has only links and no inputs, so nothing waits for an answer.

The coloured strip on top is a `Container` with `"style": "warning"`. Its exact shade depends on the Teams theme. For an outage that is already happening, change it to `attention`, which is red.

Write the time zone into the text, as here, because plain text looks the same to every reader. If your team spans several zones, use the date functions of Adaptive Cards. They show the reader's own time and need a UTC timestamp:

```
{{DATE(2026-06-20T20:00:00Z, SHORT)}} at {{TIME(2026-06-20T20:00:00Z)}}
```
