---
name: opencode-config
description: Maintain this repository's OpenCode global config symlink, instructions, agents, commands, plugin loading, gitignore policy, and config cleanliness.
---

# OpenCode Configuration

Use this skill before editing `opencode-global-config-symlink/`, `opencode.json`, global instructions, agents, or commands.

## Symlink
- `opencode-global-config-symlink` is a symlink to `~/.config/opencode`.
- Preserve it unless the user explicitly asks to replace it.
- Files created inside the symlink affect the active machine config but are not individually tracked because Git tracks the symlink itself.

## Current Global Config
`opencode.json` should stay small:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "instructions": ["instructions/**/*.md"],
  "plugin": ["@guard22/opencode-multi-auth-codex@1.2.0"]
}
```

## File-Based Configuration
| Feature | Preferred Location |
| --- | --- |
| Shared prompt snippets | `instructions/**/*.md` |
| Agents | `agents/*.md` |
| Commands | `commands/*.md` |
| Npm plugins | `plugin` array in `opencode.json` |
| Local plugin experiments | `plugins/*.ts` inside config only for explicit local testing |

## Instruction File Rules
- First line should be a one-line summary comment or heading.
- Keep one behavioral concern per file.
- If an instruction belongs to a plugin, keep it in the plugin and inject through plugin hooks.
- Avoid duplicating large docs in system prompt; link to skills or docs instead.

## Cleanup Checklist
- No secrets in repo or global instructions.
- No `node_modules`, build output, or lock churn from local config dependencies committed.
- `opencode.json` uses `plugin`, not `plugins`.
- Restart OpenCode after changing plugins or global prompt loading.
