# work-feature

Editorial features: large image, caption in two parts below; each item can take a different width so the column has rhythm. Images open larger on click.

- for: work
- fits: 2-5 projects with images
- media: image per item
- uses: Radix Dialog (lightbox)
- notes: width "full" | "wide" | "narrow", align "start" | "end". Vary them; never the same pair twice in a row.

In `src/site.ts`:

```ts
{ kind: "work-feature", title: "Work", items: [{ title: "..", year: "2025", kind: "..", text: "..", image: { src: "assets/a.jpg", alt: "..", width: 2000, height: 1300 }, width: "full" }, { title: "..", width: "narrow", align: "end", image: { src: "assets/b.jpg", alt: "..", width: 1600, height: 1200 } }] },
```
