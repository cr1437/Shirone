/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "shizako",
		title: "Shizako",
		summary:
			"猫耳看板娘的系统权限助手：免 Root 也能用特权 API，兼容 Shizuku-API 生态，官方 SDK 应用零改动直连。",
		summaryEn:
			"A cat-eared mascot system-privilege assistant: privileged APIs without root, Shizuku-API ecosystem compatibility, and zero-change access for official SDK apps.",
		category: "android",
		phase: "shipped",
		technologies: ["Kotlin", "Java", "Android"],
		iconImage: "/images/projects/shizako-icon.png",
		featured: true,
		repository: "https://github.com/cr1437/Shizako",
		year: "2026",
	},
	{
		key: "astrbot-plugin-github",
		title: "AstrBot GitHub 插件",
		titleEn: "AstrBot GitHub Plugin",
		summary:
			"AstrBot 的 GitHub 管理助手：内置 12 个 LLM 工具与 /gh 指令组，用自然语言或命令管理仓库、Issue、PR 与搜索。",
		summaryEn:
			"AstrBot's GitHub management assistant: 12 LLM tools plus a /gh command group for repositories, issues, pull requests and search, in natural language or by command.",
		category: "astrbot",
		phase: "shipped",
		technologies: ["Python", "AstrBot", "GitHub API"],
		icon: "material-symbols:smart-toy-outline-rounded",
		repository: "https://github.com/cr1437/astrbot_plugin_github",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
