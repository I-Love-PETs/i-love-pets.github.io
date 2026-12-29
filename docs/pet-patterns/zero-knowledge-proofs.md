---
description: "Prove a statement about private data while reviewing public inputs, circuit correctness, setup, output leakage, and operational cost."
---

# Zero-Knowledge Proofs

## Decision framing

| Field | Scope |
| --- | --- |
| Protected asset | The witness: private attributes, signed document, signature, or computation inputs used to satisfy a defined relation. |
| Adversary | A verifier trying to learn the witness; a prover trying to make a false statement pass. Select a system whose security model covers these capabilities. |
| Allowed output | Acceptance of one approved statement and its public inputs, to the requesting verifier, once per fresh authorized request. Retries require replay controls. |
| Leakage surface | Statement, public inputs, proof length, issuer or parameter identifiers, request timing, rejection behavior, application logs and network metadata. |
| Assumptions | Authentic input commitment or issuer key; reviewed relation and implementation; secure randomness; correct transcript binding; setup assumptions of the chosen system. |
| Non-goals | Truth of unvalidated real-world inputs, good policy, anonymous browsing, endpoint security, or privacy of facts intentionally released by the statement. |

## Evidence and review

Last reviewed: 2026-12-18. Evidence level: Literature-backed for definitions and cited mechanisms; Expert judgment for the workflow and evaluation plan. No benchmarks were run for this guide.

