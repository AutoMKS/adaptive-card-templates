# Daily stand-up

Three text boxes for teams that don't share a time zone.

![Daily stand-up card](preview.png)

<!-- designer:start -->
[Open in designer](https://power.automks.com/adaptive-card-designer/#card=eyIkc2NoZW1hIjoiaHR0cDovL2FkYXB0aXZlY2FyZHMuaW8vc2NoZW1hcy9hZGFwdGl2ZS1jYXJkLmpzb24iLCJ0eXBlIjoiQWRhcHRpdmVDYXJkIiwidmVyc2lvbiI6IjEuNCIsImZhbGxiYWNrVGV4dCI6IlN0YW5kLXVwOiB0aHJlZSBxdWVzdGlvbnMsIHR3byBtaW51dGVzIiwiYm9keSI6W3sidHlwZSI6IlRleHRCbG9jayIsInRleHQiOiJTdGFuZC11cCwgVHVlc2RheSAxNiBKdW5lIiwid3JhcCI6dHJ1ZSwic2l6ZSI6Ik1lZGl1bSIsIndlaWdodCI6IkJvbGRlciJ9LHsidHlwZSI6IklucHV0LlRleHQiLCJpZCI6Inllc3RlcmRheSIsImxhYmVsIjoiV2hhdCBkaWQgeW91IGZpbmlzaCB5ZXN0ZXJkYXk_IiwicGxhY2Vob2xkZXIiOiJNZXJnZWQgdGhlIGludm9pY2UgaW1wb3J0IiwiaXNNdWx0aWxpbmUiOnRydWUsIm1heExlbmd0aCI6NTAwLCJpc1JlcXVpcmVkIjp0cnVlLCJlcnJvck1lc3NhZ2UiOiJPbmUgbGluZSBpcyBlbm91Z2guIn0seyJ0eXBlIjoiSW5wdXQuVGV4dCIsImlkIjoidG9kYXkiLCJsYWJlbCI6IldoYXQgYXJlIHlvdSBvbiB0b2RheT8iLCJwbGFjZWhvbGRlciI6IlJldHJ5IGxvZ2ljIGZvciB0aGUgU0ZUUCBzdGVwIiwiaXNNdWx0aWxpbmUiOnRydWUsIm1heExlbmd0aCI6NTAwLCJpc1JlcXVpcmVkIjp0cnVlLCJlcnJvck1lc3NhZ2UiOiJPbmUgbGluZSBpcyBlbm91Z2guIn0seyJ0eXBlIjoiSW5wdXQuVGV4dCIsImlkIjoiYmxvY2tlZCIsImxhYmVsIjoiSXMgYW55dGhpbmcgaW4geW91ciB3YXk_IiwicGxhY2Vob2xkZXIiOiJMZWF2ZSBlbXB0eSBpZiBub3QiLCJpc011bHRpbGluZSI6dHJ1ZSwibWF4TGVuZ3RoIjo1MDB9XSwiYWN0aW9ucyI6W3sidHlwZSI6IkFjdGlvbi5TdWJtaXQiLCJ0aXRsZSI6IlBvc3QgbXkgdXBkYXRlIn1dfQ) · [card.json](card.json)
<!-- designer:end -->

**Post it with:** "Post adaptive card and wait for a response" to each person, in an "Apply to each" loop with concurrency turned on.

Fields: `yesterday`, `today` and `blocked`. The first two are required.

To post one summary, save the answers in a SharePoint list with "Create item" and let a second flow read them at a fixed time. If a single run did everything, one colleague on holiday would hold up the summary.

`blocked` can be missing or empty when nothing was typed. This handles both, as long as the action is called "Post card":

```
if(empty(body('Post_card')?['data']?['blocked']), 'Nothing', body('Post_card')?['data']?['blocked'])
```
