# TEEs

Trusted execution environments can make general-purpose confidential computation practical, but they introduce trust in hardware, firmware, attestation, cloud configuration, and side-channel mitigations.

## Research Handoff

| Problem | Who benefits if solved | Why it is difficult | Starting directions |
| --- | --- | --- | --- |
| Side-channel risk in real deployments | Security reviewers, privacy engineers, and confidential-computing builders | Risk depends on workload, adversary, cloud configuration, patch level, and leakage tolerance | Build workload checklists; map signals to mitigations; write residual-risk statements |
| Understandable remote attestation | Application developers, customers, and platform teams | Attestation is cryptographic, operational, and product-facing at the same time | Compare supported attestation flows and test freshness, endpoint binding, release policy, and lifecycle failures |
| Cloud portability for confidential workloads | Procurement teams, resilience planners, and multi-cloud platform owners | TEE features, evidence formats, key release, logging, and performance differ across providers | Run one workload in two environments; compare attestation and latency; publish migration gaps |
| TEE output leakage | RAG teams, API owners, and privacy reviewers | The enclave can protect runtime plaintext while logs and outputs still leak sensitive facts | Instrument toy APIs; classify logs; bind output policy to attested code; test support-bundle leakage |

## Side-Channel Risk In Real Deployments

| Field | Card |
| --- | --- |
| Problem | How should teams reason about side-channel risk in real TEE deployments? |
| The itch | Security reviews ask whether a TEE is safe, but the answer depends on workload, adversary, cloud configuration, patching, and leakage tolerance. |
| Why it matters | Teams can either overtrust TEEs or reject useful deployments because risk is hard to explain. |
| Current workaround | Cite vendor security material or add broad caveats. |
| Why the workaround is insufficient | It does not connect side channels to concrete architecture choices or mitigations. |
| What good progress would look like | A workload-level side-channel review method with explicit leakage channels, mitigations, and residual-risk statements. |
| Difficulty | Hard |
| Good for | Privacy engineer, systems builder, security researcher |
| Related PETs | TEEs, confidential inference, confidential RAG |
| Possible first contribution | Create a side-channel checklist for one confidential RAG architecture covering memory access, timing, logs, and metadata. |

## Understandable Remote Attestation

| Field | Card |
| --- | --- |
| Problem | How can application developers integrate remote attestation with secure connections and enforce data release only to the approved workload? |
| The itch | Attestation is often treated as a cryptographic ceremony instead of a product requirement developers must integrate and monitor. |
| Why it matters | A client can see apparently valid evidence yet send data to an unintended endpoint if the session and endpoint checks are insufficient. |
| Current workaround | Vendor SDK examples, manual security review, or no client-side verification. |
| Why the workaround is insufficient | A one-off verification or SDK example may omit freshness, connection and endpoint binding, resumption, denial behavior, and deployment changes. |
| Prior work | [RFC 9334](https://www.rfc-editor.org/rfc/rfc9334.html#section-10) describes freshness. [Intra-handshake.fail (ESORICS 2026)](https://doi.org/10.1007/978-3-032-38692-2_6) analyzes relay attacks in attested TLS (Literature-backed, Peer-reviewed / academic). [CVE-2026-33697](https://github.com/ultravioletrs/cocos/releases/tag/v0.9.0) is an implementation example with a reported post-handshake fix (Deployment-backed, Primary / official). See [the scoped evidence review](../pet-patterns/confidential-inference.md#remote-attestation-and-channel-binding). |
| Remaining gap | Determine which maintained SDKs enforce the relevant endpoint and session checks by default, how they handle expired evidence and resumed connections, and which checks are left to application code. Needs evidence for each tested protocol, version, and threat model (2026-12-17). |
| What good progress would look like | A reproducible comparison of two maintained SDK configurations with explicit trust policies, positive and negative test results, handshake and authorization latency, and integration effort. Report residual risks and any unsupported checks. |
| Difficulty | Medium |
| Good for | Systems builder, privacy engineer, security engineer |
| Related PETs | TEEs |
| Possible first contribution | Build a toy API using an existing attestation library and non-sensitive inputs. Run the [runtime attestation test cases](../benchmarks/privacy.md#runtime-attestation-tests) and publish expected vs. actual acceptances and denials. Review protocol assumptions before comparing handshake approaches. |

## Cloud Portability For Confidential Workloads

| Field | Card |
| --- | --- |
| Problem | How portable are confidential-computing workloads across clouds? |
| The itch | Teams want multi-cloud or migration options, but TEE features, attestation formats, operational tooling, and performance differ. |
| Why it matters | Lock-in can become a security, procurement, and resilience issue. |
| Current workaround | Pick one cloud and document assumptions. |
| Why the workaround is insufficient | It hides the cost of migration and makes privacy claims dependent on a single platform. |
| What good progress would look like | A portability matrix for workloads, attestation, key release, logging, and performance across major confidential-computing offerings. |
| Difficulty | Medium |
| Good for | Systems builder, privacy engineer, benchmark maintainer |
| Related PETs | TEEs, confidential inference, confidential RAG |
| Possible first contribution | Run one small confidential inference service on two environments and compare setup, attestation, and latency. |

## TEE Output Leakage

| Field | Card |
| --- | --- |
| Problem | How can TEE applications avoid leaking sensitive data through outputs and logs? |
| The itch | Teams protect runtime plaintext but still emit answers, traces, support bundles, and metrics that contain sensitive facts. |
| Why it matters | Many real privacy failures happen outside the protected enclave. |
| Current workaround | Add access controls and manual log review. |
| Why the workaround is insufficient | It treats output policy as an afterthought rather than part of the architecture. |
| What good progress would look like | Patterns that bind attested code, output policy, log minimization, and audit events. |
| Difficulty | Good first research problem |
| Good for | Privacy engineer, systems builder |
| Related PETs | TEEs, DP, confidential RAG |
| Possible first contribution | Instrument a toy confidential API to classify and suppress sensitive logs, then document remaining leaks. |
