---
name: opencode-plugin-dev
description: Build, typecheck, document, publish, and enable OpenCode plugins using TypeScript, Bun, and @opencode-ai/plugin.
---

# OpenCode Plugin Development

Use this skill before creating or changing anything in `plugins/` or editing the `plugin` array in `opencode.json`.

## Verified SDK
- Package: `@opencode-ai/plugin@1.14.39`.
- Typecheck verified with Bun in `/tmp/opencode/plugin-sdk-check`.
- Exports: `Plugin`, `PluginInput`, `Hooks`, `tool`, `tool.schema`, server plugin types, and TUI plugin types under `@opencode-ai/plugin/tui`.

## Server Context
`PluginInput` includes:
- `client`: OpenCode SDK client.
- `project`, `directory`, `worktree`, `serverUrl`.
- `$`: Bun shell helper.
- `experimental_workspace.register(...)` for workspace adapters.

## Hook Map
| Hook | Use |
| --- | --- |
| `event` | Subscribe to OpenCode event bus events. |
| `config` | Observe effective config changes. |
| `tool` | Register custom agent-callable tools. |
| `auth` | Add provider authentication methods. |
| `provider` | Add or modify provider model metadata. |
| `chat.message` | Inspect or transform incoming user message output. |
| `chat.params` | Adjust temperature, topP, topK, max output tokens, and provider options. |
| `chat.headers` | Add provider request headers. |
| `permission.ask` | Decide permission request behavior. |
| `command.execute.before` | Inject command context before command execution. |
| `tool.execute.before` | Modify tool arguments before execution. |
| `tool.execute.after` | Modify tool result title, output, or metadata. |
| `tool.definition` | Modify tool descriptions and schemas sent to the model. |
| `shell.env` | Add environment variables for shell/tool execution. |
| `experimental.chat.messages.transform` | Transform chat history before model use. |
| `experimental.chat.system.transform` | Transform system prompt parts. |
| `experimental.session.compacting` | Add compaction context or replace compaction prompt. |
| `experimental.compaction.autocontinue` | Control automatic continuation after compaction. |
| `experimental.text.complete` | Modify text completion output. |

## Package Workflow
1. Copy `plugins/template-plugin/` to `plugins/<npm-name>/`.
2. Confirm npm and GitHub name availability.
3. Implement TypeScript with the smallest native hook surface that solves the task.
4. Run `bun install`, `bun run typecheck`, and `bun run build`.
5. Initialize the plugin as its own git repo and add it back here as a submodule.
6. Publish to npm.
7. Enable through the global config `plugin` array.
8. Tell the user OpenCode must restart.

## Safety Rules
- Do not add unpublished local plugin paths to active config unless the user explicitly asks for local-only testing.
- Do not create background daemons or external state files if an OpenCode hook can solve the problem.
- Ask before adding user-facing UI, slash commands, status indicators, or new agent-facing tools.
- Keep plugin README files synchronized with hooks, commands, config, and verification commands.

## Template
Start with @../../../plugins/template-plugin/README.md.
