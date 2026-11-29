# signature (one deliberate thing a visitor remembers)

List the rows whose "fits" matches this person (keep table order), then take
`pick(fitting, 5)`. If likes clearly asks for one of them, take that.

| id | what | fits | what you write in site.ts |
|---|---|---|---|
| wide-name | name fills the full width | name <= 22 characters, intro-index | intro-index (fit defaults to wide) |
| marked-phrase | 2-4 words of the headline set apart | a headline with one key idea | `*stars*` around those words; optional `mark: "underline"` |
| colour-band | one section on the accent colour | color field; quote or contact goal | `band: "accent"` on that section |
| margin-notes | small notes beside the about text | about-prose, layout column or offset, notes from the brief | `notes: ["..."]` in about-prose |
| vertical-heads | section titles run vertically | Latin, head margin | nothing else |
| duotone-portrait | portrait printed in ink and accent | intro-portrait, color tinted/field/paper | nothing else |
| edge-image | first big work image runs off the page edge | work-feature, first item width full | nothing else |
| drop-cap | large first letter in the about text | Latin, about-prose, serif display | nothing else |
| hairline-document | every CV entry ruled like a register | rail or column, 4+ CV entries | nothing else |
| calligraphic-name | the name in Aref Ruqaa | Arabic, intro-index, F humanities/visual/education | nothing else |
| index-preview | work images appear on hover | work-index with images, motion lively | nothing else |

Never: gradients, blobs, glass panels, glowing borders, oversized emoji, fake
terminal windows, scroll indicators, numbered section labels (01 / 02).
