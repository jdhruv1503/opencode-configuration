# Opencode Configuration & Knowledge Hub

This repository documents and maintains a modular OpenCode setup. It keeps the active global configuration reachable through `opencode-global-config-symlink`, stores reusable agent knowledge in `.agents/skills/`, and provides a verified TypeScript plugin template under `plugins/template-plugin`.

## Quick Map
| Path | Description |
| --- | --- |
| `AGENTS.md` | Root instructions for coding agents working in this repo. |
| `.agents/skills/` | Structured skills for OpenCode architecture, plugins, config, prompting, and validation. |
| `docs/` | Research notes and OpenCode dependency graph. |
| `plugins/template-plugin/` | Boilerplate for new `@opencode-ai/plugin` packages. |
| `opencode-global-config-symlink/` | Symlink to `~/.config/opencode`. |

## Verified Tooling
- `bun` is installed and was verified with `@opencode-ai/plugin@1.14.39` in a temporary TypeScript project.
- `ctx7` is installed and was used to fetch current OpenCode configuration and plugin documentation.
- The active global OpenCode config has an `instructions` glob for `instructions/**/*.md` and keeps npm plugins in the `plugin` array.

## Important Note
`opencode-global-config-symlink` is committed as a symlink. Files created inside it modify the local global OpenCode configuration but are not separate tracked files in this repository.
