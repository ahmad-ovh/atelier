# site-brief.md format (schema site-brief/1)

One Markdown file. YAML frontmatter holds facts and choices about content.
The body holds the final website copy. Nothing in it decides colours, fonts
or layout: `likes` and `avoid` are the person's own words, passed on as-is.

## Frontmatter

```yaml
---
schema: site-brief/1
name: "Display name exactly as it should appear"
language: en            # en | ar   (one language per site)
direction: ltr          # ltr for en, rtl for ar
field: "Ceramics and illustration student"   # free text
field_family: visual    # visual | tech | science | humanities | business | health | education | performance
site_type: studio       # portfolio | studio | landing | editorial | creator
role_line: "Ceramicist and illustrator"      # 2-6 words, in the site language
goal: "Get commissions and a studio assistant role"
audience: "Gallery owners, studio leads, small shops"
primary_action: email   # email | cv | portfolio_link | none  (what a visitor should do)
tone: [warm, precise, unpretentious]          # 2-4 words
sections: [intro, work, about, experience, contact]   # final order, 3-7 items
assets:
  - file: portrait.jpg          # file name inside assets/
    kind: portrait              # portrait | project | cv | logo | other
    alt: "Woman at a pottery wheel"   # in the site language; "" if purely decorative
  - file: kiln-series.jpg
    kind: project
    for: "Kiln Series"          # which work item it belongs to
    alt: "Three ash-glazed bowls on a plank"
links:                          # only links the person agreed to publish
  email: name@example.com
  linkedin: https://www.linkedin.com/in/...
  github: ""
  other: []                     # [{label: "Instagram", url: "https://..."}]
likes: ["simple and calm", "big photos", "the colour of wet clay"]   # their words
avoid: ["dark websites", "anything that looks like a template"]
privacy: "City only, no phone number"   # what must NOT be published
---
```

Required: `schema, name, language, direction, goal, sections`.
Everything else may be empty. Unknown keys are ignored.

## Section types (use these words in `sections`)

| type | holds |
|---|---|
| intro | headline (1 sentence, required), subline (optional), meta (location / status, optional) |
| about | 1-3 short paragraphs; optional `pull:` one sentence taken from them |
| work | 1-8 items: title, year, role/kind, 1-3 sentence text, link, image |
| experience | entries: role, organisation, place, start, end, one line |
| education | entries like experience |
| skills | 1-4 groups: label + items |
| writing / talks / awards | entries: title, venue/issuer, year, link, note |
| services | 2-5 offers: name + one sentence |
| features | 2-4 key features/benefits for an indie app, book, or course |
| process | 3 short numbered steps ("how it works") |
| faq | 2-5 real questions + concise answers |
| quote | one real quote + who said it (never invented) |
| contact | invitation line + which links to show |

A custom section is allowed: `custom:Volunteering` in `sections` and a
matching `## custom:Volunteering` heading in the body.

## Body

One `## <type>` heading per entry in `sections`, same order. Inside: a
`title:` line (the heading visitors see; may be omitted for intro), then
copy. List items use `### <item title>` followed by `key: value` lines and
then the text.

```markdown
## intro
headline: I make everyday pots that are meant to be used, chipped and loved.
subline: Ceramics and illustration, final year at the city art school.
meta: Based in Leeds. Open to commissions from March.

## work
title: Selected work
### Kiln Series
year: 2025
kind: Stoneware, ash glaze
image: kiln-series.jpg
link:
Forty bowls fired in a shared wood kiln. I glazed each with ash from the
studio's own stove.

## contact
title: Say hello
invite: Commissions, collaborations and studio work.
show: [email, linkedin]
```

Then three closing parts:

```markdown
# Facts not to invent
- No client names, numbers or testimonials beyond what is written above.

# Open gaps
- No photo yet for "Market Plates" (show without image or skip the image).

# Notes for the designer
- Free text from the person about look and feel, in their own words. (optional)
```

## Rules for both sides

- Copy in the body is final. The designer may shorten it to fit but must not
  add facts, numbers, clients, quotes or skills that are not written here.
- File names in `assets` and `image:` must match files in `assets/` exactly.
- Arabic sites: all copy in Arabic; names, emails and URLs stay as written.
