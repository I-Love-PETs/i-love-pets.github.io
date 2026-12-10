---
title: "Contributing"
---

# Contributing

Contributions should make the guide more useful for decisions. Prefer a small, specific improvement over a broad shallow page.

## Pick up an open issue

Browse the [open good first issues](https://github.com/I-Love-PETs/i-love-pets.github.io/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22)
for a scoped first contribution. Read the issue's scope and acceptance criteria
before starting. For a small first contribution, correct unclear wording, repair
a broken link, or source a claim marked **Needs evidence**. The labelled list may
be empty; the small fixes above are still welcome.

## Before You Add A Page

- Check whether an existing page should be improved instead.
- Identify the primary reader and decision.
- Name the threat model or explain why the page is not making a privacy claim.
- Include at least one decision table, worked example, failure mode, checklist, concrete research problem, or tradeoff matrix.
- Run `mkdocs build`.

## General Review Checklist

- Does this help someone choose, design, evaluate, or debug a PET?
- Does it state assumptions and threat model?
- Does it include when not to use the approach?
- Does it name failure modes?
- Does it avoid pretending the PET solves everything?
- Does it link to related pages only when the link adds context?
- Are claims sourced, measured, or labeled as expert judgment?

## Pattern Page Checklist

- Does it say when NOT to use the pattern?
- Does it state a threat model?
- Does it explain failure modes?
- Does it avoid pretending the PET solves everything?
- Does it include evaluation criteria?

## Architecture Page Checklist

- Are actors named?
- Are trust boundaries explicit?
- Are data flows clear?
- Are assumptions listed?
- Are operational risks included?

## Fix My Itch Checklist

- Is the problem concrete?
- Is the current workaround described?
- Is success measurable?
- Is there a possible first contribution?
- Is the difficulty level clear?

## Deployment Checklist

- Is deployment maturity clear?
- Are claims sourced?
- Are limitations included?
- Is this a real deployment or only a proposed use case?

## Templates

Use the templates in this section for new patterns, use cases, architectures, Fix My Itch problems, and tool reviews:

- [Pattern template](pattern-template.md)
- [Use case template](use-case-template.md)
- [Architecture template](architecture-template.md)
- [Fix My Itch template](fix-my-itch-template.md)
- [Tool review template](tool-template.md)

## v1.0 review gates

Use the [pattern](pattern-template.md), [architecture](architecture-template.md),
[tool](tool-template.md), or [use-case](use-case-template.md) template. Pattern and
architecture pages require all six Decision framing fields, Does not protect,
and Failure modes sections. Tool reviews and use cases keep the limits sections
from their own templates: Protected Assets, Threat Model Support, When Not To Use,
and Failure Modes for tool reviews; Failure Modes for use cases. Use the existing
[evidence labels](../project-standards/evidence-policy.md) for all page types.

Run the commands in the repository’s
[CONTRIBUTING.md](https://github.com/I-Love-PETs/i-love-pets.github.io/blob/main/CONTRIBUTING.md)
and record the [release-readiness review](../project-standards/version-history.md#v10-release-readiness-checks)
for changes to navigation, styling, metadata, or diagrams.
