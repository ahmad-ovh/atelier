# intro-portrait

Asymmetric split: big name (h1), role and headline beside a cropped portrait that drops lower than the text.

- for: intro
- fits: has a portrait
- media: portrait
- notes: crop "tall" | "square" | "wide". stagger: false keeps image and text aligned.

In `src/site.ts`:

```ts
{ kind: "intro-portrait", name: "..", role: "..", headline: "..", meta: "..", image: { src: "assets/portrait.jpg", alt: "..", width: 1200, height: 1500 }, imageSide: "end", crop: "tall" },
```
