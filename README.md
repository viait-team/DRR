# DRR — Deep Research & Reasoning

Portable, `agentskills.io`-compliant agent skill repository for **Deep Research & Reasoning (`deep-research-reasoning`)**, packaged for direct installation from GitHub across major AI coding agents — using the same multi-client plugin layout as `google-gemini/demolab`.

## Three Core Pillars

1. **Counter-argument** — actively steelman the strongest opposing evidence instead of collecting confirming snippets.
2. **Enhance the claim** — narrow, quantify, and bound vague claims with baseline, scope, and limits.
3. **Extrapolate soundly** — check source assumptions against your real problem (`Matches` / `Differs` / `Unknown`), adapt the mechanism (not the recipe), and name one executable local falsification test.

## Install

### Antigravity
```bash
agy plugin install https://github.com/viait-team/DRR
```

### Skills CLI (cross-client)
```bash
npx skills add viait-team/DRR --skill deep-research-reasoning
```

### Claude Code
```bash
/plugin marketplace add viait-team/DRR
/plugin install drr@drr
```

### Cursor
```bash
/add-plugin viait-team/DRR
```

### Codex
```bash
codex plugin marketplace add viait-team/DRR
codex plugin add drr@drr
```

### NCode
Add `viait-team/DRR` (pinned to a release tag/commit SHA) to `external_skills/skills.manifest.json`, then run `.\external_skills\install_skills.ps1`.

## Host Capability Mapping

`SKILL.md` stays host-agnostic. Each client maps its own tools:

| Generic Capability in `SKILL.md` | NCode | Antigravity | Claude Code / Codex / Cursor |
|---|---|---|---|
| Parallel read-only web research subagents | `delegate_subtask` (`role: "research"`, `web_search`) | `research` subagent + web search | Native subagent / search tool |
| Read bundled reference files | `read_file` | `read_file` | Native file-read tool |

## Versioning & Checks

Run the zero-dependency conformance linter before tagging a release:

```bash
node scripts/lint_skills.mjs
```

Pin downstream installs by release tag (e.g., `v0.1.0`) or full commit SHA rather than an unpinned branch.

## License

Apache-2.0 — see [LICENSE](LICENSE).
