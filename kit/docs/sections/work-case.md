# work-case

One or two in-depth projects: summary, lead image, three labelled parts in columns, optional image strip.

- for: work
- fits: 1-2 deep projects
- media: optional
- uses: Radix Dialog (lightbox)
- notes: Never invent results; leave a part out rather than guess.

In `src/site.ts`:

```ts
{ kind: "work-case", title: "Case study", items: [{ title: "..", year: "2025", kind: "..", summary: "..", image: { src: "assets/a.jpg", alt: "..", width: 2000, height: 1250 }, parts: [{ label: "The question", value: ".." }, { label: "What I did", value: ".." }, { label: "Result", value: ".." }] }] },
```
