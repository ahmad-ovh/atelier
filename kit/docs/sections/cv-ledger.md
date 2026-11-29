# cv-ledger

Dates column, then role, organisation and one line. Newest first; end omitted = now.

- for: experience, education
- fits: one dated list
- media: none

In `src/site.ts`:

```ts
{ kind: "cv-ledger", id: "experience", title: "Experience", items: [{ role: "..", org: "..", start: "2024", note: ".." }] },
```
