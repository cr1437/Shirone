import type { FullscreenWallpaperLayout, WallpaperMode } from "@/types/config";
import type { SidebarPage } from "@/types/sidebarConfig";

export type BannerViewport = "desktop" | "mobile";
export type BannerContentLayout = "banner" | "compact";
export type BannerCopyMode = "home" | "context" | null;

export interface BannerStateInput {
	mode: WallpaperMode;
	/** 全屏壁纸布局（mode === "fullscreen" 时参与文案判定） */
	fullscreenLayout?: FullscreenWallpaperLayout;
	page: SidebarPage | undefined;
	viewport: BannerViewport;
	/** 固定壁纸是否可用（空配置时不渲染舞台） */
	hasImage: boolean;
	/** 当前页面上下文标题（非空时 fullscreen classic 非首页可显示 context 文案） */
	contextTitle?: string;
}

export interface BannerState {
	visible: boolean;
	copyMode: BannerCopyMode;
	transparentTopAppBar: boolean;
	contentLayout: BannerContentLayout;
}

/**
 * 按壁纸模式解析横幅舞台的可见性与内容形态：
 * - banner：桌面全页 + 移动首页，文案随页面切换（home/context）；
 * - fullscreen：壁纸全屏，所有页面可见；首页显示 home 文案，
 *   classic 布局非首页在横幅条带内展示上下文文案，hero 布局非首页不显示文案；
 * - none：无壁纸。
 */
export function resolveBannerState(input: BannerStateInput): BannerState {
	const isHome = input.page === "home";
	if (input.mode === "fullscreen") {
		const visible = input.hasImage;
		const classicContext =
			input.fullscreenLayout === "classic" &&
			!isHome &&
			Boolean(input.contextTitle);
		return {
			visible,
			copyMode: !visible
				? null
				: isHome
					? "home"
					: classicContext
						? "context"
						: null,
			transparentTopAppBar: visible,
			contentLayout: "compact",
		};
	}
	const visible =
		input.mode === "banner" &&
		input.hasImage &&
		(input.viewport === "desktop" || isHome);
	const copyMode: BannerCopyMode = !visible
		? null
		: isHome
			? "home"
			: "context";
	return {
		visible,
		copyMode,
		transparentTopAppBar: visible,
		contentLayout: visible ? "banner" : "compact",
	};
}
