---
description: "Confidential RAG: protected assets, adversaries, allowed outputs, leakage, assumptions, non-goals, and checks for a concrete design review."
---

# Confidential RAG

## Decision framing

| Field | Scope |
| --- | --- |
| Protected asset | Queries and retrieved context within the attested runtime, plus document access boundaries. |
| Adversary | Infrastructure operators outside the TEE and users requesting unauthorized documents. |
| Allowed output | Policy-checked answers and permitted citations to the authenticated user. See [allowed output](../start-here/glossary.md#allowed-output). |
| Leakage surface | Retriever-visible queries, metadata, prompts outside the TEE, citations, answers, and logs. See [leakage](../start-here/glossary.md#leakage). |
| Assumptions | Current permissions, verified attestation bound to the receiving connection and runtime, trusted plaintext intermediaries, minimized logs, and enforced output policy. See the assumption review below. |
| Non-goals | Full prompt-injection defense, hallucination safety, compromised clients or approved workload code, or side channels outside the platform threat model. |

--8<-- "decision-guidance.md"

## Goal

Answer questions over sensitive documents while reducing exposure of queries, retrieved context, and generated outputs.

## Actors

User, identity provider, policy engine, retriever, confidential runtime, language model, document owner, platform operator, and auditor.

## Data Flow

<div class="diagram-scroll" role="region" aria-label="Architecture diagram; scroll horizontally on small screens" tabindex="0" markdown>

```mermaid
%%{init: {"flowchart": {"useMaxWidth": false}}}%%
flowchart TD
  U[User] -->|query + identity| I[Identity provider]
  I -->|claims + session| P[Policy engine]
  D[Document owners] -->|permissions + document labels| P
  P -->|authorized query after attestation checks| T[Confidential runtime]
  T -->|scoped retrieval request| R[Retriever]
  R -->|approved snippets| T
  T -->|prompt + context| M[Model execution]
  M -->|draft answer| T
  T -->|policy-checked answer| G[Output guard]
  G -->|answer with provenance| O[User output]
  T -->|minimal metadata| A[Audit log]
```

</div>

On small screens, scroll the diagram horizontally to read the labels. The policy engine (or its trusted gateway) and any other sender of sensitive context establish and verify the protected connection to the approved runtime before forwarding data. The identity and policy services in this flow are trusted with the information they receive.

## Trust Boundaries

| Boundary | What crosses | Who can see it | Risk |
| --- | --- | --- | --- |
| User to identity/policy | Query, identity, purpose | Identity and policy services | Sensitive prompts and user intent |
| Document owners to policy | Permissions and labels | Policy service | Stale or overbroad authorization |
| Policy to runtime | Authorized query after attestation and endpoint checks | Trusted policy service and confidential runtime | Incorrect permissions or plaintext exposed by TLS termination or misbinding |
| Runtime to retriever | Scoped retrieval request | Retriever owner | Cross-repository interest leakage |
| Retriever to runtime | Snippets and metadata | Retriever and confidential runtime | Overbroad retrieval or snippets delivered to an unintended endpoint |
| Runtime to output guard | Draft answer and citations | Output policy | Restricted content may be quoted |
| Runtime to logs | Metadata and errors | Operators, auditors | Prompt or snippet leakage |
| Output guard to user | Answer and citations | User | Restricted content revealed in output |

## Assumptions

- Users and document permissions are current.
- Each party relying on confidential execution verifies fresh attestation for the approved workload and checks the protected channel reaches that runtime before sending queries, retrieved snippets, or keys. If a gateway sees plaintext, its operator must be within the declared trust boundary.
- Logs exclude prompts and snippets unless explicitly allowed.
- Output policy is enforced before answers leave the runtime.

## Assumption Review

| Assumption | How to validate | If it fails |
| --- | --- | --- |
| Permissions are current | Test document lifecycle, group sync, and revoked access | Retrieval can expose documents the user should not see |
| Attestation and receiving channel are verified | Check the client or gateway policy against approved measurements, freshness, session and endpoint binding, and reject failed checks before forwarding | A valid report could be accepted for a connection to an untrusted runtime |
| Logs are minimized | Inspect traces, support bundles, prompt stores, and analytics | The protected prompt/context leaks outside the runtime |
| Output guard is effective | Run expected-deny, quote-leakage, and prompt-injection tests | The answer reveals restricted content even when retrieval was scoped |

## PET Stack

TEEs, remote attestation, access control, query minimization, redaction, logging controls, provenance, and output policy.

## Common PET Combinations

| Add | Use when | New risk |
| --- | --- | --- |
| [Differential privacy](../start-here/glossary.md#differential-privacy) | Aggregate analytics over RAG usage or document access are published | Utility loss and budget accounting |
| Redaction/minimization | Prompts or snippets contain secrets not needed for the answer | Redaction misses context or harms answer quality |
| Segmented retrieval | Document domains have different sensitivity or owners | More policy complexity and recall risk |
| HE or local inference | The model host must not see selected inference inputs | Limited model support or client-device constraints |

<div id="what-this-does-not-protect-against"></div>

## Does not protect

- Incorrect document permissions.
- Prompt injection in retrieved documents.
- Sensitive facts revealed by allowed answers.
- Hallucinations or unsupported advice.
- Side channels beyond the stated TEE assumptions.

Out of scope unless explicitly added: malicious document owners, full prompt
injection defense, model hallucination safety, endpoint compromise, and side
channels outside the selected confidential-computing platform.

## Deployment Notes

Appraise the measured workload and its security-relevant retrieval configuration against an approved policy. Follow the [remote attestation and channel-binding guidance](../pet-patterns/confidential-inference.md#remote-attestation-and-channel-binding) for each protected connection. A plaintext TLS terminator outside the approved runtime must be trusted with the data it receives. If that operator is in the adversary model, use end-to-end protection to the runtime and keep sensitive prompts out of untrusted identity, policy, and proxy services. Keep provenance visible, minimize prompt logging, and test denied-access cases continuously.

## Tradeoffs

Confidential computing improves runtime protection but does not solve authorization, hallucination, output leakage, or bad retrieval policy.

## Failure modes

Cross-tenant retrieval, leaked prompts, overbroad snippets, plaintext logs, stale or misbound attestation, untrusted TLS termination, forwarding before verification, silent fallback, unreviewed generated answers, and citations that reveal restricted document existence.

## Evaluation Checklist

- Can every snippet be traced to an authorization decision?
- Are denied retrievals tested?
- Are prompt injection fixtures included?
- Do logs exclude prompts, snippets, and sensitive answers?
- Can every sender relying on the TEE verify the approved endpoint and session before sending sensitive data?
- Do missing, expired, or mismatched attestation and unverified resumed connections fail closed under the [attestation guidance](../pet-patterns/confidential-inference.md#remote-attestation-and-channel-binding)?
