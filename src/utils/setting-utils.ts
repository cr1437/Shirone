import {
	AUTO_MODE,
	DARK_MODE,
	DEFAULT_THEME,
	LIGHT_MODE,
	SURFACE_STYLE_KEY,
	TEXTURE_CHANGE_EVENT,
	TEXTURE_OPACITY_KEY,
	TEXTURE_PRESET_KEY,
	TEXTURE_PRESETS,
	THEME_CHANGE_EVENT,
	WALLPAPER_FULLSCREEN_LAYOUT_CHANGE_EVENT,
	WALLPAPER_FULLSCREEN_LAYOUT_KEY,
	WALLPAPER_MODE_CHANGE_EVENT,
	WALLPAPER_MODE_KEY,
} from "@constants/constants.ts";
import { applyCurrentScheme } from "@utils/theme-utils";
import { prefersReducedMotion } from "@utils/motion";
import { expressiveCodeConfig, siteConfig } from "@/config";
import type {
	FullscreenWallpaperLayout,
	LIGHT_DARK_MODE,
	SurfaceStyle,
	WallpaperMode,
} from "@/types/config";
import type { TexturePreset } from "@/types/textureConfig";

export function isTexturePreset(value: unknown): value is TexturePreset {
	return (
		typeof value === "string" &&
		(TEXTURE_PRESETS as readonly string[]).includes(value)
	);
}

export function getDefaultTexturePreset(): TexturePreset {
	const textureCfg =
		typeof siteConfig.texture === "object" ? siteConfig.texture : undefined;
	const fallback = textureCfg?.defaultPreset ?? "starlight";
	const value =
		document.getElementById("config-carrier")?.dataset.texturePreset;
	return isTexturePreset(value) ? value : fallback;
}

export function getStoredTexturePreset(): TexturePreset {
	const value = localStorage.getItem(TEXTURE_PRESET_KEY);
	return isTexturePreset(value) ? value : getDefaultTexturePreset();
}

export function setTexturePreset(preset: TexturePreset): void {
	localStorage.setItem(TEXTURE_PRESET_KEY, preset);
	document.documentElement.dataset.texturePreset = preset;
	window.dispatchEvent(
		new CustomEvent(TEXTURE_CHANGE_EVENT, {
			detail: { preset, opacity: getStoredTextureOpacity() },
		}),
	);
}

export function getDefaultTextureOpacity(): number {
	const textureCfg =
		typeof siteConfig.texture === "object" ? siteConfig.texture : undefined;
	const fallback = textureCfg?.defaultOpacity ?? 0.12;
	const carrier = document.getElementById("config-carrier");
	const val = carrier?.dataset.textureOpacity;
	if (val) {
		const parsed = Number.parseFloat(val);
		if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
			return parsed;
		}
	}
	return fallback;
}

export function getStoredTextureOpacity(): number {
	const value = localStorage.getItem(TEXTURE_OPACITY_KEY);
	if (value) {
		const parsed = Number.parseFloat(value);
		if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
			return parsed;
		}
	}
	return getDefaultTextureOpacity();
}

export function setTextureOpacity(opacity: number): void {
	const clamped = Math.min(Math.max(opacity, 0), 1);
	localStorage.setItem(TEXTURE_OPACITY_KEY, String(clamped));
	document.documentElement.style.setProperty(
		"--texture-opacity",
		String(clamped),
	);
	window.dispatchEvent(
		new CustomEvent(TEXTURE_CHANGE_EVENT, {
			detail: { preset: getStoredTexturePreset(), opacity: clamped },
		}),
	);
}

export function isWallpaperMode(value: unknown): value is WallpaperMode {
	return (
		value === "banner" ||
		value === "none" ||
		value === "fullscreen"
	);
}

export function getDefaultWallpaperMode(): WallpaperMode {
	const value =
		document.getElementById("config-carrier")?.dataset.wallpaperMode;
	return isWallpaperMode(value) ? value : "none";
}

export function getStoredWallpaperMode(): WallpaperMode {
	const value = localStorage.getItem(WALLPAPER_MODE_KEY);
	return isWallpaperMode(value) ? value : getDefaultWallpaperMode();
}

/** 当前模式是否使用半透明卡片（fullscreen 仅 hero 布局） */
function isTransparentCardMode(mode: WallpaperMode): boolean {
	return (
		mode === "fullscreen" &&
		document.documentElement.dataset.fullscreenLayout === "hero"
	);
}

/** 按当前模式与 fullscreen 布局同步 <html> 的半透明卡片开关（CSS 据此切换卡片底色） */
function syncWallpaperTransparentClass(mode: WallpaperMode): void {
	document.documentElement.dataset.cardTransparent = String(
		isTransparentCardMode(mode),
	);
}