The [ZKProof Community Reference v0.3](https://docs.zkproof.org/reference.pdf), 17 July 2022, is a Draft community reference, not a final standard. Its security chapter distinguishes zero knowledge, soundness and efficiency. The [SNARK vulnerability study](https://www.usenix.org/system/files/usenixsecurity24-chaliasos.pdf), USENIX Security 2024, Final peer-reviewed paper, supports treating circuits and integration as security boundaries. Source quality: Primary / official and Peer-reviewed / academic respectively. Its studied bugs do not establish a current failure rate for every library.

## Motivating Example

A licensing service has signed a worker's qualifications. A customer needs evidence that an approved qualification is current, without receiving the qualification document or its serial number. The design must first specify who may issue that qualification and which validity rules apply.

## Problem

The verifier needs confidence in a narrow claim without inspecting all supporting data. Define the claim as a relation between public inputs and a hidden witness. Proving a condition on arbitrary user-supplied data is insufficient: connect the witness to an accepted signature or commitment.

## When To Use

- The verifier needs a computed predicate that is absent from an existing signed claim.
- A reusable signed artifact must be hidden from presentation recipients to meet a stated correlation threat.
- There is an owner for the relation, security review, parameters and device testing.

These are editorial selection rules. A simpler authenticated claim wins if it meets the same requirements.

## When Not To Use

- An issuer can sign exactly the needed Boolean and presentation correlation is acceptable or separately controlled.
- An ordinary signature already authenticates the entire permitted output.
- Nobody can review the circuit, or the target device cannot complete proving within the service's measured budget.
- The allowed statement itself reveals the sensitive fact. Narrow or refuse the request first.

## Architecture

1. A policy owner defines the relation, allowed public inputs and recipients.
2. The holder obtains authentic evidence and stores the witness locally.
3. A verifier sends a fresh request binding purpose, audience, challenge and accepted proof-system version.
4. The holder approves the request and proves the relation using an approved circuit.
5. The verifier checks the proof, statement, trust anchor, challenge, expiry and version before taking action.
6. Operations retain a minimized decision record rather than the witness or reusable credential.

This is an illustrative architecture, not a new wire protocol. Use the selected library's reviewed transcript and presentation protocol; do not invent a Fiat–Shamir encoding.

## Threat Model

Write two separate claims: what prevents a cheating prover from passing, and what a hostile verifier can learn. Include concurrent sessions and adaptively chosen requests. Identify any issuer in the statement and the consequences of its compromise.

A hidden date is not trustworthy merely because the arithmetic is correct. A proof over an issuer's signature still inherits that issuer's mistakes and mis-issuance.

## Privacy Properties

Witness privacy is relative to the public statement. It does not mean that nothing is learned. A proof of an approved qualification reveals that qualification condition. See the [glossary](../start-here/glossary.md#zero-knowledge-proof).

| Design family | Setup and tradeoff to review | Evidence |
| --- | --- | --- |
| Groth16-style preprocessing argument | Circuit-specific structured parameters; protect setup secrets. Small arguments do not imply cheap proving or easy circuit maintenance. | [Groth 2016](https://eprint.iacr.org/2016/260), Final EUROCRYPT paper, construction and setup. |
| Transparent hash-based argument, such as Ligero/Longfellow | Avoids a secret setup ceremony; still depends on specified hashes, transcript rules, parameters and circuits. Measure proof size and device work. | [Longfellow CFRG draft-00](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-longfellow-00), 19 October 2026, Draft, §§1–1.1. |

*(Evidence: Literature-backed. Source quality: Peer-reviewed / academic for Groth; Primary / official for the Longfellow draft. No relative latency ranking is claimed.)*

## Does not protect

- Released facts: repeated threshold questions can narrow a hidden value. Lock the permitted predicate; a sequence of yes/no tests can reveal much more.
- Small or distinctive groups: public issuer keys, rare qualifications and unusual validity windows can leave few possible holders.
- Aggregate releases: a proof that a count was computed correctly does not hide a singleton or prevent differencing across overlapping cohorts. Set contribution bounds, release policy and DP accounting separately if that is the release requirement.
- Endpoint compromise, screen capture, IP addresses, account cookies or debugging logs.
- Honest input provenance: proving correct computation over fabricated inputs remains possible unless authenticity is part of the relation.

## Tools And Building Blocks

Reuse reviewed libraries and format-specific circuits. Separate the proof engine from evidence parsing, issuer-key resolution and application authorization. [Longfellow's draft](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-longfellow-00) is one transparent construction, not a general credential trust framework.

## Operational Complexity

Assign owners for circuit approval, binary and parameter distribution, rollback and incident response. Treat a circuit change like a security-sensitive release. The verifier should allow only reviewed versions; a proof that verifies against an attacker-selected circuit has no useful application meaning.

## Cost Drivers

Witness size, signature verification inside the circuit, parsing, field arithmetic, security parameters, proof transfer and client memory all matter. Count engineering and review effort alongside CPU time. The relevant quantities remain Needs evidence until measured on the chosen implementation.

## Failure modes

- An unconstrained witness value changes the accepted meaning.
- Field overflow, truncated integers, calendar boundaries or inconsistent encodings alter the predicate.
- A request omits audience or challenge binding and a proof is reused.
- A verifier accepts an obsolete circuit, untrusted issuer key or wrong public inputs.
- Error messages distinguish hidden witness conditions.

The [2024 SNARK study](https://www.usenix.org/system/files/usenixsecurity24-chaliasos.pdf) classifies implementation vulnerabilities; use its taxonomy for review without assuming that a proof of the mathematical protocol covers the application.

## Evaluation Checklist

- Specify the exact relation, accepted issuer keys and public-input policy.
- Test invalid signatures, wrong document types, expiry, byte boundaries, wrong challenges and wrong audiences.
- Compare the circuit's accepted language with a separate reference parser.
- Record cold and warm proving time, peak memory, proof bytes, verification time and failures on the slowest supported phone.
- Run repeated and concurrent request tests; inspect transcripts and logs.
- Record integer ranges, rounding, units and boundary semantics. Cryptographic verification is not approximate arithmetic; application encodings can still be wrong.
- Require independent review of the deployed version and a rollback exercise.

## Open Research Problems

- How can circuit upgrades be distributed and revoked without distinctive per-holder metadata?
- Which negative test suites catch parser-to-circuit disagreement before deployment?
- How should a wallet communicate the cumulative information released by adaptive predicates?

## Related Pages

- [Selective disclosure vocabulary](../start-here/glossary.md)
- [Malicious adversary](../threat-models/malicious-adversary.md)
- [Inference attacks](../threat-models/inference-attacks.md)
- [Claim register](../project-standards/claim-register.md)
