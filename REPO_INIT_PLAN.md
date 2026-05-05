# Project Plan: Opencode Configuration & Knowledge Hub

## Implementation Status
- Local Git repository is initialized on `main` and connected to public GitHub repo `jdhruv1503/opencode-configuration`.
- Foundation directories are present: `.agents/skills/`, `plugins/`, `docs/`, and global config `instructions/`, `agents/`, and `commands/` directories behind the symlink.
- `ctx7` was used to install and inspect `agents-md` and `rules-distill` skills and to fetch OpenCode config/plugin documentation.
- Bun and `@opencode-ai/plugin@1.14.39` were verified with a temporary TypeScript plugin typecheck.
- Approved optional improvements implemented: validation suite, plugin template, and dependency graph.
- Not implemented by design: prompt versioning, because it was not selected for this pass.

This plan outlines the transformation of the `opencode-configuration` repository into a comprehensive knowledge base and configuration center for the `opencode` environment.

## Goal
Create a workspace where any agent can perfectly understand `opencode`'s architecture, functions, and plugin system, enabling them to extend `opencode` with high-quality plugins while maintaining a clean, consistent system prompt and minimal context usage.

---

## Phase 1: Foundation & Structural Setup
**Objective:** Establish the physical and documented foundation of the repository.

### 1.1 Polishing `AGENTS.md`
- [ ] **Initial Research via `ctx7`**:
    - [ ] Install and analyze skills for "agents md" and "agent rules" using `ctx7 skill install`.
    - [ ] Extract best practices for writing `AGENTS.md` in this specific folder context.
    - [ ] Store these extracted rules for use in Phase 3 (Meta Prompting).
- [ ] Rewrite `AGENTS.md` to clearly explain the repository's purpose.
- [ ] Implement a professional, well-structured format (headings, tables, clear lists).
- [ ] Incorporate specific instructions for agents on how to set up and maintain the repo.
- [ ] **Skill Integration**: Add an explicit directive in `AGENTS.md` instructing any agent starting work in this repo to immediately use the `skill` tool to load the knowledge base from `.agents/skills/`.
- [ ] Add "Design Decision" protocol: Always ask the user for design choices unless explicitly told to "figure something out".

### 1.2 Root Directory Setup
- [ ] Create `.agents/skills/` directory for specialized knowledge.
- [ ] Create `plugins/` directory for custom extension development.
- [ ] Configure `.gitignore` to exclude `node_modules`, build artifacts, and local secrets.
- [ ] **Bun Workflow Verification**:
    - [ ] Verify `bun` installation.
    - [ ] Test a minimal plugin build/run cycle using `bun`.
    - [ ] Document the verified `bun` workflow in `AGENTS.md`.
- [ ] **Plugin Dev Workflow Integration**: Document the official lifecycle in the plan/AGENTS.md:
    - [ ] Create subfolder in `plugins/` (name matching npm/github package).
    - [ ] Develop using `@opencode-ai/plugin` SDK in TypeScript.
    - [ ] Initialize as a git submodule within the plugin folder.
    - [ ] Publish package to npm.
    - [ ] Enable by adding the package name to the `plugins` array in `opencode.json`.
    - [ ] Notify user that an opencode restart is required.
    - [ ] Document in plugin README and update `AGENTS.md` with plugin location/purpose.

### 1.3 Symlink Configuration Setup
- [ ] Create `opencode-global-config-symlink/instructions/` directory.
- [ ] Create `opencode-global-config-symlink/agents/` directory.
- [ ] Verify symlink integrity to `~/.config/opencode`.

---

## Phase 2: `opencode` Deep Dive & Knowledge Engineering
**Objective:** Systematically analyze the `opencode` codebase and documentation to build a hyper-linked knowledge base.

### 2.1 Tooling & Model Strategy
- [ ] **ctx7 Integration**: Use the `ctx7` API and CLI to find documentation. Use `ctx7 --help` to discover all available CLI capabilities for documentation and skill discovery.
- [ ] **Repo Analysis Strategy**:
    - [ ] Use `ctx7` to search for "repo understanding using subagents" or similar guides.
    - [ ] Establish a standardized "Skill Template" for subagents to follow when documenting their findings.
- [ ] Research Google AI Studio rate limits for Gemma 4 variants (31B, 26B, 2B).
- [ ] Design a "Model Mixture" strategy:
    - **31B**: High-level architecture, complex logic analysis, and final verification.
    - **26B**: Module-specific analysis and documentation drafting.
    - **2B**: Fast scanning, pattern identification, and basic file summaries.

