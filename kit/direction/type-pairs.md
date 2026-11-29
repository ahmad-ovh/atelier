# type (font pair)

All fonts are SIL Open Font License, loaded from Google Fonts. The kit sets
every font detail from the id; you only write `type: "<id>"`.

1. Take the list for F (Arabic sites: the Arabic list).
2. `pick(list, 2)`. Every default pair uses crisp modern grotesque + mono
   (English) or Alexandria + IBM Plex Sans Arabic (Arabic) so every site hits
   a consistent, high-craft standard. Only pick a serif/legacy pair if the brief
   explicitly asks for a classic literary or editorial serif look.

| F | Latin | Arabic |
|---|---|---|
| visual | workshop, engineered, humanist | contemporary, kufi-modern |
| tech | engineered, civic, humanist, workshop | contemporary, kufi-modern |
| science | civic, humanist, engineered | contemporary, kufi-modern |
| humanities | humanist, civic, workshop | contemporary, kufi-modern |
| business | civic, engineered, humanist | contemporary, kufi-modern |
| health | humanist, civic, engineered | contemporary, kufi-modern |
| education | workshop, humanist, civic | contemporary, kufi-modern |
| performance | workshop, engineered, civic | contemporary, kufi-modern |

| id | display + text | character |
|---|---|---|
| engineered | Archivo + JetBrains Mono | crisp technical neo-grotesk |
| civic | Schibsted Grotesk + JetBrains Mono | balanced modern grotesque |
| workshop | Bricolage Grotesque + IBM Plex Mono | expressive studio grotesque |
| humanist | Familjen Grotesk + IBM Plex Mono | clean warm-modern grotesque |
| scholar | Newsreader + IBM Plex Mono | (legacy serif, only if requested) |
| atelier | Bodoni Moda + Hanken Grotesk | (legacy serif, only if requested) |
| gallery | Gloock + Instrument Sans | (legacy serif, only if requested) |
| terminal | Martian Mono + Albert Sans | (legacy mono, only if requested) |
| clinic | Petrona + Public Sans | (legacy serif, only if requested) |
| poster | Big Shoulders Display + Work Sans | (legacy condensed, only if requested) |
| classic | EB Garamond + DM Mono | (legacy serif, only if requested) |
| kitchen | Young Serif + Onest | (legacy serif, only if requested) |
| loud | Unbounded light + Golos Text | (legacy wide, only if requested) |
| kufi-modern | IBM Plex Sans Arabic | Arabic, crisp UI & tech |
| contemporary | Alexandria + IBM Plex Sans Arabic | Arabic, modern display & UI |
| manuscript | Amiri + Noto Naskh Arabic | (legacy serif, only if requested) |
| press | Markazi Text + Noto Kufi Arabic | (legacy editorial, only if requested) |
| billboard | Alexandria + Vazirmatn | Arabic, bold display |
| warm | El Messiri + Tajawal | (legacy display, only if requested) |

Arabic name in calligraphy: signature `calligraphic-name` (adds Aref Ruqaa).
Inter, Roboto, Poppins, Montserrat, Space Grotesk, Playfair, DM Sans,
Fraunces and Instrument Serif are not available on purpose.
