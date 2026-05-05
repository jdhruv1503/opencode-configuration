---
name: knowledge-validation
description: Validate that the OpenCode knowledge base can answer architecture, plugin, configuration, and prompting questions using repo skills and docs.
---

# Knowledge Validation

Use this skill after changing `AGENTS.md`, `.agents/skills/`, `docs/`, or plugin templates.

## Method
1. Load the relevant skill for each question.
2. Answer using only repository skills and docs unless the question asks for current external docs.
3. Cite the file that supports each answer.
4. Mark gaps as documentation issues.

## Challenge Questions
Use @challenge-questions.md.

## Pass Criteria
- Answers identify the right extension point.
- Answers distinguish active global config from tracked repository docs.
- Plugin answers mention Bun, npm publication, `plugin` array enablement, and restart.
- Prompting answers avoid hardcoded Google AI Studio limits.
