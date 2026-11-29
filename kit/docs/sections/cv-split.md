# cv-split

Two or three short lists under one heading (e.g. Experience | Education). Counts as both sections; use once.

- for: experience, education
- fits: 2-3 short lists side by side
- media: none

In `src/site.ts`:

```ts
{ kind: "cv-split", id: "experience", title: "Experience and education", groups: [{ label: "Experience", items: [{ role: "..", org: "..", start: "2023", end: "2024" }] }, { label: "Education", items: [] }] },
```
