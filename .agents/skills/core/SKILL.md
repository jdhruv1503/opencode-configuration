---
name: opencode-core
description: Understand the OpenCode runtime architecture, configuration flow, dependency graph, and where plugins hook into sessions, tools, providers, permissions, and the TUI.
---

# OpenCode Core Map

Use this skill before answering architecture questions or deciding where an OpenCode extension belongs.

## Fast Map
| Layer | Responsibility | Extension Surface |
| --- | --- | --- |
| CLI/TUI | User interaction, sessions, commands, keybinds, display. | TUI plugins, commands, `tui.json`. |
| Config loader | Reads global/project config, instructions, agents, commands, and plugins. | `opencode.json`, Markdown files, `plugin` array. |
| Server runtime | Owns sessions, model calls, permissions, tool execution, event bus. | Server plugin hooks. |
| SDK client | Type-safe control plane for sessions, messages, shell, permissions. | `@opencode-ai/sdk` through plugin context. |
| Plugin loader | Installs and loads npm/local plugins with Bun. | `@opencode-ai/plugin` modules. |

## Dependency Graph
Read @../../../docs/opencode-dependency-graph.md for the text graph.

## Plugin Decision Rule
- Use config/instructions for durable prompt behavior.
- Use Markdown agents or commands for user-selectable behavior.
- Use server plugin hooks for runtime interception or custom tools.
- Use TUI plugin APIs only when a visible UI or slash command registration is truly needed.

## Related Skills
- Plugin SDK details: @../plugins/SKILL.md
- Config rules: @../config/SKILL.md
- Prompting and skills: @../meta/SKILL.md
