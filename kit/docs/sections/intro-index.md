# intro-index

Title page: the name very large (fills the width by default), then the headline beside 2-4 plain facts.

- for: intro
- fits: title page; text-led fields
- media: none
- notes: fit "natural" if the name is longer than 22 characters. Facts only from the brief.

In `src/site.ts`:

```ts
{ kind: "intro-index", name: "..", headline: "..", facts: [{ label: "Studying", value: ".." }, { label: "Focus", value: ".." }] },
```
