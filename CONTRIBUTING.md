# Contributing

I ❤️ PETs is a practical field guide, not an awesome list.

## Your first contribution

For a small first contribution, correct unclear wording, repair a broken link, or source a claim marked **Needs evidence**. You can also look for an issue labelled [good first issue](https://github.com/I-Love-PETs/i-love-pets.github.io/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22). The labelled list may be empty; the small fixes above are still welcome. Use the [issue forms](https://github.com/I-Love-PETs/i-love-pets.github.io/issues/new/choose) to describe your proposal, then open a focused PR and run the checks below. Follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Contribution Principles

- Prefer explanation over link dumping.
- Every pattern must explain when not to use it.
- Every architecture must state a threat model.
- Every research problem must be actionable.
- Avoid hype.
- Prefer evidence and tradeoffs.
- Date claims that may become stale.
- Mark unsourced tradeoff claims as expert judgment or needs evidence.

## What Makes A Good Contribution

A good contribution helps someone make a decision. It states the problem, assumptions, tradeoffs, failure modes, and next step.

The primary reader is a privacy engineer, platform engineer, or architect scoping a PET-based system. Write for someone who must decide what to shortlist, what to measure, and what could break.

## Evidence Expectations

Claims about cost, latency, maturity, deployment readiness, security properties, or tooling quality should include an evidence level:

- **Measured**: benchmarked with workload, environment, and date.
- **Deployment-backed**: supported by a named deployment, postmortem, or case study.
- **Literature-backed**: supported by papers, standards, or technical reports.
- **Expert judgment**: editorial judgment that should be reviewed.
- **Needs evidence**: useful but not yet decision-grade.

Fast-moving pages should include a last-reviewed date and should avoid timeless wording for snapshot claims.

## Local Development

Use Python 3.12, matching CI.

```bash
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
mkdocs serve
```

## Validate Before Opening A PR

Run the same checks CI runs on every pull request and before deployment:

```bash
pip install -r requirements.txt
pymarkdown --disable-rules '*' --enable-rules MD010,MD040,MD047 scan -r docs README.md CONTRIBUTING.md CODE_OF_CONDUCT.md
python3 -m unittest discover -s tests
python3 scripts/check_internal_links.py
python3 scripts/check_nav_coverage.py
mkdocs build --strict --clean
python3 scripts/check_rendered_shortcodes.py
python3 scripts/check_site.py
python3 scripts/check_release.py
```

The Markdown check requires language tags on fenced code (MD040), forbids hard tabs (MD010), and requires a final newline (MD047). Other style rules remain off to preserve the guide's tables, Material admonitions, and existing formatting. MkDocs validates rendered Markdown links and anchors; the built-site check also catches missing local assets and broken 404 recovery links.

`requirements.txt` pins the Python 3.12 build and validation environment, including transitive dependencies. Update pins together in an isolated environment and rerun the checks above before opening a dependency PR.

MkDocs core generates `sitemap.xml` and `sitemap.xml.gz` from `site_url`; no sitemap plugin is needed. `docs/robots.txt` must point to that canonical sitemap. The error-page hook renders `docs/404.md` through `overrides/404.html` so GitHub Pages receives a root-aware, non-indexed `404.html`. It is intentionally absent from normal navigation and the sitemap. If the site URL changes, update the absolute recovery links in `docs/404.md` too.

Mermaid uses the configured SuperFences renderer. `overrides/main.html` loads the
pinned Mermaid script only when rendered page content contains a Mermaid fence,
before Material initializes diagrams. Do not also add a global script or a Mermaid
plugin. Material’s fallback loader would otherwise fetch a different major version.
Check every diagram in a browser after changing the theme or renderer.

## Page-view analytics setup

GoatCounter is disabled until `extra.goatcounter_endpoint` in `mkdocs.yml` is set.
Sri must create the account at <https://www.goatcounter.com/signup> and supply the
public counting URL from the site's settings, in the form
`https://<site-code>.goatcounter.com/count`. This is a public URL, not an API key;
do not add account credentials or API tokens to the repository.

After the URL is supplied, update that one setting on the analytics branch and
rerun the checks above. Push, merge, and deployment still need Sri's approval for
this task. Setting the value back to `""` removes the analytics snippet on the
next build.

The template loads GoatCounter asynchronously only when the browser's origin
matches `site_url`. Local and preview origins do not load the third-party script
or send page views. Each full page navigation counts once; Material instant
navigation is not enabled. The integration disables event tracking and sends only
the pathname as the page path, leaving out query strings and fragments.

To verify locally, build once with the setting empty and once with a temporary
example counting URL, then inspect the home page and a nested page for the
conditional loader. Keep example URLs out of commits. A local browser should make
no requests to `gc.zgo.at` or `*.goatcounter.com`, even with a URL configured.
After Sri approves the merge and deployment, open two live pages with the network
panel visible: each should send one page-view request to the configured endpoint.
Confirm both paths appear in the GoatCounter dashboard. Ad blockers can prevent
these requests, so use a browser profile that allows GoatCounter for this check.
Local checks cannot confirm dashboard receipt before an account exists.

See GoatCounter's [setup guide](https://www.goatcounter.com/help/start) and
[JavaScript API](https://www.goatcounter.com/help/js) for script settings.

## v1.0 content and browser review

Pattern and architecture pages require all six Decision framing fields, plus
explicit Does not protect and Failure modes sections. Tool reviews and use cases
keep the limits sections from their own templates: Protected Assets, Threat Model
Support, When Not To Use, and Failure Modes for tool reviews; Failure Modes for
use cases. Link terminology to stable glossary anchors and cite decision-critical
claims near the claim.

Shared editorial review text lives in `includes/decision-guidance.md`, outside
`docs/`, and is expanded by the already-supported Snippets extension. Its links
are relative to the docs root, so the include works at any page depth. Keep keys, thresholds, hardware,
privacy units, and other page-specific assumptions local. Missing includes fail
the strict build. The source-link checker covers page-local links; the strict
build and built-site checker also validate expanded include links.

The Material override emits text-based OpenGraph and Twitter summary metadata.
Author a `description` in front matter for important landing and decision pages;
other pages fall back to the site description. No social-image generation service
or additional plugin is required.

Before release, review mobile (390 px) and desktop (1440 px), light and dark mode,
keyboard navigation and focus, table overflow, and all Mermaid diagrams. Record
results and browser limitations in the PR. The automated release validator checks
content structure and rendered publishing artifacts, not visual usability.
