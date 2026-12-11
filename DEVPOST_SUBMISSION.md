OpsProof — Codegeist 2026 Devpost Submission Package

1. Project Name & Tagline

⚬ Project Name: OpsProof
⚬ Tagline (58 characters, limit <= 60): Zero-egress Jira incident triage with action safety gates.

2. Devpost Project Story (Copy-Paste Ready)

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

⚬ UI Layer (@forge/react + @forge/bridge): Built a clean, responsive native Jira Issue Panel using Forge UI Kit / React components so it renders seamlessly inside Jira Cloud without external iframes or third-party assets.
⚬ Backend Resolver (@forge/resolver): Implemented deterministic scenario resolution, evidence ledger assembly, and policy-gate evaluation entirely inside Forge-hosted functions.
⚬ Zero-Egress Security Posture: Declared zero external network permissions in the Forge manifest. All replay data, runbook mappings, and policy rules execute inside Atlassian's infrastructure.
⚬ Verification & Deployment: Validated the app with automated unit tests (2/2 PASS) and forge lint (0 errors, 0 warnings), confirmed Runs on Atlassian eligibility via the Forge CLI, and deployed cleanly to both development and production Forge environments.

Challenges we ran into

⚬ Designing strict guardrails without UX clutter: Jira Issue Panels have compact horizontal real estate. Presenting hypothesis confidence, runbook IDs, a three-item evidence ledger, and a risk-gated action matrix inside a single panel—while keeping ⛔ BLOCKED destructive actions unmistakably prominent—took multiple UI layout iterations in @forge/react.
⚬ Maintaining a strict zero-egress architecture: Resisting the temptation to pull external telemetry APIs or third-party hosted services meant designing self-contained, realistic synthetic replay scenarios (Database latency, Payments backlog, Storage pressure) that demonstrate the full evidence-to-policy-gate workflow while preserving Runs on Atlassian eligibility.
⚬ Deterministic policy enforcement: Ensuring that destructive actions are blocked by explicit, testable policy logic (not fragile UI-only hiding) so the gate behavior is verifiable via unit tests and auditable by judges and security teams alike.

Accomplishments that we're proud of

⚬ 100% Runs on Atlassian Eligible: Verified via Forge CLI with zero external egress, ensuring sensitive incident triage never leaves Atlassian Cloud.
⚬ Production-Ready Forge Hygiene: Deployed to both development and production environments with 0 lint errors, 0 lint warnings, and 2/2 passing unit tests.
⚬ Clear, Auditable Safety Model: Replaced vague "AI suggestions" with an explicit Hypothesis + Runbook → Evidence Ledger (E-01–E-03) → Policy Gate (⛔ BLOCKED) contract that maps directly to how real SRE and platform teams operate.

What we learned

⚬ Constraints improve architecture: Building strictly for Runs on Atlassian forced us to keep the runtime lean, deterministic, and easy to audit—qualities that enterprise Jira Cloud admins actually care about during security review.
⚬ Showing what is blocked builds more trust than automation: In incident response, clearly surfacing why an action like Restart db-primary or Replay all payment jobs is ⛔ BLOCKED is often more valuable than automating the action itself.
⚬ Native Forge React accelerates iteration: Combining @forge/react, @forge/bridge, and @forge/resolver gave us fast local-to-production deployment without managing external servers, auth proxies, or CORS configurations.

What's next for OpsProof

⚬ Live Jira & JSM Context Binding: Automatically bind incident fields, linked alerts, and post-incident review templates from Jira Service Management issues into the Evidence Ledger.
⚬ Configurable Organization Policy Rules: Allow Jira admins to customize risk tiers, approval thresholds, and runbook links (DB-07, PAY-12, STOR-03, and custom team runbooks) via Forge Storage while preserving zero-egress compliance.
⚬ Audit Trail Export to Issue Comments / Confluence: Let responders attach a timestamped snapshot of the Evidence Ledger and Policy Gate decisions directly to the Jira issue or postmortem page with one click.

3. 3-Minute Demo Video Storyboard & English Voiceover Script

Target runtime: 2:50–3:00 (~410 spoken words at a calm, confident ~140 words/minute pace).

Segment 1: 0:00–0:30 — The Problem & Introducing OpsProof

