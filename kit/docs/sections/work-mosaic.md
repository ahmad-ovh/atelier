# work-mosaic

Image-led grid of different tile sizes, small caption under each. One column on phones. Images open larger on click.

- for: work
- fits: image-led portfolio
- media: 4-12 images
- uses: Radix Dialog (lightbox)
- notes: size "regular" | "wide" | "tall" | "big" | "full". Sets that fill rows without holes: [big, tall, regular], [wide, regular], [regular x3], [full]. "big" at most once.

In `src/site.ts`:

```ts
{ kind: "work-mosaic", title: "Work", items: [{ title: "..", year: "2025", kind: "..", size: "big", image: { src: "assets/a.jpg", alt: "..", width: 2000, height: 1333 } }] },
```
