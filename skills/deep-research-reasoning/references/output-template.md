# DRR Output Template

Keep output concise, auditable, and labeled with certainty tags: `[Verified]`, `[Assumed]`, `[Inferred]`, `[Gap]`.

---

## 1. Top-Line Verdict
*(2 sentences: recommendation, confidence level, and the main condition that would change the decision.)*

## 2. What It Actually Is
- **Target problem & constraints:** ...
- **Cost of a wrong transfer:** ...
- **Definition & mechanism:** ...
- **Hidden assumptions & untested scope:** ...

## 3. Counter-Arguments & Limits
- Strongest evidence-backed case against the working claim.
- Conditions where the approach fails or degrades.
- **Flip condition:** exact evidence that would reverse the verdict.

## 4. Enhanced Claim(s)
| Draft Claim | Primary Evidence | Counter-Evidence / Limit | Enhanced, Bounded Claim | Tag |
|---|---|---|---|---|
| ... | ... | ... | ... | `[Verified]` / `[Inferred]` |

## 5. Transfer to Your Problem
| Source Assumption | Local Status (`Matches` / `Differs` / `Unknown`) | Impact | Adaptation (Mechanism, Not Recipe) |
|---|---|---|---|
| ... | ... | ... | ... |

- **Adapted approach:** *(smallest action suited to local reality).*
- **Local falsification test:**
  - Measurement & unit: ...
  - Sample / duration / cost: ...
  - **Pass:** ...
  - **Fail:** ...

## 6. Unresolved Gaps & Sources
- `[Gap]` items, gated sources, missing baselines or data.
- Inline clickable source citations.
