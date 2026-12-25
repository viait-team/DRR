# DRR Standalone Skill Repository — Implementation Plan

**Date:** 2026-12-25  
**Repository:** `https://github.com/viait-team/DRR.git` (`main`)  
**Local Clone:** `C:\AIPC\NAgent\DRR`  
**Format Standard:** https://agentskills.io/specification  
**Status:** Ready to Execute

---

## 0. Goal

Package **Deep Research & Reasoning (`deep-research-reasoning`)** as a standalone, vendor-neutral **`agentskills.io`** repository so any compliant AI coding agent — **NCode**, **Antigravity**, **Claude Code**, **Codex**, **Cursor**, and **Copilot** — can install the exact same version from a single source of truth.

Non-goals:
- No runtime server or external npm dependencies inside this repo.
- No host-specific tool names hardwired inside `SKILL.md` (host equivalents live in `README.md`).

---

## 1. Target Repository Layout

```text
DRR/
├── skills/
│   └── deep-research-reasoning/
│       ├── SKILL.md                       # Portable frontmatter + core DRR workflow
│       └── references/
│           └── output-template.md         # Concise structured report template
├── plugin.json                            # Root plugin manifest (name, version, license)
├── .agents/
│   └── plugins/
│       └── marketplace.json               # .agents marketplace convention
├── .claude-plugin/
│   ├── plugin.json                        # Claude Code plugin manifest
│   └── marketplace.json                   # Claude Code marketplace manifest
├── .codex-plugin/
│   └── plugin.json                        # Codex plugin manifest
├── .cursor-plugin/
│   └── plugin.json                        # Cursor plugin manifest
├── scripts/
│   └── lint_skills.mjs                    # Zero-dep agentskills.io conformance linter
├── docs/
│   └── DRR_skill_impl.md                  # This plan
├── .gitignore
├── LICENSE                                # Chosen license (e.g., Apache-2.0 or MIT)
├── PROVENANCE.md                          # Origin, changelog, version/commit policy
└── README.md                              # Install commands per client + host tool mapping
```

---

## 2. Implementation Phases

### Phase 1 — Repo Foundation & Portable Skill Content
**Deliverables:**
- `.gitignore` (OS artifacts, temp files, editor noise).
- `LICENSE` and `PROVENANCE.md`.
- `skills/deep-research-reasoning/SKILL.md`:
  - Seed from NCode's existing baseline (`C:\AIPC\NAgent\NCode\external_skills\packs\ncode-craft\deep-research-reasoning\SKILL.md`).
  - Make tool instructions **host-agnostic**: replace NCode-specific tool names (e.g., `delegate_subtask`, `read_file`, `web_search`) with generic capability language (*"parallel read-only web research subagents"*, *"read bundled reference files"*).
  - Verify YAML frontmatter conforms strictly to `agentskills.io`:
    - `name`: `deep-research-reasoning` (matches directory name, ≤ 64 chars, lowercase alphanumeric + hyphens).
    - `description`: 3-part trigger (*what it does | when to use | when NOT to use*), **≤ 500 chars** for portability across strict clients.
    - `license` and `metadata` (`author`, `version`).
  - Keep `SKILL.md` ≤ 500 lines / ~5,000 tokens.
- `skills/deep-research-reasoning/references/output-template.md` (single-level relative reference from `SKILL.md`).

**Verification:**
- Zero host-specific tool names remain inside `SKILL.md`.
- Frontmatter parses cleanly (no broken scalars or missing required fields).

---

### Phase 2 — Multi-Client Packaging Manifests
Emit thin manifests pointing at the single `skills/` tree (matching the proven `demolab` multi-client layout so one source of truth cannot drift):

1. `plugin.json` — root metadata (`name: "drr"`, `displayName: "Deep Research & Reasoning"`, `version: "0.1.0"`, `repository`, `license`, `keywords`).
2. `.agents/plugins/marketplace.json` — `.agents` convention discovery.
3. `.claude-plugin/plugin.json` + `.claude-plugin/marketplace.json` — Claude Code install support.
4. `.codex-plugin/plugin.json` — Codex install support.
5. `.cursor-plugin/plugin.json` — Cursor install support.

**Consistency rule:** Every manifest must carry the exact same `name`, `version`, `repository`, and `license` as root `plugin.json`.

**Verification:**
- All manifest files parse as valid JSON.
- Version string matches across all 5 manifest surfaces.

---