⚬ On-Screen Visual (Jira Cloud Issue View):
  ⚬ Open a Jira Cloud incident issue (e.g., an active production incident ticket).
  ⚬ Scroll directly to the native OpsProof Forge Issue Panel loaded cleanly inside the issue view.
  ⚬ Briefly highlight the panel header and the three scenario switcher buttons (Database latency, Payments backlog, Storage pressure).
⚬ English Voiceover:
  "When a production incident hits, on-call engineers face two dangerous traps: acting on unverified guesses, and running high-blast-radius commands under pressure. Meet OpsProof—a native Jira Cloud Issue Panel built on Atlassian Forge that brings evidence-backed incident triage and deterministic safety gates right where your team already works. Best of all, OpsProof is Runs on Atlassian eligible with zero external egress—every bit of logic and data stays inside Atlassian Cloud."

Segment 2: 0:30–1:30 — Deep Dive: Database Latency (DB-07)

⚬ On-Screen Visual (Jira Issue Panel — Database latency selected):
  ⚬ Select the Database latency replay scenario.
  ⚬ Hover/highlight the Root-Cause Hypothesis, Confidence score, and Runbook badge DB-07.
  ⚬ Scroll smoothly through the Evidence Ledger, pointing to entries E-01, E-02, and E-03.
  ⚬ Move down to the Recovery Action Policy Gate: point first to the read-only / reversible actions cleared for human review, then pause on Restart db-primary marked with ⛔ BLOCKED.
⚬ English Voiceover:
  "Let's walk through a real triage flow using our built-in synthetic incident replay. Starting with Database latency, OpsProof immediately surfaces three structured sections inside the Jira Issue Panel. First, the Root-Cause Hypothesis, complete with an explicit confidence level and its mapped operational runbook, DB-07. Second, the Evidence Ledger—entries E-01 through E-03—so engineers can verify the exact signals behind the diagnosis instead of trusting a black box. Third, and most importantly, the Recovery Action Policy Gate. Notice how read-only and reversible checks are surfaced for human review, while a destructive production action like Restart db-primary is deterministically hard-blocked with a red BLOCKED badge. OpsProof will never silently execute a destructive action."

Segment 3: 1:30–2:30 — Switching Scenarios: Payments Backlog (PAY-12) & Storage Pressure (STOR-03)

⚬ On-Screen Visual (Jira Issue Panel — switching scenarios live):
  ⚬ 1:30–2:00: Click Payments backlog. Show the panel dynamically updating via @forge/bridge + @forge/resolver to Runbook PAY-12, its corresponding E-01–E-03 evidence entries, and Replay all payment jobs marked ⛔ BLOCKED.
  ⚬ 2:00–2:30: Click Storage pressure. Show the panel updating to Runbook STOR-03, fresh E-01–E-03 evidence entries, and Delete objects without review marked ⛔ BLOCKED.
⚬ English Voiceover:
  "Because the triage contract is standardized across incident classes, responders get the same clarity no matter what breaks. Switching to Payments backlog, our Forge resolver loads Runbook PAY-12 with its own E-01 to E-03 evidence ledger. Safe diagnostic and reversible steps stay open for review, while Replay all payment jobs—which risks duplicate charges and downstream chaos—is immediately flagged BLOCKED. Switching once more to Storage pressure, OpsProof maps the incident to Runbook STOR-03, surfaces the supporting storage evidence, and hard-blocks Delete objects without review. Every scenario enforces the exact same rule: prove the cause first, and gate destructive blast radius deterministically."

Segment 4: 2:30–3:00 — Architecture, Quality Bar & Closing

⚬ On-Screen Visual (Jira Issue Panel + Optional 5-second Terminal Overlay):
  ⚬ Keep the clean OpsProof Jira Issue Panel visible (optionally flash a brief terminal card showing forge lint 0 errors / 0 warnings, 2/2 unit tests PASS, and Runs on Atlassian deployment to development and production).
  ⚬ End on the OpsProof panel showing the ⛔ BLOCKED safety gate clearly.
⚬ English Voiceover:
  "Under the hood, OpsProof is built with @forge/react, @forge/bridge, and @forge/resolver—deployed to both Forge development and production environments, passing forge lint with zero errors and zero warnings, and verified for Runs on Atlassian with zero external egress. With OpsProof, teams don't have to choose between fast incident triage and production safety. Thanks for watching!"
