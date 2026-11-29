# contact-large

Invitation line, then the main contact set very large, then a row of other links.

- for: contact
- fits: contact is the goal
- media: none
- notes: size "huge" only if the primary label is 24 characters or fewer.

In `src/site.ts`:

```ts
{ kind: "contact-large", title: "Contact", invite: "..", primary: { label: "name@example.com", href: "mailto:name@example.com" }, links: [{ label: "LinkedIn", href: "https://.." }], size: "large" },
```
