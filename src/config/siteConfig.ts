import type { SiteConfig } from "@/types/config";
import type {
	ResolvedTextureOptions,
	TextureConfig,
} from "@/types/textureConfig";
import { withUserConfig } from "../utils/config-overlay.ts";
import { BUILD_BASE, BUILD_LANG, IS_EN_BUILD } from "../utils/build-locale.ts";

/**
 * 站点核心配置：标题 / 语言 / 主题色（HCT 动态配色）/ 横幅 / 目录 / 进度条 / favicon。
 * 类型见 src/types/config.ts。
 */
export const siteConfig: SiteConfig = withUserConfig("site", {
	site: "https://www.churan.online/",
	base: BUILD_BASE,
	title: IS_EN_BUILD ? "Churan's Blog" : "初然的小站",
	subtitle: IS_EN_BUILD ? "Welcome to Churan's blog" : "欢迎来到初然的小站",
	topAppBar: {
		contentAlign: "center",
	},
	displaySettings: {
		colorStyle: true,
		colorSpec: true,
		wallpaperMode: true,
		layoutMode: true,
		reduceMotion: true,
		texture: true,
		surfaceStyle: true,
	},
	lang: BUILD_LANG as SiteConfig["lang"],
	timeZone: "Asia/Shanghai",
	themeColor: {
		hue: 176,
		fixed: false,
		style: "tonalSpot",
		spec: "2025",
	},
	// 默认页面背景模式："fullscreen" 全屏壁纸 / "banner" 横幅 / "none" 纯色。
	// 访客在「显示设置」中的选择会保存在浏览器中，并覆盖这里的默认值。
	wallpaperMode: {
		defaultMode: "fullscreen",
		// 全屏壁纸模式默认布局：classic（壁纸随页滚动）/ hero（壁纸固定整屏）
		fullscreen: {
			layout: "hero",
		},
	},
	texture: {
		enable: true,
		defaultPreset: "starlight",
		defaultOpacity: 0.12,
		allowMotion: true,
	},
	banner: {
		src: {
			desktop: ["assets/images/banner/desktop/1.webp", "assets/images/banner/desktop/2.webp", "assets/images/banner/desktop/3.webp", "assets/images/banner/desktop/4.webp", "assets/images/banner/desktop/5.webp"],
			mobile: ["assets/images/banner/mobile/1.webp", "assets/images/banner/mobile/2.webp", "assets/images/banner/mobile/3.webp", "assets/images/banner/mobile/4.webp"],
		},
		position: "center",
		dim: {
			enable: true,
			opacity: 0.24,
		},
		homeText: {
			enable: true,
			title: IS_EN_BUILD ? "Churan's Blog" : "初然的小站",
			subtitle: IS_EN_BUILD
				? [
						"Even if only the last page of the world remains, I'll write your name in the ending.",
						"Idiot... it's not like I'd be happy just because you praised me!",
						"Youth is a lie; it is evil.",
						"Onii-chan, cola and chips!",
						"This world is cruel, but it is also beautiful.",
					]
				: [
						"就算世界只剩最后一页，我也要在结局写上你的名字",
						"混蛋，就算你夸我我也不会高兴的！",
						"青春是谎言，是邪恶",
						"欧尼酱，可乐和薯片！",
						"这个世界是残酷的，但也很美丽",
					],
			typewriter: {
				enable: true,
				speed: 100,
				deleteSpeed: 50,
				pauseTime: 2000,
				loop: true,
			},
		},
		carousel: {
			enable: true,
			interval: 6000,
			fadeDuration: 1200,
			animation: "ken-burns",
		},
		waves: {
			enable: true,
		},
	},
	imageOptimization: {
		noReferrerDomains: ["*.hdslb.com"],
	},
	toc: {
		enable: true,
		depth: 2,
	},
	progressIndicator: {
		style: "dual",
	},
	favicon: [
		{ src: "/logo/churan-favicon-64-v3.png", sizes: "64x64" },
		{ src: "/logo/churan-favicon-192-v3.png", sizes: "192x192" },
	],
});

/**
 * 解析并返回背景纹理配置选项（包含关闭短路与 0 开销优化判定）
 */
export function resolveTextureOptions(
	config: boolean | TextureConfig | undefined = siteConfig.texture,
	displaySettingsTexture: boolean = siteConfig.displaySettings?.texture ?? true,
): ResolvedTextureOptions {
	if (config === false || config === undefined) {
		return {
			enable: false,
			defaultPreset: "none",
			defaultOpacity: 0.12,
			allowMotion: false,
		};
	}

	if (config === true) {
		return {
			enable: true,
			defaultPreset: "starlight",
			defaultOpacity: 0.12,
			allowMotion: true,
		};
	}

	const enable = config.enable ?? true;
	const defaultPreset = config.defaultPreset ?? "starlight";
	const defaultOpacity = config.defaultOpacity ?? 0.12;
	const allowMotion = config.allowMotion ?? true;

	// 性能短路优化：
	// 如果配置 enable: false，或者 defaultPreset: "none" 且显示设置面板未允许切换（访客也无法开启），
	// 则自动视为完全关闭以达成零 DOM、零 CSS、零运行时代价。
	const effectiveEnable =
		enable && (defaultPreset !== "none" || displaySettingsTexture);

	return {
		enable: effectiveEnable,
		defaultPreset,
		defaultOpacity,
		allowMotion,
	};
}

/** 站点默认配色风格（访客未做选择时的回退值） */
export function getDefaultStyle(): string {
	return siteConfig.themeColor.style;
}

/** 站点默认 Color Spec（2021 / 2025） */
export function getDefaultSpec(): string {
	return siteConfig.themeColor.spec;
}

/** 解析并返回显示设置面板各项开关（未配置时默认 true） */
export function resolveDisplaySettings(): {
	colorStyle: boolean;
	colorSpec: boolean;
	wallpaperMode: boolean;
	layoutMode: boolean;
	reduceMotion: boolean;
	texture: boolean;
	surfaceStyle: boolean;
} {
	const cfg = siteConfig.displaySettings;
	const textureOpts = resolveTextureOptions(
		siteConfig.texture,
		cfg?.texture ?? true,
	);
	return {
		colorStyle: cfg?.colorStyle ?? true,
		colorSpec: cfg?.colorSpec ?? true,
		wallpaperMode: cfg?.wallpaperMode ?? true,
		layoutMode: cfg?.layoutMode ?? true,
		reduceMotion: cfg?.reduceMotion ?? true,
		texture: textureOpts.enable && (cfg?.texture ?? true),
		surfaceStyle: cfg?.surfaceStyle ?? true,
	};
}
