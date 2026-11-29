# Website aesthetic guide

Build on the feel of a quiet personal notebook. Give the ink background room and let the writing, quotes, and small experiments carry the page.

## Color and typography

- Keep the pale green ink background on every page. Use the shared dark pine reading panel for longer text and collections so the ink stays visible around the edges.
- Use the palette in the shared stylesheet. Reading panels use `#16372eed`, headings use `#f5fbf5`, body copy uses `#d2e7d8`, and links on panels use `#efffd5`. [Shared stylesheet](assets/site.css)
- Use regular-weight Georgia for headings and the system sans-serif for body text. Keep body text at `1rem` with a line height around `1.6`. Keep the homepage poem large and white with a dark text shadow and an italic second line.

## Layout and copy

- Center the poem in the opening viewport. Put the collection below it in one panel with generous padding and thin dividers between entries. Use a short heading and a one-line description when an entry needs context. [Homepage](index.html)
- Start new notes with `.note-page` and `.reading-panel`. Keep the panel at a readable width using the existing `48rem` maximum, with room around it on phones. Give each standalone note a short return link. [Example note](notes/what-did-they-say/index.html)
- Preserve the author's wording, capitalization, and punctuation. Use titles, descriptions, and source markers where they help readers find, read, or attribute something.

## Motion and links

- Reuse the shared ink animation. The background drifts slowly and responds to the pointer. Keep the CSS gradient fallback and honor reduced-motion preferences. [Ink animation](assets/ink.js)
- Keep text links underline-free and give keyboard-focusable controls a visible focus outline. Whenever a pointer hovers over a clickable label, including a link, button, disclosure heading, or form option, use the same continuous tremble. Its letters move independently with changing direction, distance, and timing. Keep the click target steady and honor reduced-motion preferences. [Shared hover animation](assets/links.js)
- Keep the homepage poem's idle tremble in short, irregular bursts. Use `data-idle-tremble` deliberately for links that need this behavior. Let the poem rise, shrink, and fade as the reader scrolls down. [Link animation](assets/links.js)
- Keep the poem's words and citation as separate click targets. The words scroll to the collection. The small superscript source marker and the dots share the Wikisource link. [Homepage](index.html)

## Applying the guide

- Reuse `assets/site.css`, `assets/ink.js`, and `assets/links.js` on new pages. Load both scripts with `defer` and use paths relative to the page. [Example setup](notes/ink/index.html)
- Check the page at phone and desktop widths. Verify text wrapping, pointer and keyboard navigation, and reduced-motion behavior.
