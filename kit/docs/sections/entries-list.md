# entries-list

Citation-style list: title (linked if href), source in italics, year at inline-end, optional note.

- for: writing, talks, awards, custom
- fits: titled dated entries
- media: none
- notes: size "large" sets titles at display size (2-5 items).

In `src/site.ts`:

```ts
{ kind: "entries-list", id: "writing", title: "Writing", size: "normal", items: [{ title: "..", source: "..", year: "2025", href: "https://.." }] },
```