// 壁纸模式 / 布局切换的几何平滑过渡窗口：切换期间舞台全程可见，
// 仅窗口内启用高度 / 透明度与图片 scale-blur 过渡（避免闪白与尺寸跳变）。
const WALLPAPER_SWITCH_TRANSITION_MS = 520;
let wallpaperSwitchTimer: number | undefined;
export function beginWallpaperSwitchWindow(): void {
	document.documentElement.dataset.wallpaperSwitching = "true";
	window.clearTimeout(wallpaperSwitchTimer);
	if (prefersReducedMotion()) {
		delete document.documentElement.dataset.wallpaperSwitching;
		wallpaperSwitchTimer = undefined;
		return;
	}
	wallpaperSwitchTimer = window.setTimeout(() => {
		wallpaperSwitchTimer = undefined;
		delete document.documentElement.dataset.wallpaperSwitching;
	}, WALLPAPER_SWITCH_TRANSITION_MS);
}
function applyWallpaperChangeWithFade(apply: () => void): void {
	beginWallpaperSwitchWindow();
	apply();
}
export function applyWallpaperModeToDocument(mode: WallpaperMode): void {
	applyWallpaperChangeWithFade(() => {
		document.documentElement.dataset.wallpaperMode = mode;
		syncWallpaperTransparentClass(mode);
		window.dispatchEvent(
			new CustomEvent(WALLPAPER_MODE_CHANGE_EVENT, { detail: { mode } }),
		);
	});
}
export function setWallpaperMode(mode: WallpaperMode): void {
	localStorage.setItem(WALLPAPER_MODE_KEY, mode);
	applyWallpaperModeToDocument(mode);
}
// 全屏壁纸布局（classic / hero）
export function getDefaultFullscreenLayout(): FullscreenWallpaperLayout {
	return siteConfig.wallpaperMode.fullscreen?.layout === "hero"
		? "hero"
		: "classic";
}
export function getStoredFullscreenLayout(): FullscreenWallpaperLayout {
	const value = localStorage.getItem(WALLPAPER_FULLSCREEN_LAYOUT_KEY);
	return value === "hero" || value === "classic"
		? value
		: getDefaultFullscreenLayout();
}
export function applyFullscreenLayoutToDocument(
	layout: FullscreenWallpaperLayout,
): void {
	const safeLayout = layout === "hero" ? "hero" : "classic";
	applyWallpaperChangeWithFade(() => {
		document.documentElement.dataset.fullscreenLayout = safeLayout;
		// hero 布局在 fullscreen 模式下使用半透明卡片，需重新同步
		syncWallpaperTransparentClass(getStoredWallpaperMode());
		window.dispatchEvent(
			new CustomEvent(WALLPAPER_FULLSCREEN_LAYOUT_CHANGE_EVENT, {
				detail: { layout: safeLayout },
			}),
		);
	});
}
export function setFullscreenLayout(layout: FullscreenWallpaperLayout): void {
	localStorage.setItem(
		WALLPAPER_FULLSCREEN_LAYOUT_KEY,
		layout === "hero" ? "hero" : "classic",
	);
	applyFullscreenLayoutToDocument(layout);
}

export function isSurfaceStyle(value: unknown): value is SurfaceStyle {
	return value === "md3" || value === "glass";
}

export function getDefaultSurfaceStyle(): SurfaceStyle {
	const value = document.getElementById("config-carrier")?.dataset.surfaceStyle;
	return isSurfaceStyle(value) ? value : "glass";
}

export function getStoredSurfaceStyle(): SurfaceStyle {
	const value = localStorage.getItem(SURFACE_STYLE_KEY);
	return isSurfaceStyle(value) ? value : getDefaultSurfaceStyle();
}

export function setSurfaceStyle(style: SurfaceStyle): void {
	localStorage.setItem(SURFACE_STYLE_KEY, style);
	document.documentElement.dataset.surfaceStyle = style;
}

export function getDefaultHue(): number {
	const fallback = "250";
	const configCarrier = document.getElementById("config-carrier");
	return Number.parseInt(configCarrier?.dataset.hue || fallback, 10);
}

export function getHue(): number {
	const stored = localStorage.getItem("hue");
	return stored ? Number.parseInt(stored, 10) : getDefaultHue();
}

export function setHue(hue: number): void {
	localStorage.setItem("hue", String(hue));
	const r = document.querySelector(":root") as HTMLElement;
	if (!r) {
		return;
	}
	r.style.setProperty("--hue", String(hue));
	applyCurrentScheme();
}

