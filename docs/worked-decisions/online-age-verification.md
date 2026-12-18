---
description: "Choose a minimal age-threshold presentation while testing issuer trust, correlation, fallback behavior, device cost, and accessibility."
---

# Worked Decision: Online Age Verification

--8<-- "decision-guidance.md"

!!! info "Review status"
    Last reviewed: 2026-12-18
    Evidence level: Expert judgment
    Snapshot scope: Synthetic design exercise, not a measured deployment or legal assessment. Mechanism claims below are Literature-backed, Primary / official unless otherwise labeled.

## 1. Decision Context

An age-restricted website needs evidence that a visitor meets its approved 18+ rule. This example assumes the policy owner has already established the need for that check and a route for users who lack a compatible phone or credential.

| Dimension | Position |
| --- | --- |
| Data | Age evidence and issuer-signed threshold attestation in the user's wallet. No ID image or birth date sent to the site. |
| Parties | User/wallet, authorized proof-of-age issuer, website/verifier, trust and software operators. |
| Protected asset | Unneeded identity attributes and visits that could be joined through credential artifacts. |
| Allowed output | The approved threshold result, issuer authority and freshness evidence needed for the current transaction. |
| Constraints | No per-credential issuer callback at presentation; no reusable holder identifier exposed to sites; explicit policy for unsupported devices and proof systems. |
| Success | Correct threshold decisions with minimum disclosure, no stable presentation handle within the specified protocol threat model, and acceptable measured completion and accessibility. |

