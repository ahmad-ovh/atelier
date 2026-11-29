# nav-bar

Name at inline-start, links at inline-end. On phones the links open in a sheet.

- for: nav
- fits: default top bar
- media: none
- uses: Radix Dialog (phone menu), Lucide Menu

In `src/site.ts`:

```ts
nav: { kind: "nav-bar", sticky: false, links: [{ label: "Work", href: "#work" }, { label: "Contact", href: "#contact" }] },
```
