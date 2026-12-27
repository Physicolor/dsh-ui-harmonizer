import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";
//#region src/index.ts
/** Expose only a routing summary until DSH requests the guide by name. */
function apply(ctx) {
	ctx.inject?.(["skills"], (scope) => {
		const skills = scope.get("skills");
		if (typeof skills?.registerProvider !== "function") return;
		const dir = new URL("../design/", import.meta.url);
		const guide = new URL("SKILL.md", dir);
		const summary = {
			name: "dsh-plugin-design",
			description: "开发或检查 DeepSeek Harness 插件界面时，按需查找插槽、设置行、输入栏、侧栏及 Button、Switch 示例。DSH plugin UI design.",
			source: "bundled",
			provider: "dsh-ui-harmonizer",
			invocation: {
				modelInvocable: true,
				userInvocable: true
			},
			resourceBase: {
				kind: "directory",
				path: fileURLToPath(dir).replace(/\\/g, "/")
			}
		};
		skills.registerProvider(() => ({
			name: summary.provider,
			async list() {
				return [{
					...summary,
					rank: 600,
					locator: summary.name
				}];
			},
			async get(candidate, options) {
				if (candidate.name !== summary.name || candidate.locator !== summary.name) return;
				const content = await readFile(guide, {
					encoding: "utf8",
					signal: options.signal
				});
				return {
					...summary,
					content: content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").trim()
				};
			}
		}));
	});
}
//#endregion
export { apply };