### 2.2 Systematic Codebase Analysis (Prioritized)
- [ ] **CRITICAL: Plugin SDK Mapping**: Deeply analyze the `@opencode-ai/plugin` SDK. Map every interface, hook, and SDK function. This is the highest priority.
- [ ] **Architectural Mapping (Secondary)**: Use subagents (briefed on the Skill Template) to identify core loops, state management, and communication patterns. Only dive deep when needed for plugin implementation or specific user queries.
- [ ] **Functional Documentation**: analyze relevant major functions and classes.
- [ ] **Context Compaction Point 1**: 
    - [ ] Delete all temporary `ctx7` downloaded skills that are no longer needed.
    - [ ] Maintain `.agents` only with essential skills for plugin dev, config, and skill discovery.
    - [ ] Summarize initial findings and clear session history.

### 2.3 Knowledge Base Construction (Skills)
- [ ] **Modular Architecture**: Create subfolders within `.agents/skills/` (e.g., `core/`, `plugins/`, `tui/`, `config/`).
- [ ] **Progressive Disclosure**: Design skills so that basic information is presented first, with links to deeper, specialized files for complex details.
- [ ] **Hyper-linking**: Convert analysis into modular `.md` skill files. Use `@` linking to create a navigable web of knowledge.
- [ ] **Context Efficiency**: Ensure a clear separation of concerns across files so agents only load the specific context they need for the current task.
- [ ] Verify that an agent can traverse these links using the `skill` tool to answer complex architectural questions.

---

## Phase 3: Meta-Prompting & Skill Optimization
**Objective:** Develop a "Master Skill" for creating the highest quality prompts and instructions.

### 3.1 Prompt Engineering Research & Discovery
- [ ] **ctx7 Skill Review**: Use the `ctx7` skills CLI to search for, review, and analyze existing skills related to `opencode plugins`, `opencode setups`, or `opencode sdk`.
- [ ] **Selective Generation**: Generate new skills based on `ctx7` findings *only if* they are highly relevant and additive.
- [ ] Launch a research subagent to gather cutting-edge guides on:
    - Writing effective system prompts.
    - Model-specific prompting nuances (Gemma, etc.).
    - Agent-specific prompting strategies.
    - Structuring knowledge for LLM retrieval.
- [ ] Identify credible sources (official docs, academic papers, industry-leading blogs).

### 3.2 The "Master Skill" Network
- [ ] **Model-Specific Network**: Instead of a single file, create a network of MD files.
    - [ ] Create one MD file per model-specific prompting strategy (e.g., `prompting/gemma-31b.md`, `prompting/gemma-2b.md`).
    - [ ] Create a central `prompting/index.md` that links to these strategies.
- [ ] **Synthesis**: Integrate research and the "agents md/agent rules" findings from Phase 1 into `skills/meta/prompt-engineering.md`.
- [ ] Include guidelines for writing "Perfect MD files" for agents.
- [ ] Include a checklist for verifying system prompt consistency and context efficiency.
- [ ] **Context Compaction Point 2**: 
    - [ ] Delete all temporary `ctx7` downloaded skills that are no longer needed.
    - [ ] Maintain `.agents` only with essential skills for plugin dev, config, and skill discovery.
    - [ ] Archive research raw data; keep only synthesized skills.

---

## Phase 4: Finalization & Quality Assurance
**Objective:** Polish all documentation and verify the "Zero-to-Plugin" workflow.

### 4.1 Final `AGENTS.md` Overhaul
- [ ] Update `AGENTS.md` with the complete, verified guide for:
    - Configuring `opencode` in this workspace.
    - Writing and publishing plugins.
    - Adding plugins to the local config.
    - Using the `.agents/skills` knowledge base via the `skill` tool.

### 4.2 Workflow Verification
- [ ] **Test Case**: Attempt to create a new plugin from scratch using only the documentation in this repo.
- [ ] **Knowledge Test**: Ask a fresh agent complex questions about `opencode` internals and verify accuracy using the skills.

### 4.3 Final System Cleanup
- [ ] Review `opencode.json` and `tui.json` for cleanliness.
- [ ] Ensure the agent system prompt is lean and refers to the skills rather than containing redundant info.



---

## Proposed Additional Improvements (Awaiting User Confirmation)

1. **Knowledge Validation Suite**: Create a `skills/tests/` directory containing a set of "Challenge Questions". An agent must be able to answer these correctly using the skills to prove the knowledge base is current and complete.
2. **Prompt Versioning**: Implement a lightweight versioning system for the `instructions/` folder to track how system prompt changes affect agent behavior.
3. **Plugin Gold Standard Template**: Create a high-quality, fully documented boilerplate plugin in `plugins/template-plugin` to serve as the primary reference for new development.
4. **Dependency Graph**: Create a text-based graph of the `opencode` internal module dependencies to help agents understand the impact of changes.
