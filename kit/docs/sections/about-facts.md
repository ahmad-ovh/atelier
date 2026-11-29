# about-facts

Facts column (optional portrait above) beside short text.

- for: about
- fits: short text + facts
- media: optional portrait
- notes: Never ratings or percentages in facts.

In `src/site.ts`:

```ts
{ kind: "about-facts", title: "About", paragraphs: [".."], facts: [{ label: "Based in", value: ".." }], image: { src: "assets/portrait.jpg", alt: "..", width: 900, height: 1100 } },
```
