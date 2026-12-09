## What changed and why

Describe the reader’s problem and how this change helps them decide. Link any related issue.

## Evidence and content review

Mark items that apply; explain any that do not apply.

- [ ] Decision-critical claims cite sources and their limits near the claim.
- [ ] Claims use the existing evidence levels: Measured, Deployment-backed, Literature-backed, Expert judgment, or Needs evidence.
- [ ] Fast-moving claims are dated; affected pages have a last-reviewed date and review scope.
- [ ] Patterns explain when not to use them; architectures state a threat model.
- [ ] Pattern and architecture changes include all six Decision framing fields, Does not protect, and Failure modes.
- [ ] Tool reviews and use cases retain the limits sections in their matching templates.
- [ ] Protected assets, adversaries, allowed outputs, trust assumptions, leakage, and failure modes are explicit where relevant.
- [ ] Research problems are actionable, cite prior work, and define measurable progress and a possible first contribution.
- [ ] Terminology links to stable glossary anchors; the change follows [CONTRIBUTING.md](https://github.com/I-Love-PETs/i-love-pets.github.io/blob/main/CONTRIBUTING.md).

## Validation

Use Python 3.12. Run every command in CONTRIBUTING.md → Validate Before Opening A PR:

```bash
pip install -r requirements.txt
pymarkdown --disable-rules '*' --enable-rules MD010,MD040,MD047 scan -r docs README.md CONTRIBUTING.md
python3 -m unittest discover -s tests
python3 scripts/check_internal_links.py
python3 scripts/check_nav_coverage.py
mkdocs build --strict --clean
python3 scripts/check_rendered_shortcodes.py
python3 scripts/check_site.py
python3 scripts/check_release.py
```

- [ ] All commands above pass. Record results or any environment limitations below.
- [ ] Navigation, empty pages, and affected Mermaid diagrams have been checked where relevant.
- [ ] For release or visual changes: review mobile (390 px), desktop (1440 px), light/dark mode, keyboard navigation and focus, table overflow, and Mermaid diagrams. Record results and browser limitations.

Validation results:

## Items for maintainer review

List unresolved editorial decisions or follow-ups, if any.
