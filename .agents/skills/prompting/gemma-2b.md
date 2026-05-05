# Gemma 2B-Class Prompting

Use for fast inventory tasks and simple classification.

## Prompt Pattern
```text
Classify each file path as config, plugin, docs, prompt, test, or unknown.
Return CSV with path, category, and one short reason.
```

## Guidance
- Avoid tasks requiring nuanced tradeoffs.
- Keep outputs schema-based.
- Batch small chunks and deduplicate later.
