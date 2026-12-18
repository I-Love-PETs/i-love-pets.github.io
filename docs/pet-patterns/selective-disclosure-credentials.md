---
description: "Compare SD-JWT VC, ISO mdoc and BBS-style presentations by disclosure, linkability, issuer trust, predicates, and wallet operations."
---

# Selective-Disclosure Credentials

## Decision framing

| Field | Scope |
| --- | --- |
| Protected asset | Undisclosed credential attributes and, where supported under stated conditions, the holder's presentation history. |
| Adversary | Curious or colluding verifiers, an issuer joining logs with a verifier, and an attacker copying credentials. Trust the issuer only for authorized claims. |
| Allowed output | The minimum approved claims, authenticity evidence and request-bound holder-control evidence, to the requesting verifier, once per authorized transaction. |
| Leakage surface | Reused signatures, digests, holder keys, status indices, issuer keys, disclosed values, timestamps, device metadata, logs and network observations. |
| Assumptions | Accepted issuer trust anchors, accurate issuance, protected holder secrets, correct request validation, compatible wallet/verifier profiles and enforceable disclosure policy. |
| Non-goals | Establishing identity at issuance, preventing over-asking without wallet policy, anonymous network use, or unlinkability merely because some fields are hidden. |

## Evidence and review

Last reviewed: 2026-12-18. Evidence level: Literature-backed for mechanisms; Expert judgment for selection and tests. Source quality: Primary / official unless otherwise labeled. Standards status is separate from implementation maturity.

