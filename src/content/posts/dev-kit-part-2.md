---
title: "My AI Dev Kit — Part 2: From Personal Tool to Team Standard"
pubDatetime: 2026-06-01T12:00:00-03:00
description: "How ai-dev-kit became stan-toolkit — multi-tool support, a two-layer architecture, and what happens when you want to share standards with a team."
featured: false
tags:
  - dev-kit
  - claude-code
  - tooling
  - productivity
---

[Part 1](/posts/dev-kit-part-1) ended with a working kit: a portable Claude Code setup that installs in seconds, loads my standards at every session start, and stops me from re-teaching the same rules to a model with no memory. It solved a solo problem.

Then I started working with a team.

The problem shifted. Not dramatically — the core insight from Part 1 still holds, that standards need to be codified somewhere persistent or they don't exist. But a team introduces two complications that a solo setup can't handle: not everyone uses the same AI tool, and you can't overwrite someone's personal config just because they cloned your repo.

That's what drove the evolution from `ai-dev-kit` to `stan-toolkit`.

## The multi-tool reality

When I built the original kit, Claude Code was the obvious choice — best context management, best slash command system, best integration with the kind of workflow I'd already settled into. But that's not a universal position. Some developers on a team use Codex. Some use OpenCode. A few use multiple tools depending on the task.

If standards only live in a Claude Code `CLAUDE.md`, they don't exist for anyone else. The standards become tool-specific by accident, which defeats the point.

The fix was to separate the instruction content from the tool-specific container:

```
standards/
  CODING.md          # tool-agnostic source of truth

agents/
  claude/
    CLAUDE.md        # thin wrapper that reads standards/
  codex/
    AGENTS.md        # same content, Codex format
  opencode/
    CLAUDE.md        # same content, OpenCode format
```

The `standards/CODING.md` is the canonical document. The agent files are thin wrappers — same rules, different formats. When a rule changes, you change it in one place and update the wrappers. No drift between tools.

## The two-layer model

The second complication is subtler. When you're working solo, installing your standards globally makes sense — your machine, your rules. When you're working with a team, you don't get to assume everyone wants the same global setup.

What I landed on is a model where personal and shared standards live at different layers and never conflict:

```
Global layer (personal toolkit)           Project layer (shared)
──────────────────────────────────        ────────────────────────────────────
~/.claude/CLAUDE.md  ← personal style     [project]/CLAUDE.md  ← project standards
~/.claude/commands/  ← personal commands  [project]/.claude/commands/  ← project commands
~/.claude/settings.json                   [project]/.claude/settings.json
```

The AI reads both simultaneously. They're additive, not competing. A developer's personal CLAUDE.md sets their general coding philosophy. The project's CLAUDE.md sets vocabulary, stack-specific rules, architecture constraints, and workflow conventions. Neither overwrites the other.

This also means a company or team can publish their own toolkit that installs at the project layer, without touching anyone's personal configuration. A developer using `stan-toolkit` personally and a company toolkit professionally gets both — the AI sees personal standards first, then project-specific context on top.

## The installer problem

The original `install-global.sh` was blunt. It checked if a file existed, and if so, it printed a message saying "this file already exists, merge manually" and moved on. That worked fine when I was the only user. It doesn't work when someone who's never seen the kit runs the script.

The new installer is interactive. For every file that already exists, it presents four options:

- **Skip** — nothing is touched
- **Reference** — saves the toolkit's version alongside the existing file with a `.stan` suffix, for reading later
- **Diff** — shows the differences in the terminal so you can decide what to merge
- **Replace** — overwrites, with a second confirmation required

Slash commands are the exception. They always install and update without asking — there's no good reason to preserve a stale command when a newer version exists, and conflicts there don't carry the same risk as overwriting a personal CLAUDE.md.

The interactive layer is implemented as a shared `lib/ui.sh` — ANSI colors, section headers, prompts. Small thing, but it made the difference between a script that feels like infrastructure and one that feels like a prototype.

## What didn't change

The core philosophy from Part 1 is unchanged:

> Human decides WHAT and WHY. AI decides HOW.

The standards that matter — functions between 4 and 20 lines, no `any` in TypeScript, early returns over nesting, atomic commits, never installing packages without confirmation — are still the same ones. The kit is still about making those rules impossible to forget across sessions and projects.

What changed is scope. The original kit was a personal habit encoded in files. The new one is designed to be the personal layer in a system where shared standards can sit on top without friction.

## What's next

The slash commands haven't changed significantly yet — they'll be the next thing to evolve. Specifically, `/start` and `/context` are still relatively generic, and I want to explore how much of the "re-orient after time away" problem can be automated further.

The [Falcon 9 Telemetry Dashboard](/posts/falcon9-dashboard-part-1/) is where both layers are getting their first real use in a project — personal standards from the toolkit, project standards layered on top.
