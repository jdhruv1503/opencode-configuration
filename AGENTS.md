# Opencode Configuration Hub

## Purpose
- This repository is the source of truth for OpenCode configuration, plugin development notes, and repo-specific agent skills.
- Keep root instructions concise. Put detailed workflows in `.agents/skills/` or `docs/`, then link to them.
- `opencode-global-config-symlink` points at `~/.config/opencode`; edits inside it change the active global OpenCode config on this machine.

## Start Protocol
- At task start, immediately load the relevant repo skill from `.agents/skills/` with the `skill` tool when available.
- If no skill is available in the current runtime, inspect `.agents/skills/*/SKILL.md` directly before making architecture or plugin decisions.
- Ask the user for design decisions unless they explicitly say to decide independently.

## Directory Map
| Path | Purpose |
| --- | --- |
| `.agents/skills/` | Repo skills for OpenCode internals, plugin development, config, prompting, and validation. |
| `.agents/rules/` | Lightweight reusable rules, including Context7 documentation lookup guidance. |
| `docs/` | Human-readable architecture notes, source summaries, and dependency graphs. |
| `plugins/` | Plugin workspaces and templates; real plugins should become git submodules before publication. |
| `opencode-global-config-symlink/` | Symlink to the active global OpenCode config directory. |

## Commands
| Task | Command |
| --- | --- |
| Verify Bun | `bun --version` |
| Check Context7 | `ctx7 --help` |
| Typecheck plugin template | `cd plugins/template-plugin && bun install && bun run typecheck` |
| Inspect global OpenCode config | `opencode-global-config-symlink/opencode.json` |

## Configuration Rules
- Do not define durable agents or commands inline in `opencode.json`; use Markdown files in `agents/` and `commands/` when possible.
- Load shared global prompt snippets through `instructions/**/*.md`, keeping each file granular and one-line summarized at the top.
- Instructions owned by a plugin belong in that plugin package and should be injected through OpenCode plugin hooks, not copied into global instructions.
- Keep active config minimal: `plugin` lists npm packages, `instructions` lists prompt files, and local dependencies stay out of this repo.

## Plugin Workflow
- Create a subfolder in `plugins/` using the intended npm package name.
- Verify the GitHub and npm package name before implementation.
- Develop with TypeScript and `@opencode-ai/plugin`; use Bun for install, typecheck, and build.
- Prefer OpenCode-native hooks, tools, commands, config, and TUI extension points over background processes or unmanaged external files.
- Before enabling a user-facing plugin, publish it to npm, add the npm package to the `plugin` array in `opencode.json`, and tell the user OpenCode must restart.
- Real plugin folders should be initialized as separate git repositories and added here as submodules after publication.
- Each plugin needs a README explaining purpose, hooks, commands/tools, config, test commands, and restart requirements.

## Knowledge Routing
| Need | Load |
| --- | --- |
| OpenCode architecture map | `.agents/skills/core/SKILL.md` |
| Plugin SDK hooks and package workflow | `.agents/skills/plugins/SKILL.md` |
| Global config and symlink rules | `.agents/skills/config/SKILL.md` |
| Prompt and Markdown instruction quality | `.agents/skills/meta/SKILL.md` |
| Model-specific prompting strategy | `.agents/skills/prompting/SKILL.md` |
| Knowledge validation challenge questions | `.agents/skills/tests/SKILL.md` |

## Definition Of Done
- Preserve the symlink unless the user explicitly asks to replace it.
- Run the narrowest relevant verification command and report anything skipped.
- Update `AGENTS.md`, affected skill files, and plugin READMEs when configuration or plugin workflow changes.
