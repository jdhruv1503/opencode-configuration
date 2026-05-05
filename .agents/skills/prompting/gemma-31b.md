# Gemma 31B-Class Prompting

Use for high-level architecture, complex hook selection, and final verification.

## Prompt Pattern
```text
You are verifying a proposed OpenCode configuration or plugin design.
Check for mismatches with documented OpenCode extension points, missing restart or publish steps, and context bloat.
Return findings ordered by severity with file or section references.
```

## Guidance
- Provide synthesized evidence, not raw dumps.
- Ask for explicit assumptions and confidence.
- Use for final review after smaller models finish scanning.
