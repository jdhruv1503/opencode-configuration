The folder opencode-global-config-symlink is a symlink into ~/.config/opencode. Modifying files here will modify the OpenCode configuration for all agents. The structure of this folder:

- opencode-global-config-symlink/instructions/:  instructions you will write. they are added in order from config, to create the total system prompt. keep in mind overall context.
- opencode-global-config-symlink/opencode.json: global opencode config
- opencode-global-config-symlink/agents/: folder with agents defined in md files
- etc etc, look at opencode docs and fill this in.

Look at the schema and use it to fill in this doc. (for opencode.json)
Same for tui.json

Always define agents, commands in folders with md, not in the config json. Define instructions granularly through rules/file.md and include them in instructions array in config. Don't use agents md. You can create subfolders in instructions folder as well to further organize if needed.

Now, if you need to create custom tools, custom providers, etc., here is the workflow:

- create a subfolder in plugins/
- the name of the subfolder will be name of the plugin you create, so ensure it is available in github using gh and in npm. Example name: opencode-google-ai-studio-provider
- create a plugin as per @opencode-ai/plugin SDK. This plugin should work with opencode - make sure it does. use typescript. test if you can (not sure how this is done, look at existing plugins to find out)
- Look at plugins that are existing (browsing npm and git repos) to get an idea of how to implement such a plugin before implementing
- create a new git repo in the plugin folder. It will be a submodule of the git repo in this folder (parent git repo)
- publish npm package to npm. you will get the npm name
- add the npm package name to plugins array in opencode.json to enable it.
- the package will be enabled once opencode is reloaded. Use the corresponding slash command (if available to you). Alternatively, VERY IMPORTANT, inform the user that changes are pending and opencode has to be restarted to reapply.
- allow the user to reload and test the plugin. Work on feedback, if any.
- Document the plugin always. Have a readme in each plugin folder to explain in detail what it does and how it works. Also add a line to this file, explaining the location of plugin, what it does, and why it is there.
- Update that documentation and this agents md file on each plugin change.
- never add a local plugin folder to opencode config - we always push to npm and then let opencode pull the plugin and deps to keep deps clean
- plugins should always hook into opencode-native hooks/existing processes, and internal opencode config, and not external files/creating its own process, etc. This keeps things user friendly and clean. Unless there is no other choice. Always clarify with user on implementation details in specific case if confused about this.
- when managing context in a plugin (eg adding to system prompt), always ensure it makes sense. for example, for a cli plugin, if a agent will not have access to the cli, then you should ensure that the system prompt does not include any mention of it. If it has access, it should. If unclear, always ask user.

For rules of agents:

- Structure of instructions folder is up to you
- after deciding structure, add it here strictly - what is to be followed and when instrucitons are to be updated
- add descriptions (1 line) of each md file added here so you know what md file adds what instruction
- if an instruction is a part of plugin, it must be added to plugin folder and use the plugin hook to add the context. Do NOT add instruction directly to instructions folder.
- this lets you update plugin instructions when updateing plugin

For plugins that the user is intended to use:

- Make sure there is a clear slash command that can be used by user
- Ask always if user facing thing is to be added additionally (example, sidebar status, pop up message, etc)
- Ask always if a agent facing tool/mcp/instruction is to be added. Ask what.

Sometimes, you will have to check how opencode does something internally and how you can hook into it to modify/replace it. So, you should study the opencode repo, and document it comprehensively for your own use (the user will tell you how to do this)
in this repo, create a .agents/skills/ folder. Here, you will add skills pertinent to this repo. Ask user what to add.
