# work-index

Typographic list: year | title + text | kind. Images (optional) appear on hover with a mouse, inline on touch screens.

- for: work
- fits: 3-8 text-led projects
- media: optional thumbs
- notes: preview "hover" | "inline" | "none" (default none, or hover with the index-preview signature). Newest first.

In `src/site.ts`:

```ts
{ kind: "work-index", title: "Projects", items: [{ title: "..", year: "2025", kind: "..", text: "..", link: { label: "Read more", href: "https://.." } }] },
```
