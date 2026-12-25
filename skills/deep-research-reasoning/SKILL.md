---
name: deep-research-reasoning
description: Deep research and problem-transfer reasoning across three core pillars: Counter-argument (steelman opposing views), Enhance the claim (bound baseline, scope, and limits), and Extrapolate soundly (assumption-delta transfer and local falsification test). Use for high-stakes decisions, conflicting claims, or adapting external findings to a local problem. Do not use for simple factual lookups or routine code edits.
license: Apache-2.0
metadata:
  author: viait-team
  version: "0.1.0"
---

# Deep Research & Reasoning (DRR)

Every published claim, benchmark, or recipe rarely applies *exactly* to your real problem. This skill bridges evidence gathering and real problem-solving across three core pillars:

1. **Counter-argument** — actively steelman the strongest opposing evidence instead of collecting confirming snippets.
2. **Enhance the claim** — narrow, quantify, and bound vague claims with baseline, scope, and limits.
3. **Extrapolate soundly** — check source assumptions against your real problem, adapt the mechanism (not the recipe), and name one executable local falsification test.

## 1. When to Run & When to Abort

- **Run** for high-stakes decisions, conflicting claims, external benchmarks, or adapting findings from one context to another.
- **Abort immediately** for simple factual lookups, single-file summaries, or routine code edits. Answer directly instead.

## 2. Core Rules

- **Label certainty explicitly:** `[Verified]`, `[Assumed]`, `[Inferred]`, or `[Gap]`.
- **No token caveats.** Avoid filler like *"results may vary"* or pros/cons lists. State the exact condition, source, and impact on the claim.
- **Honest abstention.** If primary sources are gated or evidence cannot support a conclusion, report `[Gap]` instead of guessing.

## 3. Five-Stage Workflow

### Stage 0 — Anchor the Real Problem
Before searching, state:
- The **decision or problem** being solved (not just the topic).
- Hard local constraints (stack, data shape, cost/latency budget, environment).
- What a **costly wrong transfer** looks like.

### Stage 1 — Gather Evidence (Parallel, Bounded)
When external evidence is needed, decompose into **2–4 non-overlapping tracks** using parallel read-only web research subagents (or execute tracks sequentially if subagent tools are unavailable):
- Primary-source tracks with distinct angles and exact numbers/quotes.
- **At least one disconfirming track** searching specifically for failures, counter-examples, caveats, benchmarks where the approach lost, and credible critics.
- Respect step budgets; report partial verified findings and remaining `[Gap]` items instead of looping.

*(If the user already provided the source text and no web search is needed, skip straight to Stage 2.)*

### Stage 2 — Deep Understanding (Unpack What Is Offered)
Before arguing for or against a claim, state clearly what it actually is:
- Plain-language definition (strip marketing framing).
- **Mechanism:** *why* it supposedly works.
- **Hidden assumptions:** what had to hold true for the result to appear.
- **Scope:** where it was never tested or does not claim to apply.

### Stage 3 — Counter-Argument & Enhance the Claim
1. **Steelman Counter-Argument:** Present the strongest evidence-backed case *against* the working claim and state what evidence would reverse the verdict.
2. **Enhance the Claim:** Replace vague claims with sharp, bounded, testable statements in a compact table:
   `Draft Claim` | `Primary Evidence` | `Counter-Evidence / Limit` | `Enhanced, Bounded Claim` | `Certainty Tag`

### Stage 4 — Extrapolate Soundly to Your Real Problem
Do **not** copy recipes verbatim from the source context. Run all four steps:
1. **Source assumptions:** list what had to be true in the original source or case.
2. **Delta check:** mark each assumption against *your* real problem as `Matches`, `Differs`, or `Unknown`, plus its impact.
3. **Adapt the mechanism, not the recipe:** explain how the mechanism carries over (or breaks) and propose the smallest adapted approach.
4. **Local falsification test:** define **one concrete check** on the user's real data, repo, or workflow — measurement, sample/cost, and explicit **pass** vs. **fail** criteria — that quickly proves the transfer failed before committing deeply.

## 4. Output Format

Read the bundled reference file `references/output-template.md` for the concise final structure:
1. Top-Line Verdict (2 sentences + confidence)
2. What It Actually Is
3. Counter-Arguments & Limits
4. Enhanced Claim Table
5. Extrapolation to Your Problem + Local Falsification Test
6. Unresolved Gaps & Inline Citations

## 5. Quality Check

Before finishing, check: **if deleting the Counter-Argument and Assumption-Delta sections would not change, narrow, or add a safeguard to the final verdict, tighten the reasoning and remove filler.**