The [EU AV Profile](https://docs.ageverification.dev/av-doc-technical-specification/docs/annexes/annex-A/annex-A-av-profile/), evolving Draft, is the technical reference. Snapshot: source-file commit [014dc2fd](https://github.com/eu-digital-identity-wallet/av-doc-technical-specification/blob/014dc2fd0f9332eeabe1eef70d234ed2aef20fd7/docs/annexes/annex-A/annex-A-av-profile.md), 1 September 2026; portal checked 18 December. Its age-attribute table limits the attestation to age attributes.

[ISO/IEC 27566-1:2025](https://www.iso.org/standard/88143.html), edition 1, December 2025, Final published framework, is scope context only. Source quality: Primary / official (abstract only). The catalogue supports describing an age-assurance framework, not claiming this example conforms to all its clauses.

!!! note "State the released fact"
    The site intentionally learns eligibility. ZK can hide the credential used to establish it; it cannot make the eligibility decision itself secret from that site.

## 2. Candidate PETs

| Candidate | Trust and what is learned | Fit for this scenario |
| --- | --- | --- |
| Issuer-signed threshold, plain mdoc or SD-JWT VC | Issuer is trusted for the age fact. The site gets less than a full ID, but stable presentation material can remain. | Minimal disclosure baseline; insufficient alone for issuer–verifier collusion resistance. |
| ZK presentation of signed mdoc threshold | Issuer remains trusted for the fact; a proof hides the signed attestation under its security model. Public inputs and metadata remain. | First candidate where the required profile, devices and reviewed circuit interoperate. |
| Batch single-use credentials | Distinct credentials reduce some verifier correlation if keys, time fields and reuse are controlled. Issuer records remain a collusion concern. | Conditional fallback for a weaker, explicitly accepted threat model. |
| BBS-style derived proof | Requires compatible issuance, wallet and verifier machinery; disclosed claims and metadata still need minimization. | Alternative for an ecosystem built for it; not a drop-in mdoc replacement. |
| Age estimation | Estimates an attribute from evidence rather than verifying this issuer's threshold claim. | Different accuracy and collection model; no accuracy ranking is assumed here. |

These are editorial fit judgments about credential mechanisms and ZK framing; they do not supply measured device results. See the [PET patterns index](../pet-patterns/index.md) for reusable pattern guidance.

## 3. Rejected Options

| Option | Why rejected for the stated requirements |
| --- | --- |
| Upload a full ID and selfie to the site | Gives the site substantially more information than the allowed threshold. |
| Selectively disclose birth date | A smaller document can still disclose too much; the site needs a threshold result. |
| Intermediary that sees identity and destination | Adds a party able to join visits unless a specified design and controls prevent it. No generic “double-blind” claim is accepted. |
| Plain presentation labeled unlinkable because a nonce changes | Freshness does not remove stable credential material. |
| BBS as an automatic primary choice | The chosen scenario starts with an mdoc ecosystem; adopting different issuance and binding requires compatibility evidence. Draft status is another review input, not evidence that BBS cannot work. |
| Silent fallback from ZK to plain presentation | Changes the privacy property without an explicit decision. |
| Arbitrary threshold queries | A sequence of predicates can narrow a person's age beyond the permitted fact. |

## 4. Final Recommendation

Start with an authorized issuer's threshold Boolean. Use a reviewed ZK presentation over that attestation when resistance to correlation through reusable credential artifacts is required. Keep issuer-key cohort, validity windows, status, request metadata and website tracking in scope.

For the checked EU profile, use its Digital Credentials API ZK route and its specified system and circuit. The profile identifies longfellow-libzk-v1. Its OpenID4VP transport carries the plain-mdoc fallback in this version; it does not provide the profile's ZK route. Do not infer interoperability from a shared library name.

*(Evidence: Literature-backed. Source quality: Primary / official. [AV Profile §§A.6–A.8](https://docs.ageverification.dev/av-doc-technical-specification/docs/annexes/annex-A/annex-A-av-profile/), evolving Draft, source snapshot above. This supports the profile behavior, not a universal statement about every OpenID4VP extension.)*

Prefer short validity where the application accepts the remaining compromise window. If status is required, design shared retrieval and freshness without a per-credential callback. Short validity and batch issuance are editorial options, not claims that they replace every revocation requirement.

If ZK fails the device budget, batch issuance is an option only when the weaker issuer-collusion property is acceptable. If issuer–verifier unlinkability is mandatory and no compatible proof route works, the batch fallback does not meet the requirement: provide a separately reviewed path or refuse that route.

!!! warning "Check downgrade behavior"
    Unsupported transport, exhausted batches, offline status and obsolete circuits must produce an explicit policy result. Do not let compatibility negotiation silently waive the privacy requirement.

## 5. Threat Model

| Party or surface | Review |
| --- | --- |
| Colluding verifiers | Compare transcripts, holder keys, status indices and disclosed claims. Fresh proofs do not hide identifying public values. |
| Issuer plus verifier | The issuer knows issuance evidence; hide issuer-recognizable presentation material and inspect refresh/status traffic. |
| Dishonest issuer | A proof can validate an issuer's false assertion. Limit authority and define compromise response. |
| Credential lending | Device binding helps resist copying; it does not establish who physically operates the phone. |
| Malicious verifier | Wallet permits only the approved threshold and rejects excess claims or adaptive thresholds. |
| Endpoint or network observer | Compromised wallets, cookies, accounts, browser fingerprints and IP metadata remain outside the credential proof's privacy claim. |

See [collusion review](../threat-models/collusion.md) and [malicious-adversary review](../threat-models/malicious-adversary.md) for the correlation and issuer-trust questions above.

## 6. What To Measure

Use synthetic credentials, generated mock issuer identities and controlled test keys only.

| Question | Measurement | Current evidence |
| --- | --- | --- |
| Correctness | Positive/negative threshold, expiry, clock skew, signature, document-type and replay tests; define age/calendar semantics exactly. | Needs evidence for the selected deployment. |
| Mobile proving | Cold/warm p50/p95/p99 time, peak memory, battery impact, thermal behavior and completion failures on minimum supported devices. | Needs evidence; no numbers asserted. |
| Verification | Proof size, CPU, request parsing, load behavior and denial-of-service limits. | Needs evidence. |
| Correlation | Two-verifier and issuer–verifier joins; enumerate stable artifacts, rare key cohorts and distinctive timestamps. | Needs evidence; transcript tests supplement a security argument. |
| Status | Trace destinations and timing under cache misses, refresh and outage. | Needs evidence. |
| Accessibility | Completion, rejection, recovery and fallback rates by device and assistive workflow. | Needs evidence. |
| Operations | Key/circuit update and emergency distrust rehearsal; license/dependency review; staff effort. | Needs evidence. |

The proof checks a defined relation; it is not an age estimator with a tunable numerical error. Input proofing errors and ambiguous calendar/threshold rules still affect correctness. Do not count a successful benchmark as evidence about real-world identity accuracy.

## 7. What Would Change The Decision

| Tripwire | New direction |
| --- | --- |
| Proof generation misses the agreed device budget | Optimize or offer a separately approved route; batch credentials only if their weaker issuer-collusion protection is acceptable. |
| BBS issuance and device binding interoperate in the target ecosystem with reviewed versions | Benchmark that route against the same adversary and task. |
| The legal/business process requires identity logging | Reframe the allowed output and privacy claim; this minimal threshold design no longer describes it. |
| The issuer or circuit version is compromised | Suspend affected acceptance and apply the documented recovery policy. |
| Distinctive public values or website identifiers make visits linkable | Remove those handles or narrow the claim before launch. |
| Users cannot complete the wallet flow accessibly | Redesign the service and fallback, then reassess minimization and assurance. |

*(Recommendation and change conditions: Expert judgment, 2026-12-18.)*
