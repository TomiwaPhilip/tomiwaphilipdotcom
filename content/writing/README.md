# Writing Content Directory

Drop any Markdown (`.md`) file into the matching folder and it will publish automatically on `/writing` and `/writing/[slug]`:

- `content/writing/essays/` — Technical articles, AI engineering notes, and essays
- `content/writing/fiction/` — Short stories, flash fiction, and chapters
- `content/writing/poetry/` — Poems (blank lines create stanzas; line breaks inside each stanza are preserved verbatim)

## Frontmatter Example

```markdown
---
title: "Your Title Here"
date: "2026-12"
blurb: "A one- or two-sentence summary shown on the writing index."
tag: "poetry"
form: "Free Verse"
keywords:
  - poetry
  - verse
---

Your text or stanzas here.
```
