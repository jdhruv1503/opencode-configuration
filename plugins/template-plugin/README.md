# OpenCode Template Plugin

This is a starter package for published OpenCode plugins. Copy this directory to `plugins/<npm-package-name>/`, rename the package, and implement the smallest native hook surface required by the task.

## Commands
```bash
bun install
bun run typecheck
bun run build
```

## Workflow
1. Confirm the npm and GitHub package names are available.
2. Update `package.json` name, description, repository, author, and license.
3. Implement hooks in `src/index.ts`.
4. Document every tool, hook, config option, and user-facing behavior in this README.
5. Initialize this plugin folder as its own git repository.
6. Publish to npm.
7. Add the package name to `opencode-global-config-symlink/opencode.json` under `plugin`.
8. Restart OpenCode.

## Included Example
- Registers a custom tool named `template_status`.
- Adds a safe `shell.env` marker.
- Adds compaction context showing where plugin state should be summarized.

## Notes
- Do not enable local template paths in active config.
- Add user-facing slash commands or TUI surfaces only after confirming the desired UX with the user.
- If the plugin needs TUI APIs, verify current package loading behavior for `@opencode-ai/plugin/tui` before publishing.
