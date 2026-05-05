---
name: prompt-engineering-meta
description: Write high-signal agent instructions, AGENTS.md files, skills, and Markdown knowledge base files with progressive disclosure and validation checklists.
---

# Prompt Engineering Meta Skill

Use this skill when writing `AGENTS.md`, global instructions, or new `.agents/skills` content.

## AGENTS.md Rules
- Keep root instructions concise, actionable, and path-backed.
- Prefer command tables and exact paths over prose.
- Put durable repo behavior in `AGENTS.md`; put detailed reusable workflows in skills.
- Avoid duplicate instructions across nested files.
- Update instructions only for recurring or high-impact behavior, not one-off preferences.

## Perfect Markdown Files For Agents
| Requirement | Check |
| --- | --- |
| Clear trigger | Frontmatter `description` says when to use the file. |
| Fast path first | The first section gives the minimal answer or workflow. |
| Progressive disclosure | Deeper details are linked with `@` references instead of pasted. |
| Operational language | Bullets say what to do, not why quality matters. |
| Verifiable finish | Include commands, checklists, or challenge questions where relevant. |
| Context efficiency | Split unrelated topics into separate files. |

## Skill Template
```markdown
---
name: short-skill-name
description: Use when ...
---

# Skill Title

## Fast Path
- ...

## Workflow
1. ...

## Verification
- ...

## Related
- @../other-skill/SKILL.md
```

## Consistency Checklist
- Does `AGENTS.md` route to the skill instead of duplicating it?
- Does the skill include enough context to act without broad repo search?
- Are any secrets, credentials, or private account details excluded?
- Does each linked file exist?
- Is any model- or provider-specific advice isolated in @../prompting/SKILL.md?
