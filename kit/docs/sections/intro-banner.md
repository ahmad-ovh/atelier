# intro-banner

One work image edge to edge, then name (h1), headline and caption in a row below. Never text on the photo.

- for: intro
- fits: visual/performance, M3
- media: one wide work image

In `src/site.ts`:

```ts
{ kind: "intro-banner", name: "..", headline: "..", caption: "Work title, material, year", image: { src: "assets/work.jpg", alt: "..", width: 2000, height: 1250 }, height: "tall", focus: "center" },
```
