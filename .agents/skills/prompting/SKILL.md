---
name: model-mixture-prompting
description: Choose model roles and write model-specific prompts for Gemma/Gemini-style model mixtures while keeping rate-limit assumptions current.
---

# Model Mixture Prompting

Use this skill when designing multi-model analysis or documentation workflows.

## Rate-Limit Policy
- Do not hardcode Google AI Studio limits in prompts or configs.
- Google documents limits as project, tier, and model dependent; verify active RPM, TPM, and RPD in AI Studio before running high-volume workflows.
- Treat preview or experimental models as more constrained unless AI Studio shows otherwise.

## Mixture Strategy
| Model Class | Best Use | Prompt Style |
| --- | --- | --- |
| Gemma 31B-class | Architecture synthesis, conflicting evidence resolution, final verification. | Ask for tradeoffs, assumptions, and confidence. |
| Gemma 26B-class | Module-level documentation and focused code reading. | Provide exact file scope and requested output schema. |
| Gemma 2B-class | Fast scans, keyword classification, simple summaries. | Use short tasks with deterministic labels. |

## Model-Specific Files
- @gemma-31b.md
- @gemma-26b.md
- @gemma-2b.md

## Workflow
1. Use smaller models for inventory and candidate extraction.
2. Use mid-sized models for scoped writeups.
3. Use larger models for cross-file synthesis and final contradiction checks.
4. Compact context at phase boundaries and store only synthesized findings.
