---
description: "Definitions for PET decision reviews, including allowed output, leakage, private and confidential inference, differential privacy, HE, and MPC."
---

# Glossary

## Adversary

The party or coalition whose capabilities the system is designed to resist. Example: a curious coordinator in FL, a platform operator in confidential inference, or a malicious participant in MPC.

## Allowed output

The result the system is intentionally allowed to reveal, to specified recipients and at a specified frequency. It is a design permission, not proof that the result is harmless. Include intermediate recipients such as output reviewers and key holders.

## Attestation

A process for evaluating evidence about a trusted execution environment, such as its workload measurements and configuration. A verifier assesses the evidence against a policy, and the relying party uses the result to make a trust decision. Freshness limits how old the evidence or result may be. Channel binding links that evidence to the relevant secure connection. For remote confidential computing, also verify that the connection reaches the approved endpoint before releasing sensitive information. See [RFC 9334](https://www.rfc-editor.org/rfc/rfc9334.html) and [remote attestation and channel binding](../pet-patterns/confidential-inference.md#remote-attestation-and-channel-binding).

## Clean room

A governed collaboration environment that constrains data access, queries, and outputs. A clean room is not automatically a cryptographic guarantee.

## Collusion

Coordination between parties that are assumed to be separate in the privacy design. Many MPC and secure-aggregation claims depend on explicit collusion thresholds.

## Differential privacy budget

A way to account for cumulative privacy loss across differentially private releases. Budget choices are meaningful only with a defined privacy unit and release process.

## Encrypted inference

In this guide, inference that computes on cryptographically protected values, for example HE ciphertexts or MPC shares. State which values and parties are protected. A TEE executes on plaintext inside a trusted boundary; we call that confidential inference. Encryption in transit or at rest alone does not make inference encrypted in this sense.

## Honest-but-curious

An adversary model where parties follow the protocol but try to learn extra information from what they observe.

## Malicious adversary

An adversary that may deviate from the protocol, submit malformed inputs, poison updates, or manipulate outputs.

## Membership inference

An attack that tries to determine whether a record was part of a dataset or model training set.

## Non-IID data

Data that is not independently and identically distributed across participants. In FL, this often means different sites have different populations, labels, missingness, or measurement practices.

## Output leakage

Sensitive information revealed by the result of a computation, even if inputs were protected during computation.

## Privacy unit

The entity protected by a privacy claim, such as a person, device, record, account, hospital, or organization.

## Private set intersection

A protocol for learning set overlap while limiting exposure of nonmatching elements.

## Reconstruction attack

An attack that tries to infer sensitive records or attributes from outputs, gradients, embeddings, or statistics.

## Secure aggregation

A protocol that reveals an aggregate of updates while hiding individual updates, usually under threshold and dropout assumptions.

## Side channel

An indirect leakage path such as timing, memory access, power use, cache behavior, error patterns, or operational metadata.

## Synthetic data

Generated data intended to preserve useful structure from real data. It is not automatically anonymous.

## Threat model

A statement of who the adversary is, what they can do, what is protected, what output is allowed, and what assumptions the system relies on.

## Trust boundary

A point where control, visibility, or assumptions change. Examples: site to coordinator, client to model service, runtime to logs, or clean room to analyst.

## Zero-knowledge proof

A protocol that convinces a verifier of a statement while hiding the private witness beyond what the statement and public inputs reveal, under the proof system's security model. Completeness concerns honest proofs being accepted; soundness concerns false statements being rejected; zero knowledge concerns witness privacy. Succinctness is a separate property. A proof cannot establish that the chosen policy is appropriate.

*(Evidence: Literature-backed. Source quality: Primary / official. [ZKProof Community Reference v0.3](https://docs.zkproof.org/reference.pdf), 17 July 2022, Draft; definitions and construction paradigms.)*

## Selective disclosure

Revealing a chosen subset of authenticated credential attributes. Hiding fields does not automatically prevent two presentations from being linked. See [unlinkability](#unlinkability).

## Verifiable credential

An issuer's claims packaged so a verifier can check their integrity and origin using the selected securing mechanism. Cryptographic verification does not establish that the claims were true when issued or remain true now.

## Issuer holder verifier { #issuer-holder-verifier }

The issuer makes claims; the holder stores credentials and presents evidence; the verifier checks that evidence for a purpose. A holder need not be the person described by the credential. Decide separately which issuers are authorized for each claim.

*(Evidence: Literature-backed. Source quality: Primary / official. [VC Data Model 2.0](https://www.w3.org/TR/2025/REC-vc-data-model-2.0-20250515/), Final, W3C Recommendation, 15 May 2025, ecosystem and trust model. This vocabulary does not imply every credential format uses that data model.)*

## Holder binding

Evidence that a presenter controls a secret or key associated with a credential. It helps resist copying when the protocol binds the proof to the current request; it does not prove who is physically using the device or prevent willing lending.

## Unlinkability

A scoped claim that an adversary cannot correlate presentations through specified protocol artifacts. State whether it covers repeated presentations, colluding verifiers, or issuer–verifier collusion. It also requires that disclosed values and surrounding metadata do not identify the holder. A fresh challenge alone does not make a reused credential unlinkable.

*(Evidence: Literature-backed. Source quality: Primary / official. [RFC 9901 §§9.5, 10.1](https://www.rfc-editor.org/rfc/rfc9901.html), Final, Proposed Standard, November 2025; key binding and distinct unlinkability threats.)*

## Revocation status list { #revocation-status-list }

A published collection of credential states from which a verifier obtains status information. Fetching a shared list can reduce per-credential callbacks, but a disclosed list index or distinctive retrieval timing can still enable correlation. State list size, distribution, caching and freshness rules.

*(Evidence: Literature-backed. Source quality: Primary / official. [Bitstring Status List 1.0](https://www.w3.org/TR/2025/REC-vc-bitstring-status-list-20250515/), Final, 15 May 2025, privacy considerations.)*

## Predicate proof

Evidence that a condition on hidden data holds, such as an age threshold, without disclosing that data. Revealing an issuer-signed Boolean is a different route to minimal disclosure; it need not involve evaluating a hidden birth date at presentation time.

## Trusted setup

A parameter-generation phase whose security depends on specified participants behaving correctly or destroying secret material. State whose trust is required and what breaks if it fails. A transparent proof system avoids that setup assumption; it still needs reviewed parameters, circuits, randomness and implementations.

*(Evidence: Literature-backed. Source quality: Primary / official. [ZKProof Community Reference v0.3](https://docs.zkproof.org/reference.pdf), 17 July 2022, Draft; setup and application terminology.)*

## Private inference

An umbrella goal: protect specified information during model inference from named parties. The term alone is not a guarantee. State whether the design uses [encrypted inference](#encrypted-inference), [confidential inference](#confidential-inference), or local execution, and identify output recipients.

## Confidential inference

Inference inside a trusted execution environment (TEE). Plaintext exists inside the protected runtime. The claim depends on the hardware, approved code, attestation verification, channel binding, and the selected side-channel threat model. See the [pattern](../pet-patterns/confidential-inference.md).

## Leakage

Information observable about protected data through outputs, intermediate values, logs, access patterns, sizes, timing, or other metadata. A leakage surface is the set of such observation points to review. Distinguish intentionally [allowed output](#allowed-output), leakage permitted by a protocol’s security model, and unintended implementation exposure.

## Differential privacy

A property of a randomized mechanism that bounds how its output distribution changes between neighboring datasets. Specify adjacency, the [privacy unit](#privacy-unit), epsilon, delta where applicable, and composition across releases. DP limits the additional disclosure attributable to that unit; it does not hide all population facts or secure the raw-data processor.

*(Evidence: Literature-backed. Source quality: Primary / official. [NIST SP 800-226](https://doi.org/10.6028/NIST.SP.800-226), 2025, explains the guarantee and implementation hazards.)*

## Homomorphic encryption

Encryption that supports specified computations on ciphertexts, yielding an encrypted result for an authorized key holder to decrypt. Security depends on the scheme, parameters, implementation, and key handling. Input confidentiality does not by itself prove correct computation or hide information revealed by the decrypted result.

*(Evidence: Literature-backed. Source quality: Primary / official. [Homomorphic Encryption Security Standard](https://homomorphicencryption.org/standard/), 2018, describes schemes, security properties, and parameter choices.)*

## MPC

Secure multiparty computation: parties jointly evaluate a function while protecting inputs according to a specified security model. State the allowed output, corrupted-party threshold, collusion assumptions, and whether security is semi-honest or malicious. Malicious security constrains protocol deviations; it does not establish that a party’s chosen input is truthful. Availability, fairness, and output delivery depend on the protocol.

See the [MPC analytics architecture](../pet-architectures/mpc-analytics-pipeline.md) for an editorial design example and its assumptions.
