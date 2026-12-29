---
description: "Confidential Inference: protected assets, adversaries, allowed outputs, leakage, assumptions, non-goals, and checks for a concrete design review."
---

# Confidential Inference

## Decision framing

| Field | Scope |
| --- | --- |
| Protected asset | Inference inputs and model data inside the selected TEE. |
| Adversary | Infrastructure operators and other tenants outside the trusted runtime. |
| Allowed output | Predictions delivered to authorized clients; state whether the model service may also see them. See [allowed output](../start-here/glossary.md#allowed-output). |
| Leakage surface | Plaintext in the runtime, outputs, logs, request metadata, and hardware side channels. See [leakage](../start-here/glossary.md#leakage). |
| Assumptions | Clients require valid attestation of the approved runtime and verify that their connection reaches it before releasing inputs or keys. Hardware and runtime controls are trusted. |
| Non-goals | Hiding data from approved runtime code, eliminating all side channels, or preventing inference from predictions. |

--8<-- "decision-guidance.md"

## Problem

Sensitive inference needs general-purpose model execution with protection from infrastructure operators or other tenants.

## When To Use

Use TEEs when performance and model flexibility matter and hardware trust is acceptable.

## When Not To Use

Avoid this pattern when clients cannot establish that their protected connection reaches the approved runtime before releasing inputs, or when the deployment cannot meet the hardware's threat assumptions. For example, if a party outside your trust boundary can physically access the host, require a defensible physical security boundary or evaluate client-side execution, [encrypted inference](../start-here/glossary.md#encrypted-inference), or MPC. See the tested platform examples under [Side Channels](../threat-models/side-channels.md).

## Typical Architecture

Model code runs inside a TEE. For a remote inference API, prefer this post-handshake flow:

1. Establish TLS using the selected protocol's peer-authentication mechanism. Keep the application connection unauthorized for sensitive operations.
2. Obtain attestation evidence through a supported attestation protocol. Verify its authenticity, freshness, TCB (trusted computing base), workload identity, and configuration against an explicit policy. A trusted verifier's authenticated result can be used if it is tied to the same evidence and endpoint.
3. Verify that the evidence is cryptographically associated with this connection and that the endpoint and its relevant key material are protected by the approved runtime.
4. Release sensitive inputs or keys only after all checks succeed. Withhold sensitive TLS early data (0-RTT) and deny release on failure, timeout, or unsupported attestation mode.
5. Return policy-approved outputs over the verified channel. Reassess authorization on evidence expiry, deployment or policy changes, and connection resumption according to the protocol and freshness policy before allowing further sensitive requests.

### Remote attestation and channel binding

!!! info "Review status"
    Last reviewed: 2026-12-17
    Evidence level: Literature-backed (protocol properties and attack analyses), Deployment-backed (published implementation advisories), Expert judgment (deployment recommendation).
    Snapshot scope: Remote attestation integrated with secure connections. Check the deployed protocol, verifier, firmware, and vendor advisories again before adoption.

A genuine attestation report can describe the expected workload while a different endpoint handles the connection. In a relay or session-misbinding attack, an attacker can reuse legitimate evidence in another connection under the relevant attack assumptions. The client may then release sensitive data to an unauthorized endpoint.

Evidence freshness (for example, a verifier challenge with a nonce) is one check. Channel binding associates evidence with the particular secure connection, and the attestation policy must also establish that the endpoint and its relevant keys belong to the approved environment. A copied certificate, a matching public key alone, or a session value passed into an untrusted attestation API can be insufficient. See [RFC 9334, §10](https://www.rfc-editor.org/rfc/rfc9334.html#section-10) and the [IETF SEAT use-cases draft, §4.3–4.4](https://datatracker.ietf.org/doc/html/draft-ietf-seat-use-cases-02#section-4.3). *(Evidence: Literature-backed. Source quality: Primary / official. RFC 9334 describes freshness. The SEAT document is an Internet-Draft and its protocol guidance is work in progress.)*

| Approach | Design concern |
| --- | --- |
| Early (intra-handshake) attestation | Evidence is exchanged while TLS negotiation is in progress. Some designs inadequately associate it with the resulting connection or endpoint, and evidence can also be exposed before the peer is authorized to see it. |
| Post-handshake attestation | Participants can use binding material derived from the established session through a reviewed protocol. The application must still gate data release, verify endpoint association, and reject stale or relayed evidence. |

Sardar et al.'s [Early Attestation Ecosystem Considered Very Harmful, revision 74, §1](https://www.ietf.org/archive/id/draft-intra-handshake-fail-74.html#name-introduction) collects research on early attestation and related implementation failures, including [Intra-handshake.fail](https://www.researchgate.net/publication/408219182_Intra-handshakefail_CVE-2026-33697_High-severity_CVE_in_Attested_TLS), [ID-Crisis](https://dl.acm.org/doi/10.1145/3779208.3785387), [EarlyAttestationBleed](https://www.researchgate.net/publication/414529199_EarlyAttestationBleed_Three_Critical-severity_Vulnerabilities_of_CVSS_90_in_Confidential_Computing), and [EarlyAttestationTschüss](https://www.researchgate.net/publication/417343302_EarlyAttestationTschuss_EAT). *(Evidence: Literature-backed. Source quality: Primary / official (author report). Internet-Draft dated 2026-12-29, work in progress and not an adopted RFC. The reported vulnerabilities span more than handshake timing alone.)*

[Intra-handshake.fail (ESORICS 2026)](https://doi.org/10.1007/978-3-032-38692-2_6) models attested TLS in ProVerif and reports relay failures under its specified adversary assumptions. Its [research artifacts](https://github.com/muhammad-usama-sardar/intra-handshake.fail) are available for reproduction. *(Evidence: Literature-backed. Source quality: Peer-reviewed / academic. The published abstract reports the modeled results. This guide does not claim to have reproduced the formal analysis.)*

Two concrete examples:

- [CVE-2026-33697 (CoCoS v0.4.0–v0.8.2)](https://github.com/ultravioletrs/cocos/releases/tag/v0.9.0). An attacker with the extracted ephemeral TLS private key could divert or relay an attested connection because the evidence lacked session binding. The [published CVE record](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/33xxx/CVE-2026-33697.json) describes the affected design, and the project reports addressing it with post-handshake binding in v0.9.0. *(Evidence: Deployment-backed. Source quality: Primary / official project release notes. Applies to the affected aTLS implementation and the stated key-compromise assumption.)*
- [CVE-2026-108265 (Privasys Enclave OS Mini before wasm-v0.40.0)](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/108xxx/CVE-2026-108265.json). Evidence incorporated a public-key hash and nonce but lacked a value tied to the active TLS session. An attacker with an extracted enclave TLS private key could relay valid evidence to another connection. The record identifies wasm-v0.40.0 as the fix. *(Evidence: Deployment-backed. Source quality: Primary / official CVE record. Applies to the SGX runtime challenge-certificate path and assumes key compromise.)*

**Design recommendation:** prefer a maintained, reviewed post-handshake attestation protocol for new TLS-based applications where supported. Avoid custom early-attestation designs. If an early-attestation mode is required, review its binding and threat assumptions and confirm its security properties for the deployed versions before relying on it. Timing alone cannot establish security. Reject fallback to unattested connections when confidentiality is required. *(Evidence: Expert judgment. Source quality: Primary / official sources above. This is a conservative integration recommendation based on documented failures, not a universal result about all attestation protocols.)*

If a gateway terminates TLS outside the enclave, it is inside the plaintext trust boundary unless a separately protected end-to-end channel carries the sensitive data to the attested workload. Some platforms instead gate secret release to an attested recipient public key (for example, [AWS Nitro Enclaves and KMS](../tool-reviews/confidential-computing-platform.md)). Review that binding and key policy separately. TLS attestation timing is relevant only if the design also uses an attested TLS connection.

## Threat Model

Infrastructure operators are not fully trusted. Hardware vendors and enclave implementation become part of the trust base.

## Privacy Properties

Inputs and model data can be protected in use when transfer to and from the approved runtime is protected, subject to hardware assumptions, enclave design, and side-channel controls.

## Does not protect

- Sensitive information intentionally revealed by predictions.
- Compromised clients or approved runtime code that exports plaintext.
- Side channels outside the selected hardware threat model.

## Tools And Building Blocks

TEEs, remote attestation, confidential containers, key release services, access controls, and audit logging.

<span id="common-failure-modes"></span>

## Failure modes

Skipped or stale attestation, evidence accepted for the wrong session or endpoint, insecure TLS termination, unattested fallback, premature secret release, enclave misconfiguration, side channels, plaintext logging, and weak output controls.

## Open Research Problems

Attestation usability, multi-cloud portability, side-channel resilience, and composable guarantees with DP.

## Related Pages

- [Confidential RAG](../pet-architectures/confidential-rag.md)
- [TEE research problems](../fix-my-itch/tees.md)
- [Side channels](../threat-models/side-channels.md)
- [Deployments](../deployments/index.md)