export function applyThemeToDocument(theme: LIGHT_DARK_MODE): void {
	switch (theme) {
		case LIGHT_MODE:
			document.documentElement.classList.remove("dark");
			break;
		case DARK_MODE:
			document.documentElement.classList.add("dark");
			break;
		case AUTO_MODE:
			if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
				document.documentElement.classList.add("dark");
			} else {
				document.documentElement.classList.remove("dark");
			}
			break;
	}

	// Set the theme for Expressive Code based on current mode
	// (light/dark code block themes)
	const isDark = document.documentElement.classList.contains("dark");
	document.documentElement.setAttribute(
		"data-theme",
		isDark
			? (expressiveCodeConfig.darkTheme ?? expressiveCodeConfig.theme)
			: (expressiveCodeConfig.lightTheme ?? expressiveCodeConfig.theme),
	);

	// 广播明暗状态变化，供按需加载的第三方组件（如 giscus iframe）同步主题
	window.dispatchEvent(
		new CustomEvent(THEME_CHANGE_EVENT, { detail: { isDark } }),
	);

	// Dark mode affects the resolved M3/M3E scheme
	applyCurrentScheme();
}

export function setTheme(theme: LIGHT_DARK_MODE): void {
	localStorage.setItem("theme", theme);
	applyThemeToDocument(theme);
}

interface ViewTransitionLike {
	ready: Promise<void>;
	finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
	startViewTransition?: (callback: () => Promise<void> | void) => ViewTransitionLike;
};

function resolveIsDarkForMode(mode: LIGHT_DARK_MODE): boolean {
	if (mode === LIGHT_MODE) return false;
	if (mode === DARK_MODE) return true;
	return Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
}

/**
 * 明暗主题切换（带圆形扩散揭示）：基于原生 View Transitions，从顶栏切换按钮位置展开新主题。
 * 不支持该 API、开启「减少动态效果」或明暗视觉未变化（如切到仍为浅色的自动模式）时直接切换。
 */
export function setThemeWithTransition(
	theme: LIGHT_DARK_MODE,
	applyExtra?: () => void | Promise<void>,
): void {
	const doc = document as DocumentWithViewTransition;
	const docEl = document.documentElement;
	const runUpdate = async () => {
		setTheme(theme);
		if (applyExtra) await applyExtra();
	};

	const isDarkNow = docEl.classList.contains("dark");
	if (
		prefersReducedMotion() ||
		typeof doc.startViewTransition !== "function" ||
		resolveIsDarkForMode(theme) === isDarkNow
	) {
		runUpdate().catch(() => {});
		return;
	}

	const btn = document.getElementById("scheme-switch");
	const rect = btn?.getBoundingClientRect();
	const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
	const y = rect ? rect.top + rect.height / 2 : 32;
	const vw = window.innerWidth;
	const vh = window.innerHeight;
	const radius = Math.ceil(
		Math.max(
			Math.hypot(x, y),
			Math.hypot(vw - x, y),
			Math.hypot(x, vh - y),
			Math.hypot(vw - x, vh - y),
		),
	);

	docEl.style.setProperty("--theme-reveal-x", `${x.toFixed(1)}px`);
	docEl.style.setProperty("--theme-reveal-y", `${y.toFixed(1)}px`);
	docEl.style.setProperty("--theme-reveal-r", `${radius}px`);
	docEl.classList.add("theme-vt");

	try {
		const transition = doc.startViewTransition(runUpdate);
		transition.ready.catch(() => {});
		const cleanup = () => {
			docEl.classList.remove("theme-vt");
			docEl.style.removeProperty("--theme-reveal-x");
			docEl.style.removeProperty("--theme-reveal-y");
			docEl.style.removeProperty("--theme-reveal-r");
		};
		void transition.finished.then(cleanup, cleanup);
	} catch {
		docEl.classList.remove("theme-vt");
		runUpdate().catch(() => {});
	}
}

export function getStoredTheme(): LIGHT_DARK_MODE {
	return (localStorage.getItem("theme") as LIGHT_DARK_MODE) || DEFAULT_THEME;
}

const MOTION_KEY = "mc-motion";

/** 是否开启「减少动态效果」（手动覆盖 prefers-reduced-motion） */
export function getMotionPreference(): boolean {
	return localStorage.getItem(MOTION_KEY) === "reduced";
}

export function applyMotionPreference(reduced: boolean): void {
	document.documentElement.classList.toggle("motion-reduced", reduced);
}

export function setMotionPreference(reduced: boolean): void {
	localStorage.setItem(MOTION_KEY, reduced ? "reduced" : "full");
	applyMotionPreference(reduced);
}
