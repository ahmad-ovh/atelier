# skills-groups

Labelled groups, inline like a sentence or as short columns. Words only.

- for: skills
- fits: grouped skills, no bars
- media: none
- notes: style "inline" for 1-2 groups, "columns" for 3-4. No levels except language levels in words.

In `src/site.ts`:

```ts
{ kind: "skills-groups", title: "Skills", style: "inline", groups: [{ label: "Tools", items: ["..", ".."] }] },
```
