import { type Plugin, tool } from "@opencode-ai/plugin"

type TemplateOptions = {
  label?: string
}

export const TemplatePlugin: Plugin = async ({ directory }, options) => {
  const pluginOptions = options as TemplateOptions | undefined
  const label = pluginOptions?.label ?? "template-plugin"

  return {
    tool: {
      template_status: tool({
        description: "Return a status message from the template plugin.",
        args: {
          detail: tool.schema.string().default("ready"),
        },
        async execute(args, context) {
          context.metadata({ title: "Template plugin status" })
          return {
            output: `${label}: ${args.detail} in ${directory}`,
            metadata: {
              label,
              worktree: context.worktree,
            },
          }
        },
      }),
    },
    "shell.env": async (_input, output) => {
      output.env.OPENCODE_TEMPLATE_PLUGIN = label
    },
    "experimental.session.compacting": async (_input, output) => {
      output.context.push(`Template plugin active: ${label}`)
    },
  }
}

export default TemplatePlugin
