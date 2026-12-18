---
description: "Review credential correlation across presentations, colluding parties, issuer logs, and revocation checks."
---

# Linkability and Correlation

Last reviewed: 2026-12-18. Evidence level: Literature-backed for mechanisms; Expert judgment for tests. Source quality: Primary / official. A privacy claim must specify whether the adversary is a verifier, multiple colluding verifiers, an issuer joining their logs, or a network observer.

## Examples

- Two sites compare a reused signed credential, holder public key or status-list index.
- An issuer allocates an unusual signing key or validity window to one holder.
- A status request reaches the issuer just as a user starts an age check.
- A wallet hides its credential signature but reveals a unique account identifier.

The [W3C DI BBS v1.0 CRD §6.2](https://www.w3.org/TR/2026/CRD-vc-di-bbs-20261216/), 16 December 2026, Draft, discusses signature proofs and remaining correlation artifacts. Hiding a signature is only one layer.

## Why Minimal Disclosure Still Needs Correlation Review

Data minimization asks what one presentation reveals. Unlinkability asks what an adversary can infer by joining presentations or issuance records. Define the smallest coalition that defeats the intended protection.

[RFC 9901 §10.1](https://www.rfc-editor.org/rfc/rfc9901.html), Final Proposed Standard, November 2025, distinguishes presentation, verifier–verifier and issuer–verifier unlinkability. Batch issuance can address some verifier correlation under its conditions; it does not stop an issuer recognizing an issued SD-JWT forwarded by a verifier.

A fresh nonce can stop replay while leaving a stable credential visible. A new proof can hide a signature while cookies or disclosed claims identify the user. Keep those controls and claims separate.

## PET Implications

| Goal | Candidate control | Condition or residual exposure |
| --- | --- | --- |
| Minimize disclosed attributes | Selective disclosure or issuer-signed predicate | Disclosed values may still identify a person. |
| Reduce repeated verifier correlation | Distinct batch credentials or a proof hiding reusable artifacts | Distinct keys, non-identifying claims and safe wallet reuse policy are required; assess issuance logs separately. |
| Hide issuer-recognizable signature | Appropriate anonymous-credential or ZK presentation | Review public inputs, issuer-key cohort, status, binding and metadata; do not expose the hidden artifact elsewhere. |
| Reduce website tracking | Separate account, cookie and network controls | Cryptographic credential privacy does not provide anonymous browsing. |

*(Evidence: Expert judgment control selection, 2026-12-18, based on the cited RFC and W3C draft. This table proposes reviews; it is not a measured ranking.)*

## Status checks as a tracking channel

A per-credential live query can tell its recipient when that credential is being used. Shared list distribution changes what the server learns; it does not automatically hide a disclosed status index from verifiers.

| Route | Review |
| --- | --- |
| Shared status list | Retrieve the full applicable list, validate authenticity and freshness, use shared caches where allowed, and avoid per-index fetches. Evaluate list population and issuance patterns rather than assuming a large bitstring means a large real anonymity set. |
| Short-lived credential | Eliminates some live status calls only if the application accepts the remaining validity window. Frequent reissuance can itself be a timing channel; expiry is not immediate revocation. |
| Accumulator non-revocation proof | Can avoid revealing the credential's revocation handle to the verifier in the specified scheme; wallet witness updates, distribution and freshness still need operations. |
| Live individual status query | Treat its visibility as part of the trust model. If issuer ignorance of visits is required, redesign instead of describing this as private. |

Mechanism evidence: [Bitstring Status List 1.0](https://www.w3.org/TR/2025/REC-vc-bitstring-status-list-20250515/), Final Recommendation, 15 May 2025, privacy and herd-privacy considerations; [Token Status List -22](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-status-list-22), Draft, 15 December 2026, privacy considerations; [AnonCreds v1.0](https://anoncreds.github.io/anoncreds-spec/), Draft checked 18 December 2026, non-revocation proof and revocation registry sections. The two status-list specifications are different formats; do not interchange them by name.

Caching creates a privacy/freshness tradeoff. Set maximum age and outage behavior explicitly. Do not silently accept revoked credentials to keep an unlinkability promise.

## Practical Tests

Use synthetic credentials and mock issuers only.

| Observation | Test |
| --- | --- |
| Two verifiers' transcripts | Present one credential repeatedly, then distinct batch credentials; compare bytes, public keys, indices and time fields. |
| Issuer plus verifier logs | Join issued objects and presentation records; test whether batch issuance actually meets the claimed adversary. |
| Status traffic | Trace request destination, URL, timing, cache misses and refreshes during presentations. |
| Small cohorts | Issue through one uncommon key and a rare validity window; document how many holders could share that profile. |
| Adaptive requests | Ask a sequence of age thresholds and overlapping claim combinations; check wallet refusal and cumulative disclosure. |
| Failure behavior | Trigger offline status, batch exhaustion and unsupported proof systems; verify that fallback is visible and policy-controlled. |

Finding no identical bytes is not a proof of unlinkability. Establish the cryptographic argument separately and test the whole application for correlation handles.

## Selected References

- [RFC 9901](https://www.rfc-editor.org/rfc/rfc9901.html), Final, November 2025, §10.1.
- [W3C DI BBS](https://www.w3.org/TR/2026/CRD-vc-di-bbs-20261216/), Draft, 16 December 2026, §6.2.
- [Bitstring Status List](https://www.w3.org/TR/2025/REC-vc-bitstring-status-list-20250515/), Final, 15 May 2025.
- [Token Status List](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-status-list-22), Draft, 15 December 2026.
- [AnonCreds](https://anoncreds.github.io/anoncreds-spec/), v1.0 Draft, checked 18 December 2026.

For related failures, see [collusion](collusion.md), [malicious adversary](malicious-adversary.md) and [side channels](side-channels.md).
