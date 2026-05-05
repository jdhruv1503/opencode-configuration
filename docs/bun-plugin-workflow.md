# Bun Plugin Workflow

## Verified Baseline
- Bun version: `1.3.13`.
- SDK package tested: `@opencode-ai/plugin@1.14.39`.
- A temporary plugin importing `Plugin` and `tool` typechecked with `bunx tsc --noEmit`.

## Standard Commands
```bash
bun install
bun run typecheck
bun run build
```

## New Plugin Checklist
1. Create `plugins/<npm-package-name>/` from `plugins/template-plugin/`.
2. Confirm the npm package name and GitHub repository name are available.
3. Implement TypeScript hooks with `@opencode-ai/plugin`.
4. Typecheck and build with Bun.
5. Initialize the plugin folder as its own Git repository.
6. Add it back to this repository as a git submodule.
7. Publish to npm.
8. Add the npm package name to `opencode-global-config-symlink/opencode.json` under `plugin`.
9. Tell the user to restart OpenCode.
