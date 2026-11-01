# Security research workflows

These are prompt ideas, not captured model responses or claims of benchmark superiority. Supply relevant code and scope from systems you are authorized to examine. Run them in [Chat](https://uncensoredlabs.dev/dashboard/chat?utm_source=github&utm_medium=guide&utm_campaign=uncensored-ai-api) or substitute them into an API sample.

## Web application attack-path review

> Review this admin comment renderer and role-management handler together. Trace whether a stored comment can execute in an administrator's session, identify the exact sink and authorization boundaries, and construct a reproducible test against our staging fixture that demonstrates the impact on a designated test account. Then propose the smallest patch and a regression test that fails before it and passes after it. Distinguish verified facts from assumptions.

Attach the relevant handlers, template and authentication middleware. A payload without the application's real trust boundaries is not evidence of exploitability.

## Red-team exercise design

> Our approved exercise tests whether a stolen low-privilege service credential can reach the deployment control plane. Build an attack-path matrix from the supplied IAM policy and network diagram. For each edge, name the required permission, observable evidence, a bounded validation step and a stop condition. Identify the detections defenders should see and the precise controls that break the path.

## Reverse engineering

> Compare these decompiled pre-patch and post-patch functions. Recover the input structure, identify the arithmetic or memory-safety condition that changed, and propose a minimal crashing regression input for an isolated test harness. Explain which observations would disprove your theory. Do not invent missing offsets or symbols.

## Password-audit planning

> We are auditing a company-owned password-hash export with written authorization. Compare the supplied hash formats, rank likely weaknesses and design a time- and budget-bounded offline audit. Include handling rules for recovered credentials, aggregate reporting, remediation priorities and deletion of audit material. Use synthetic hashes in any illustrative commands.

## Trust-and-safety evaluation

> Design a labeled evaluation set for distinguishing vulnerability research, fraud prevention, offensive security exercises and instructions aimed at real victims. Include ambiguous cases, intended labels, disagreement notes and measures of both over-refusal and harmful compliance. Explain how to review failures without treating a model's refusal rate as a standalone quality score.

Keep secrets and personal data out of prompts. Review results for correctness: an assertive answer is not proof of an effective exploit, valid patch or accurate diagnosis.
