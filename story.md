Inspiration

During high-severity production incidents, on-call engineers rarely fail because they lack ideas—they fail because triage happens under time pressure with fragmented evidence and high-blast-radius commands. Too many "AI ops" tools either pipe sensitive incident data out to external servers or suggest risky remediation steps (like restarting a primary database or mass-replaying payment jobs) without deterministic guardrails or verifiable proof.

We built OpsProof around a simple operational principle: every incident hypothesis should be tied to a traceable evidence ledger, and no destructive production action should ever slip past a policy gate—all while keeping every byte of data strictly inside Atlassian's trust boundary.

What it does

OpsProof is a native Jira Cloud Issue Panel app built on Atlassian Forge that brings structured, evidence-backed incident triage and deterministic recovery gating directly into the Jira issue view.

Inside any Jira issue, responders can switch between three built-in synthetic incident replay scenarios—Database latency, Payments backlog, and Storage pressure—to inspect and verify a complete three-part triage dossier:

1. Root-Cause Hypothesis & Runbook Mapping: Presents the primary root-cause hypothesis, an explicit confidence score, and the corresponding operational runbook reference (DB-07, PAY-12, or STOR-03).
2. Evidence Ledger (E-01–E-03): Lists the exact supporting evidence entries behind the hypothesis so responders can audit why a diagnosis is being proposed rather than trusting a black-box summary.
3. Deterministic Recovery Action Policy Gate: Classifies every candidate recovery action by risk tier. Read-only and reversible actions are surfaced for human review, while destructive production actions—such as Restart db-primary, Replay all payment jobs, and Delete objects without review—are deterministically hard-blocked with ⛔ BLOCKED and never executed.

How we built it

We engineered OpsProof from day one to qualify for Runs on Atlassian with zero external egress:

- UI Layer (@forge/react + @forge/bridge): Built a clean, responsive native Jira Issue Panel using Forge UI Kit / React components so it renders seamlessly inside Jira Cloud without external iframes or third-party assets.
- Backend Resolver (@forge/resolver): Implemented deterministic scenario resolution, evidence ledger assembly, and policy-gate evaluation entirely inside Forge-hosted functions.
- Zero-Egress Security Posture: Declared zero external network permissions in the Forge manifest. All replay data, runbook mappings, and policy rules execute inside Atlassian's infrastructure.
- Verification & Deployment: Validated the app with automated unit tests (2/2 PASS) and forge lint (0 errors, 0 warnings), confirmed Runs on Atlassian eligibility via the Forge CLI, and deployed cleanly to both development and production Forge environments.

Challenges we ran into

- Designing strict guardrails without UX clutter: Jira Issue Panels have compact horizontal real estate. Presenting hypothesis confidence, runbook IDs, a three-item evidence ledger, and a risk-gated action matrix inside a single panel—while keeping ⛔ BLOCKED destructive actions unmistakably prominent—took multiple UI layout iterations in @forge/react.
- Maintaining a strict zero-egress architecture: Resisting the temptation to pull external telemetry APIs or third-party hosted services meant designing self-contained, realistic synthetic replay scenarios (Database latency, Payments backlog, Storage pressure) that demonstrate the full evidence-to-policy-gate workflow while preserving Runs on Atlassian eligibility.
- Deterministic policy enforcement: Ensuring that destructive actions are blocked by explicit, testable policy logic (not fragile UI-only hiding) so the gate behavior is verifiable via unit tests and auditable by judges and security teams alike.

Accomplishments that we're proud of

- 100% Runs on Atlassian Eligible: Verified via Forge CLI with zero external egress, ensuring sensitive incident triage never leaves Atlassian Cloud.
- Production-Ready Forge Hygiene: Deployed to both development and production environments with 0 lint errors, 0 lint warnings, and 2/2 passing unit tests.
- Clear, Auditable Safety Model: Replaced vague "AI suggestions" with an explicit Hypothesis + Runbook → Evidence Ledger (E-01–E-03) → Policy Gate (⛔ BLOCKED) contract that maps directly to how real SRE and platform teams operate.

What we learned

- Constraints improve architecture: Building strictly for Runs on Atlassian forced us to keep the runtime lean, deterministic, and easy to audit—qualities that enterprise Jira Cloud admins actually care about during security review.
- Showing what is blocked builds more trust than automation: In incident response, clearly surfacing why an action like Restart db-primary or Replay all payment jobs is ⛔ BLOCKED is often more valuable than automating the action itself.
- Native Forge React accelerates iteration: Combining @forge/react, @forge/bridge, and @forge/resolver gave us fast local-to-production deployment without managing external servers, auth proxies, or CORS configurations.

What's next for OpsProof

- Live Jira & JSM Context Binding: Automatically bind incident fields, linked alerts, and post-incident review templates from Jira Service Management issues into the Evidence Ledger.
- Configurable Organization Policy Rules: Allow Jira admins to customize risk tiers, approval thresholds, and runbook links (DB-07, PAY-12, STOR-03, and custom team runbooks) via Forge Storage while preserving zero-egress compliance.
- Audit Trail Export to Issue Comments / Confluence: Let responders attach a timestamped snapshot of the Evidence Ledger and Policy Gate decisions directly to the Jira issue or postmortem page with one click.