### Phase 3 — Zero-Dependency Linter & Docs
**Deliverables:**
- `scripts/lint_skills.mjs` (Node.js built-ins only; exit code `1` on failure):
  - Checks every folder under `skills/` contains `SKILL.md`.
  - Validates `name` format (≤ 64 chars, `^[a-z0-9]+(-[a-z0-9]+)*$`) and directory-name match.
  - Validates `description` present, non-empty, ≤ 500 chars (warns if missing negative trigger such as *"Do not use"*).
  - Validates `SKILL.md` ≤ 500 lines.
  - Checks relative `references/...` links exist and stay inside the skill directory (path-containment guard; max depth 1).
  - Validates all JSON plugin manifests parse cleanly and match root `plugin.json` `version`.
- `README.md`:
  - Concise overview of the 3 core DRR pillars (*Counter-argument*, *Enhance the claim*, *Extrapolate soundly*).
  - Install commands per client:
    ```bash
    npx skills add viait-team/DRR --skill deep-research-reasoning
    agy plugin install https://github.com/viait-team/DRR
    # Claude Code: /plugin marketplace add viait-team/DRR && /plugin install drr@drr
    # Cursor:      /add-plugin viait-team/DRR
    # Codex:       codex plugin marketplace add viait-team/DRR && codex plugin add drr@drr
    ```
  - Compact **host capability mapping table** (NCode, Antigravity, Claude Code, Codex, Cursor, Copilot) so `SKILL.md` stays portable.
  - Versioning note: pin by tag/commit SHA rather than unpinned `main`.

**Verification:**
- `node scripts/lint_skills.mjs` passes with exit code `0`.

---

### Phase 4 — Version Tag & Release Baseline
Unlike untagged repositories where `main` is a moving target, tag every release cleanly:
1. Commit Phases 1–3 to `main`.
2. Tag `v0.1.0` (`git tag -a v0.1.0 -m "Initial standalone DRR skill release"`).
3. Push `main` and tag (`git push origin main --tags`).
4. Record the full 40-char commit SHA for downstream pinning.

---

### Phase 5 — Multi-Client Installation & Verification
Verify the published repository end-to-end:

| Client | Check |
|---|---|
| **NCode** | Update `external_skills/skills.manifest.json` to reference `viait-team/DRR` (either pinned `source: "git"` with 40-char commit SHA + `--local-source` fallback, or vendored `source: "local"` with `upstreamCommit`). Run `install_skills.ps1`, verify `.installed-manifest.json` SHA-256 hash, discovery, description length, and `references/output-template.md` listing. |
| **Antigravity** | Install via `agy plugin install https://github.com/viait-team/DRR`, verify skill triggers on matching DRR prompt and does **not** trigger on a simple factual lookup. |
| **Second external client** | Verify install and routing in at least one additional client (Claude Code, Codex, Cursor, or Copilot). |

**Acceptance checklist:**
- Same `SKILL.md` runs across NCode + ≥ 2 external agents without modification.
- Triggers accurately on high-stakes / conflicting-claim / transfer prompts; abstains on simple factual lookups and routine edits.
- Output cleanly separates `[Verified]`, `[Assumed]`, `[Inferred]`, and `[Gap]` items and includes a steelman counter-argument, bounded claim table, assumption-delta transfer matrix, and one local falsification test.

---

### Phase 6 — Maintenance & Update Workflow
- Treat `SKILL.md` edits as code changes:
  - **Description edit** = routing change → re-check trigger vs. near-miss prompts.
  - **Body edit** = behavior change → re-check output quality on 2–3 real prompts.
- Bump `version` consistently across all manifests, re-run `node scripts/lint_skills.mjs`, and create a new git tag (`v0.x.y`).
- Keep `NCode` pinned to an explicit tag/commit SHA — never auto-update blindly from `main`.

---

## 3. Decisions to Confirm Before Starting Phase 1

1. **License:** `Apache-2.0` (matches `demolab` / permissive enterprise use) or `MIT` (simpler)?
2. **Author metadata:** `"viait-team"` or another author name in `plugin.json` and `SKILL.md`?
3. **NCode integration mode (Phase 5):** `source: "git"` pinned to full 40-char commit SHA (with `--local-source` override) vs. vendored `source: "local"` snapshot in `external_skills/packs/`?
4. **Repo visibility:** Keep `viait-team/DRR` private while refining, then flip public for zero-auth multi-agent installs?
