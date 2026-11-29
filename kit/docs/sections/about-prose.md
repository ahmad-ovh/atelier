# about-prose

Long text at reading width, first paragraph larger; optional pull sentence (or margin notes) beside it.

- for: about
- fits: 2+ paragraphs
- media: none
- notes: notes: [..] only with the margin-notes signature.

In `src/site.ts`:

```ts
{ kind: "about-prose", title: "About", paragraphs: ["..", ".."], pull: "One sentence copied from the paragraphs." },
```
