---
description: "Evaluate Longfellow for proofs over existing identity credentials, including version compatibility, review coverage, and a synthetic-device benchmark."
---

# Longfellow ZK

## Evidence and review

Last reviewed: 2026-12-18. Snapshot scope: public source and documentation; no library build, benchmark or deployment audit performed. Upstream code reviewed by documentation: [fde2947ad7d3b9a7ea603711da63739faf26ae21](https://github.com/longfellow-zk/longfellow-zk/tree/fde2947ad7d3b9a7ea603711da63739faf26ae21), dated 28 November 2026.

Evidence level: Literature-backed for the described construction; Expert judgment for fit and verdict. Source quality: Primary / official for upstream documentation and draft; Peer-reviewed / academic for Frigo and shelat, [Anonymous Credentials from ECDSA](https://doi.org/10.62056/a3qjmpgxq), IACR CiC 3(1), 4 May 2026 (Final paper). Experimental is the adoption status of the implementation assessed here, not the publication status of that paper.

## Evaluation Summary

| Field | Answer |
| --- | --- |
| What it helps build | A proof-based presentation over an existing signed identity credential. |
| PET family | Zero-knowledge proofs. |
| Best fit | An ECDSA credential ecosystem where hiding reusable presentation evidence is required and the supported circuit/profile matches. |
| Fit label | Promising fit. |
| Evidence level | Literature-backed mechanism; Expert judgment adoption advice; device fit Needs evidence. |

## What It Helps Build

Longfellow is a candidate building block for proof-based designs in [PET pattern selection](../pet-patterns/index.md). The original paper addresses proof of credential possession over existing ECDSA infrastructure. It is not itself issuer governance, a wallet consent flow or a complete age-assurance service.

The specification has moved: [draft-google-cfrg-libzk-03](https://datatracker.ietf.org/doc/draft-google-cfrg-libzk/) is replaced by [draft-irtf-cfrg-longfellow-00](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-longfellow-00), 19 October 2026 (Draft). CFRG adoption is not a final RFC or product certification.

## Protected Assets

The witness can include signed credential contents and signature material otherwise visible in a plain presentation. Public inputs, disclosed claims, issuer cohorts, application identifiers and traffic remain observable according to the chosen integration.

*(Evidence: Literature-backed. Source quality: Peer-reviewed / academic. [Original paper](https://doi.org/10.62056/a3qjmpgxq), credential construction. This is a scoped mechanism claim, not anonymous browsing.)*

## Threat Model Support

The draft specifies a transparent construction without a secret parameter-setup ceremony. The application still relies on the issuer key, approved circuit, randomness, transcript rules and correct verifier integration.

Separate proof soundness, witness privacy and endpoint security. A false issuer claim or a compromised wallet is not corrected by proving the relation. State which public values and network observations are excluded from a correlation claim.

*(Evidence: Literature-backed. Source quality: Primary / official. [CFRG draft-00 §§1–1.1](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-longfellow-00), Draft, 19 October 2026.)*

## Best Fit

Use this as a candidate when reusing an existing ECDSA credential and device-key infrastructure is material to the design. Verify supported document shape, algorithms and circuit coverage before comparing latency.

The [EU AV Profile §A.8](https://docs.ageverification.dev/av-doc-technical-specification/docs/annexes/annex-A/annex-A-av-profile/) identifies longfellow-libzk-v1 for its ZK route. That is evidence of a specified integration target, not evidence that any upstream revision or Rust V2 binary will interoperate with it. Treat that evolving profile as Draft, checked 18 December 2026.

## When Not To Use

- A simple signed predicate already meets disclosure and correlation requirements.
- The intended credential type or binding algorithm has no reviewed supported circuit.
- The team needs a drop-in replacement for every wallet/transport combination.
- Target devices, dependencies or review coverage cannot meet the acceptance criteria.
- The product requires anonymous browsing or protection from a malicious issuer's false claims.

## Privacy Claims

Review the complete public-input set alongside the proof. Signature hiding helps only when a stable credential, key, index or identifying claim is not released through another channel. Inspect request options and failure behavior for tagging opportunities.

The upstream [README Security section](https://github.com/longfellow-zk/longfellow-zk/blob/fde2947ad7d3b9a7ea603711da63739faf26ae21/README.md) distinguishes mathematical-model proofs from implementation review. It states that earlier external reviews do not cover all later Rust V2 changes. Do not turn that history into an “audited current version” claim.

## Benchmarks Or Evidence

| Evidence | What it establishes | What remains |
| --- | --- | --- |
| Original peer-reviewed paper, May 2026 | Construction and author-reported experiments. | No reproduced result for this guide's devices or current code. |
| [Review reports and responses](https://longfellow-zk.github.io/longfellow-zk/docs/reviews/) | Prior review findings, including circuit constraints and verifier integration. | Map report scope and fixed versions to the selected deployment. |
| Current upstream source and formal-model work | Inspectable implementation and stated model boundaries. | Full application security and compatibility remain separate reviews. |

The review history includes an mdoc constraint issue fixed in v0.8.4. A fix in that release does not certify unrelated revisions. No universal proving-time, throughput or security-bit number is claimed here.

## First Benchmark To Run

Build an end-to-end age-threshold presentation using synthetic credentials and isolated mock keys. Keep all mock private keys local to the test fixture; never place them in agent prompts or shared benchmark evidence.

| Record | Required detail |
| --- | --- |
| Reproducibility | Commit, compiler, build flags, dependencies, OS, phone/laptop model, circuit hash, parameters and proof/profile version. |
| Workload | Issuer-signed threshold claim; supported document sizes; one through all supported attribute-count variants; cold and warm starts. |
| Performance | Proving p50/p95/p99, peak memory, proof bytes, verification time, failures and thermal behavior. Include transfer and parsing. |
| Correctness | Bad signature, changed claim, expiry, wrong challenge/audience, parser boundary and malformed public-input tests. |
| Privacy | Compare transcripts at two verifiers and against issuer records; trace status and telemetry. |
| Compatibility | Verify proofs across the exact wallet/verifier versions; test obsolete and unknown circuits. |

The baseline is a plain signed-threshold presentation under the same task. Predeclare device, latency, memory and failure budgets with the product owner. Results remain Needs evidence until measured.

## Operational Notes

The pinned [LICENSE](https://github.com/longfellow-zk/longfellow-zk/blob/fde2947ad7d3b9a7ea603711da63739faf26ae21/LICENSE) is Apache-2.0. Check dependency and redistribution obligations separately. Do not infer a support SLA from open-source licensing.

Pin binaries and circuits together; validate trusted circuit identifiers before serving traffic. Use the maintained build instructions, avoid custom cryptographic changes, and define emergency version rejection and rollback. Include status/trust distribution and minimal logs in the operating plan. The mobile integration and independent review effort are part of adoption cost.

## Failure Modes

- Accepting an attacker-selected circuit or failing to check its approved identity.
- Reusing review claims from an older implementation for Rust V2.
- Assuming the latest draft and a deployed profile share serialization and parameters.
- Testing only valid credentials and missing under-constrained parsing paths.
- Logging witnesses, full credentials or stable presentation handles.
- Letting unsupported-device fallback silently waive correlation protection.

## Review Verdict

**Watch / promising fit** for compatible ECDSA credential presentations. Reuse the maintained implementation for evaluation; do not design replacement cryptography. Recommend adoption only after the selected version's review coverage, profile compatibility and minimum-device benchmark meet the project's written requirements.

*(Evidence: Expert judgment, 2026-12-18. Independent review of the deployed version and reproducible target-device results could change this verdict.)*

## Related Pages

- [PET patterns](../pet-patterns/index.md)
- [Glossary](../start-here/glossary.md)
- [Tool evaluation framework](../contributing/tool-evaluation-framework.md)
- [Claim register](../project-standards/claim-register.md)
