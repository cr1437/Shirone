import { BUILD_BASE } from "./build-locale.ts";

/**
 * 生成跨语言共享的 Giscus specific 映射 term。
 *
 * 中文和英文文章使用各自的构建前缀（例如 `/en/`），直接按 pathname 映射会被
 * 当成两个不同讨论。这里从 canonical 文章路径中去掉构建前缀，保留 `posts/.../`
 * 形式；它同时与旧版 pathname 映射创建出来的讨论标题一致，可平滑沿用已有评论。
 */
export function getGiscusThreadTerm(
	canonicalUrl: string,
	baseUrl: string = BUILD_BASE,
): string {
	const pathname = new URL(canonicalUrl, "https://comment.invalid").pathname;
	const base = baseUrl.replace(/\/+$/, "");
	let relative = pathname;

	if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
		relative = pathname.slice(base.length);
	}

	return relative.replace(/^\/+/, "") || "index";
}
