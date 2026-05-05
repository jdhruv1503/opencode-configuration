# OpenCode Dependency Graph

This graph is a practical map for plugin and configuration work. It emphasizes extension points rather than every internal implementation detail.

```text
opencode CLI/TUI
  -> config loader
    -> opencode.json / opencode.jsonc
    -> AGENTS.md and configured instruction files
    -> agents/*.md and commands/*.md
    -> plugin package specifiers
  -> server runtime
    -> project/worktree/session state
    -> model/provider registry
    -> permission system
    -> tool registry
    -> event bus
  -> plugin loader
    -> npm plugin installation via Bun cache
    -> local plugin files in config plugin directories
    -> @opencode-ai/plugin server hooks
    -> optional TUI plugin APIs
  -> SDK client
    -> sessions, messages, commands, shell, permissions
    -> generated API types from @opencode-ai/sdk
```

## Plugin-Relevant Flow
```text
opencode startup
  -> read config
  -> install configured npm plugins when needed
  -> load plugin modules
  -> call plugin server(ctx, options)
  -> collect returned hooks
  -> invoke hooks during chat, tool, permission, provider, shell, compaction, and event lifecycle
```

## Configuration-Relevant Flow
```text
global config directory ~/.config/opencode
  -> opencode.json
  -> instructions/**/*.md
  -> agents/*.md
  -> commands/*.md
  -> plugins/*.ts or npm plugin package names
```

## Extension Decision Guide
| Need | Preferred Extension Point |
| --- | --- |
| Persistent agent behavior | `instructions/**/*.md` or agent Markdown files. |
| Reusable user command | Markdown command file or verified TUI command plugin. |
| Agent-callable capability | Plugin custom tool via `tool(...)`. |
| Provider/model auth | `auth` and `provider` plugin hooks. |
| Model request shaping | `chat.params` or `chat.headers` hooks. |
| Permission policy | `permission.ask` hook. |
| Prompt/session context shaping | `experimental.chat.system.transform` or `experimental.session.compacting`. |
| UI surface | TUI plugin API after checking current loader behavior. |
