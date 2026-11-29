# nav-rail

Sticky index column at inline-start on wide screens (name, role, links, contact); plain block on phones. Only with layout rail.

- for: nav
- fits: layout rail; 4+ sections
- media: none

In `src/site.ts`:

```ts
nav: { kind: "nav-rail", role: "Water policy researcher", contact: { label: "name@example.com", href: "mailto:name@example.com" }, links: [{ label: "About", href: "#about" }] },
```
