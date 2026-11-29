# intro-statement

Text-only opening: one very large sentence (h1); name and role small above; subline and meta in a split row below.

- for: intro
- fits: headline-led, any field
- media: none
- notes: size "xxl" only if the headline is 12 words or fewer. align "offset" pushes it toward inline-end. tall: true fills most of the first screen.

In `src/site.ts`:

```ts
{ kind: "intro-statement", name: "..", role: "..", headline: "One sentence with *a marked phrase*.", subline: "..", meta: "City. Available from ..", size: "xl", align: "start" },
```
