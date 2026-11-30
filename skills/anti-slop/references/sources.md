# Sources and attribution

The catalogs in this skill are written in our own words. Where an entry follows a source closely, the source is listed here. Rule names and ideas are not copyrightable, but we credit them anyway because they shaped the catalog.

## Adapted sources

### Impeccable, by Paul Bakaus

- Repository: https://github.com/pbakaus/impeccable · site: https://impeccable.style (anti-pattern gallery at https://impeccable.style/slop).
- Licence: Apache License 2.0, copyright 2025 Paul Bakaus. A copy of the licence is in `LICENSE` and the attribution is in `NOTICE`.
- What we adapted (reworded, with our own thresholds and examples, and merged with other rules):
  - Design: side-stripe border (D-03), nested cards (D-02), glassmorphism (D-07), hard offset shadow (D-08), eyebrows and tracked uppercase labels (D-12, D-13), monospace as costume (D-16), AI palette gradients and gradient text (D-20, D-21), dark glow (D-22), cream default (D-24), grey on colour (D-26), identical card grid (D-34), hero metric (D-35), everything centred (D-32), icon in a tinted circle (D-46), bounce and elastic easing (D-51), animating layout properties (D-53), modal by default (D-55), the cramped/flat-hierarchy family (D-30, D-37).
  - Workflow: the idea of a review pass with severity levels before delivery and of a static detector that flags patterns by rule ID.
- Changes: new IDs, new wording, merged and split rules, added exceptions and detection rules for Tailwind and plain CSS. No Impeccable files are copied.

### Anthropic frontend-design skill

- https://github.com/anthropics/skills (skills/frontend-design). Licence: Apache License 2.0, copyright Anthropic.
- Adapted ideas: structural devices must encode information (D-48), template chrome such as tracked eyebrows and mono labels (D-12, D-16), the recognisable "AI design" clusters behind D-24 and D-42, entrance animation on every section and hover on every card (D-50, D-57), "spend boldness in one place".

### Anthropic cookbook: prompting for frontend aesthetics

- https://github.com/anthropics/claude-cookbooks · article "Prompting for frontend aesthetics". Licence: MIT, copyright Anthropic.
- Adapted ideas: default fonts and purple gradients as signals of generated design (D-10, D-20), commit to one direction instead of averaging.

### Wikipedia: Signs of AI writing

- https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing. Licence: CC BY-SA 4.0.
- Used as background for the English catalog and several general rules: vocabulary by period (EN-01), significance inflation (EN-05), vague attribution (EN-06), copula avoidance (W-42), negative parallelism (W-13), participle tails (W-43), rule of three (W-16), formatting tells (W-14, W-37), chatbot residue (W-44). Everything is reformulated. No sentences or lists are copied, so the share-alike clause does not apply to this skill.

### stop-slop, by Hardik Pandya

- https://github.com/hardikpandya/stop-slop. Licence: MIT, copyright 2025 Hardik Pandya.
- Adapted ideas: throat-clearing openers (EN-03), intensifier adverbs (EN-04), punchline closers (W-17).

### humanizer, by Siqi Chen

- https://github.com/blader/humanizer. Licence: MIT, copyright 2025 Siqi Chen.
- Adapted ideas: grouping AI-writing tells into content, language, style and communication patterns, and the instruction to rewrite rather than only list problems.

### unslop-ui, by Felipe Basurto

- https://github.com/felipebasurto/unslop-ui. Licence: MIT, copyright 2026 Felipe Basurto.
- Adapted ideas: chart chrome, direct labels instead of legends and chart titles that name the chart type (D-61, D-62), the real-state test for badges, status dots and "Live" labels (D-47, D-48, D-54), side stripes drawn with inset shadows or pseudo-elements (D-03), arrows after link labels (D-45), count-up numbers and the cleanup after removing an animation (D-50), one quantity repeated inside a KPI tile (D-35), off-grid spacing and one-off alignment nudges (D-41, D-33), extra-heavy weights (D-15), placeholders that repeat the label (C-06), and the editing guardrails and `## Off` / `## Keep` sections in `SKILL.md`.
- unslop-ui credits its writing list to the unslop skill in Lauren Tan's pstack (MIT) and its motion checks to remove-animations by Emil Kowalski and its alignment rule to gridlines by pritamux (MIT). Synonym cycling (W-45) traces back to that writing list.

### antislop, by Miqdad Badjuber

- https://github.com/miqdadbadjuber/anti-slop. Licence: MIT, copyright 2026 Miqdad Badjuber.
- Adapted ideas: colon-reveal headings (W-31), hidden actors and products given a mind (W-08), anaphora stacks and one-sentence posts (W-03), the two-sentence straw man (W-13), coaching lines and send-offs (W-17), escalation tails (W-26), reflexive concession (W-28), capitals as emphasis (W-37), staged openers (EN-03), English bureaucratic verbs and padded phrases (EN-11), empty and loading states (EN-09), guessed facts and unbacked deltas (C-01), the audience sweep (C-03), the pill eyebrow (D-12), bento and template pricing (D-34), the fake terminal (D-49), AI glyph icons (D-45), dead controls (D-60) and charts without a question (D-62), plus several word lists in `writing-en.md`.
- None of the reference files that repository marks as adapted from addyosmani/web-quality-skills were used.

## Language references

- Catalan: Institut d'Estudis Catalans (https://www.iec.cat), Optimot (https://aplicacions.llengua.gencat.cat/llc/AppJava/index.html), ésAdir (https://esadir.cat).
- Spanish: Real Academia Española and the Diccionario panhispánico de dudas (https://www.rae.es), FundéuRAE (https://www.fundeu.es).

No public catalog of AI-writing tells exists for Catalan or Spanish. The CA-xx and ES-xx entries come from observed corrections of generated text and from the usage references above.

## Other influences

- Public anti-slop design checklists consulted for coverage: impeccable.style/slop and essays on generic AI design from design studios. No text from them is reused.
- Nielsen's usability heuristics, Bringhurst's *The Elements of Typographic Style* and WCAG 2.2 for the baseline checks in D-11, D-18, D-26 and D-60.
