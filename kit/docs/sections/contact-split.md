# contact-split

Heading and invitation | list of channels with visible addresses.

- for: contact
- fits: several channels, calm
- media: none

In `src/site.ts`:

```ts
{ kind: "contact-split", title: "Contact", invite: "..", channels: [{ label: "Email", value: "name@example.com", href: "mailto:name@example.com" }] },
```
