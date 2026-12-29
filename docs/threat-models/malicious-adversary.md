# Malicious Adversary

A malicious adversary may deviate from the protocol, submit malformed inputs, manipulate outputs, or selectively abort.

## Practical Example

A participant in federated learning sends poisoned updates while secure aggregation makes individual update inspection difficult.

## Good Fit

Use this model when parties have competing incentives, financial stakes, or weak governance.

## PET Implications

Prefer malicious-secure protocols, input validation, robust aggregation, audit logs, rate limits, and incident response plans.

## Common Gap

Many prototypes claim privacy against curious parties while product teams assume protection against malicious ones.

## What Changes In The Design

| Design area | Honest-but-curious design | Malicious-adversary review |
| --- | --- | --- |
| Inputs | Well-formed inputs are assumed | Validate format, range, provenance, and replay behavior |
| Participants | Identity is mostly administrative | Authenticate, rate-limit, suspend, and audit participants |
| Computation | Protocol privacy is the main concern | Add robustness, malicious security, or verifiable execution |
| Failure handling | Retry failed runs | Treat aborts, dropouts, and timing as possible signals |
| Operations | Debugging can inspect more artifacts | Debugging paths must not bypass privacy controls |
| Credential issuance | An accepted issuer attests facts correctly | Limit issuer authority by claim, detect mis-issuance, and define key-compromise response |

## Dishonest or compromised issuer

A valid credential signature establishes origin and integrity under the accepted key. It cannot make a false claim true. Decide who may issue each claim, what proofing supports it, and how that authority is removed after compromise.

| Review area | Required decision |
| --- | --- |
| Trust anchor | Which issuer or IACA roots are accepted, for which document types and claims? Do not let a presenter select arbitrary authority. |
| Key compromise or mass mis-issuance | Who suspends trust, distributes updates and decides what happens to previously accepted evidence? |
| Excess collection at issuance | Which source evidence is necessary, who retains it and for how long? Presentation ZK does not erase issuance records. |
| Malicious tagging | Can per-user issuer keys, identifiers or validity fields distinguish holders? |
| Issuer–verifier collusion | Can issuance and presentation logs be joined, including status and refresh traffic? |
| Verifier authorization | Who may request which claims, and what prevents a validly identified verifier from over-asking? |

*(Evidence: Literature-backed for the distinction between verification and trust. Source quality: Primary / official. [VC Data Model 2.0](https://www.w3.org/TR/2025/REC-vc-data-model-2.0-20250515/), Final Recommendation, 15 May 2025, trust model; [HAIP 1.0](https://openid.net/specs/openid4vc-high-assurance-interoperability-profile-1_0-final.html), Final, 24 December 2025, scope assumptions and issuer key resolution. The response checklist is Expert judgment, reviewed 2026-12-18.)*

[OpenID Federation 1.0](https://openid.net/specs/openid-federation-1_0.html), Final, 17 February 2026, specifies trust-chain mechanisms. It is a building block for an ecosystem that adopts it, not automatic proof that an issuer's claims are correct. See [linkability](linkability.md) for tracking through status and metadata.