| Source | Checked version and status |
| --- | --- |
| [SD-JWT](https://www.rfc-editor.org/rfc/rfc9901.html) | RFC 9901, November 2025, Final Proposed Standard. |
| [SD-JWT VC](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-sd-jwt-vc-28) | -28, 30 November 2026, Draft in RFC Editor queue; not yet an RFC. |
| [BBS signature scheme](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-bbs-signatures-16) | -16, 15 December 2026, Draft. |
| [W3C DI BBS](https://www.w3.org/TR/2026/CRD-vc-di-bbs-20261216/) | v1.0 Candidate Recommendation Draft, 16 December 2026; not a Recommendation. |
| [HAIP](https://openid.net/specs/openid4vc-high-assurance-interoperability-profile-1_0-final.html) | 1.0 Final, 24 December 2025; a profile, not a guarantee about every wallet. |

[ISO/IEC 18013-5:2021](https://www.iso.org/standard/69084.html), edition 1, September 2021, and [ISO/IEC TS 18013-7:2025](https://www.iso.org/standard/91154.html), edition 2, May 2025, are published (Final for this guide). Primary / official (abstract only): the free catalogues establish scope and edition; the second edition of 18013-5 remains a draft in the checked catalogue. Technical mdoc comparisons below use free RFC and HAIP text, not an inference from purchased ISO clauses.

## Motivating Example

A venue needs an issuer's age-threshold claim. The wallet should present that claim without name, address or birth date. Decide separately whether repeat visits may be correlated and whether an issuer may learn which venue was visited.

## Problem

Authenticity, minimal disclosure, holder binding and unlinkability are four different requirements. A credential format may meet the first two while exposing a stable signature or public key.

## When To Use

- An accepted issuer already attests the relevant claim.
- A wallet can enforce the requested claim set and authenticate the current request.
- The ecosystem agrees on format, claim semantics, trust and freshness.

## When Not To Use

- The verifier requires the entire document: selective disclosure adds no minimization at that boundary.
- Issuers are not accountable for the underlying fact.
- An unlinkability requirement is being met only by hiding name or refreshing the challenge.
- The product promises that key possession proves who is currently holding the phone.

## Architecture

Issuer → wallet → verifier describes the roles, not a requirement for the issuer to be online at presentation. Configure accepted issuers and claim types before accepting a credential. Use [OpenID4VP 1.0](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html), Final, 9 July 2025, or a specified compatible presentation profile; a transport does not give every credential format the same privacy properties.

At presentation the wallet validates the request, obtains meaningful user approval, selects minimal evidence and binds it to the transaction. The verifier checks signature/proof, issuer authority, request binding, validity and required status. Store only the permitted decision record.

## Threat Model

Record whether the issuer sees issuance identity, whether verifiers share presentations, whether device-key evidence is public, and what status service sees. Challenge freshness addresses replay; hiding reusable identifiers addresses a different threat.

## Privacy Properties

| Dimension | SD-JWT VC | ISO mdoc | BBS-style DI presentation |
| --- | --- | --- | --- |
| Disclosure mechanism | Salted claim digests in an issuer-signed object. | Authenticated selected elements; see free RFC/HAIP descriptions. | Derived proof over selected signed messages. |
| Repeated presentation | Reusing the credential can expose a stable signed object. | Salted-hash disclosure has the same correlation limitation. | Signature proof is randomized; disclosed identifying claims and metadata can still link. |
| Issuer–verifier collusion | Ordinary presentation can be recognized by the issuer; batch issuance does not solve this. | Do not assume plain mdoc hides issuer-recognizable evidence. | Review proof options, identifiers and issuer-key cohort as well as the signature proof. |
| Threshold predicate | Use an issuer-signed Boolean, or a separately specified ZK layer. | Use an issuer-signed age element, or a separately specified ZK layer. | Selective disclosure is not a general range-proof interface; require a specified predicate extension or signed Boolean. |
| Hardware fit | Evaluate the selected binding key and wallet API. | ECDSA device-key compatibility motivates ZK wrapping of existing credentials. | Pairing-based credential machinery changes integration; verify actual device support. |
| Interoperability | Pin SD-JWT VC draft and presentation profile. | Pin ISO edition and ecosystem profile; HAIP covers mdoc and SD-JWT VC. | Pin both CFRG and W3C drafts; do not assume HAIP includes BBS. |

Mechanism and correlation evidence: [RFC 9901 §10.1](https://www.rfc-editor.org/rfc/rfc9901.html); [DI BBS §6.2](https://www.w3.org/TR/2026/CRD-vc-di-bbs-20261216/); [HAIP scope](https://openid.net/specs/openid4vc-high-assurance-interoperability-profile-1_0-final.html). Hardware integration context: Frigo and shelat, [Anonymous Credentials from ECDSA](https://doi.org/10.62056/a3qjmpgxq), Final peer-reviewed IACR CiC 3(1), 4 May 2026. That paper motivates ECDSA compatibility; it is not a census of current secure elements.

Use batch credentials only with distinct keys and salts, non-distinctive time fields, no identifying claims and a wallet policy preventing reuse. The protection is against the specified presentation/verifier correlation; issuer collusion and issuance metadata need a separate assessment.

## Does not protect

- A dishonest issuer can attest a false claim.
- A valid Boolean is still a released fact; repeated threshold requests can narrow age.
- A rare attribute combination or tiny issuer cohort can identify a holder.
- Cookies, accounts, IP addresses and support logs can connect otherwise distinct presentations.
- Binding to a secret cannot prevent all voluntary lending or remote assistance.

These are reasons to limit requests and retention, not to claim that every format has equal risk.

## Tools And Building Blocks

Reuse format libraries and profile conformance suites. For proof-based presentations, compare the [ZK definition](../start-here/glossary.md#zero-knowledge-proof) with native anonymous-credential systems. [AnonCreds v1.0 Draft](https://anoncreds.github.io/anoncreds-spec/), checked 18 December 2026, describes CL-based presentation and accumulator non-revocation proofs; it brings a separate issuance and revocation ecosystem.

## Operational Complexity

| Responsibility | Review before adopting |
| --- | --- |
| Issuance | Proofing, eligibility semantics, authorized issuer list, key rotation, compromise response. |
| Wallet | Key recovery, consent, rejected requests, batch exhaustion and safe fallback. |
| Status | Shared list retrieval, cache freshness, index exposure and outage policy. |
| Maintenance and licensing | Audit the exact library version and transitive licenses; a final format does not settle implementation licensing or support. |
| Accuracy | Validate source evidence and threshold semantics; signature validity does not measure proofing accuracy. |

## Cost Drivers

Measure issuance load, wallet storage for batches, mobile proving work, verification CPU, trust/status distribution and support effort. Do not infer throughput or failure rates from format names.

## Failure modes

- The request asks for birth date when a threshold claim suffices.
- A shared holder key, credential ID or status index defeats a correlation claim.
- Fallback silently changes from proof-based to plain presentation.
- A stale status cache or unknown issuer is accepted.
- A device migration loses credentials or exposes binding secrets.

## Evaluation Checklist

- Test the exact wallet/verifier/profile combination, including unsupported formats.
- Compare two verifiers' synthetic transcripts and issuer records; inventory equality handles.
- Test repeated use, time fields, key reuse, batch depletion, refresh and recovery.
- Trace all issuer/status traffic during presentation.
- Test threshold boundaries, expiry, clock skew, replay and malformed documents.
- Measure completion and accessibility by device class; publish no universal speed claim without results.

## Open Research Problems

- Private, fresh status checking without distinctive retrieval behavior.
- Wallet explanations of when a fallback weakens correlation protection.
- Reproducible cross-format comparisons with the same trust model and task.

## Related Pages

- [Credential vocabulary](../start-here/glossary.md)
- [ZK definition](../start-here/glossary.md#zero-knowledge-proof)
- [Collusion](../threat-models/collusion.md)
- [Evidence policy](../project-standards/evidence-policy.md)
