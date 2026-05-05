# Knowledge Validation Challenge Questions

## Architecture
1. Which OpenCode layer should be changed to add an agent-callable capability that does not need UI?
2. Where should a visible TUI command or status indicator be implemented?
3. Why is `opencode-global-config-symlink/instructions/foo.md` active locally but not tracked as a standalone repository file?

## Configuration
4. What key enables npm plugins in `opencode.json`?
5. Where should durable global prompt snippets live?
6. Why should plugin-owned instructions not be copied into global `instructions/`?

## Plugin Development
7. What commands verify a TypeScript plugin template?
8. Which hook modifies model temperature before a provider request?
9. Which hook changes shell environment variables for tool execution?
10. What must happen after adding a published plugin to global config?

## Prompting
11. When should a 2B-class model be used in the documented model mixture?
12. Why should Google AI Studio rate limits be checked live instead of stored as fixed numbers?

## Expected Evidence Files
- `AGENTS.md`
- `.agents/skills/core/SKILL.md`
- `.agents/skills/plugins/SKILL.md`
- `.agents/skills/config/SKILL.md`
- `.agents/skills/prompting/SKILL.md`
- `docs/opencode-dependency-graph.md`
