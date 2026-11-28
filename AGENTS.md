# Notes for AI agents

## GitHub Actions changes of 2026-11-28 — check these first

On 2026-11-28 this repo's GitHub Actions were changed to cut Actions cost and fix failing jobs (approved by Ildar). **If a workflow here fails, data looks stale, or you are about to change a workflow, first check whether one of these changes is the cause, then fix or revert it:**

- Actions moved to their Node 24 majors (`checkout@v7`, `setup-python@v7`, `setup-node@v7`, …). If an action step breaks, compare with the previous major.

Full record for all repos — why, commits, how to check, how to revert: Common Brain note `cross-project/github-actions-changes-2026-11-28.md` (GitHub `einhellcentralasia/ai_common_brain`, folder `obsidian/`).
