# Research Sources

This file records the sources used to initialize the repository knowledge base.

## Context7 Skills
| Source | Installed Skill | Use |
| --- | --- | --- |
| `/getsentry/skills` | `agents-md` | Best practices for concise `AGENTS.md` files. |
| `/affaan-m/everything-claude-code` | `rules-distill` | Skill-to-rule distillation workflow. |

## OpenCode Documentation
| Library | Findings |
| --- | --- |
| `/websites/opencode_ai` | `opencode.json` supports `instructions`, `plugin`, `agent`, `command`, and TUI config through `tui.json`. Agents and commands can be Markdown files in config directories. |
| `/websites/opencode_ai_plugins` | Plugins are TypeScript or JavaScript modules exporting functions that receive OpenCode context and return hooks. Npm plugins are listed in the `plugin` array and installed with Bun at startup. |
| Local `@opencode-ai/plugin@1.14.39` package | Verified current type exports for `Plugin`, `PluginInput`, `Hooks`, custom `tool`, `AuthHook`, `ProviderHook`, workspace adapters, and TUI plugin APIs. |

## Prompting And Agent Docs
| Source | Finding |
| --- | --- |
| OpenAI Codex AGENTS.md docs | Keep repo instructions concise, path-backed, and layered by directory. |
| OpenAI Codex customization docs | Use `AGENTS.md` for durable rules, skills for repeatable specialized workflows, and MCP/plugins for external integrations. |
| Google Gemini API docs | Rate limits are tier and project dependent, measured by RPM, TPM, and RPD, and must be checked in AI Studio for active project-specific values. |

## Gaps
- Exact Google AI Studio limits for future Gemma 4 variants were not hardcoded because Google documents active limits as project and model dependent.
- TUI plugin package loading patterns should be rechecked before publishing a user-facing TUI extension.
