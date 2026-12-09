# I ❤️ PETs

A practical guide for privacy engineers, platform engineers, and architects choosing privacy-enhancing technologies for real systems.

[![CI](https://github.com/I-Love-PETs/i-love-pets.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/I-Love-PETs/i-love-pets.github.io/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Site](https://img.shields.io/badge/Site-I%20%E2%9D%A4%EF%B8%8F%20PETs-blue)](https://i-love-pets.github.io/)

## Start Here

- [Choose a PET with PET Compass](https://i-love-pets.github.io/pet-compass/choose-a-pet/)
- [Walk through a decision: cross-bank fraud detection](https://i-love-pets.github.io/worked-decisions/cross-bank-fraud-detection/)
- [Find an open problem in Fix My Itch](https://i-love-pets.github.io/fix-my-itch/)

> **Screenshot coming soon:** a visual walkthrough of the guide will go here.

<!-- Designer follow-up: replace this placeholder with the approved screenshot and descriptive alt text. -->

[Read the I ❤️ PETs field guide](https://i-love-pets.github.io/) or [start with the PET chooser](https://i-love-pets.github.io/pet-compass/choose-a-pet/).

I ❤️ PETs helps privacy engineers, platform engineers, and architects decide which privacy-enhancing technologies fit their system and when to rule them out. Start by deciding what the system may reveal and to whom. Then check the adversary, trust assumptions, leakage, and failure modes before committing to a design.

## What This Project Helps You Answer

- Which PET should I use for this data-sharing or privacy problem?
- What architecture fits the trust boundaries?
- What tradeoffs should I expect across privacy, utility, cost, latency, and complexity?
- What can still go wrong after a PET is deployed?
- What evidence should I collect before committing to a design?

## Main Sections

- **Start Here**: a practical taxonomy of PETs and the problems they solve.
- **PET Compass**: decision matrices and tradeoff guides for choosing a PET.
- **Worked Decisions**: end-to-end PET choices for realistic scenarios.
- **PET Patterns**: reusable implementation patterns with failure modes.
- **PET Architectures**: end-to-end architecture sketches with trust boundaries.
- **Use Cases**: domain-specific guidance for healthcare, finance, advertising, public sector, and AI.
- **Threat Models**: practical adversary models and privacy attack examples.
- **Fix My Itch**: actionable research and engineering problems worth solving.
- **Benchmarks**: ways to measure privacy, utility, cost, latency, and developer effort.
- **Tool Reviews**: evaluations of tools against concrete architectures, threat models, and first benchmarks.
- **Deployments**: lessons from real-world PET deployments.

## Fix My Itch

Fix My Itch is the project's catalog of meaningful open problems. Each problem should explain the pain, why it matters, what is unsolved, plausible directions, difficulty, and who it is good for. The goal is to turn vague "future work" into concrete work someone can start.

## Trust And Currency

Decision support is only useful if readers can see why a claim should be trusted and whether it may be stale. Fast-moving claims about cost, performance, tooling maturity, and production readiness should be dated and backed by evidence wherever possible.

The project uses evidence levels:

- **Measured**: benchmarked with stated workload, environment, and date.
- **Deployment-backed**: supported by a named deployment, postmortem, or case study.
- **Literature-backed**: supported by papers, standards, or technical reports.
- **Expert judgment**: editorial judgment that needs review and may change.
- **Needs evidence**: useful claim, but not yet trustworthy enough for decision support.

See the Project Standards section in the site for the full evidence and review policy.

## Contribute

Contributions should explain decisions, tradeoffs, and failure modes. Prefer practical guidance over link dumping. Every pattern should say when not to use it, every architecture should state a threat model, and every research problem should be actionable.

See [Contributing](CONTRIBUTING.md) for first contributions, evidence expectations, and validation, and our [Code of Conduct](CODE_OF_CONDUCT.md) for community standards.

### Run Locally

Use Python 3.12, matching CI.

```bash
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
mkdocs serve
```

Then open <http://127.0.0.1:8000>.

### Build

```bash
mkdocs build --strict --clean
```

For the complete PR checks, see [Contributing](CONTRIBUTING.md#validate-before-opening-a-pr).

### Deploy

The site is designed for GitHub Pages. The deployment workflow builds the MkDocs site and publishes it through GitHub Actions.

If this guide helped you decide, a ⭐ helps others find it.
