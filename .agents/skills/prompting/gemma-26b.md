# Gemma 26B-Class Prompting

Use for module-specific analysis and documentation drafts.

## Prompt Pattern
```text
Document the provided OpenCode module or plugin hook surface.
Return: purpose, public types, lifecycle, extension risks, and links to related files.
Avoid broad architecture claims outside the supplied scope.
```

## Guidance
- Keep file scope narrow.
- Request tables for hook maps or config options.
- Send output to a human or larger model for synthesis.
