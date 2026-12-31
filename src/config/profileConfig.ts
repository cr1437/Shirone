import type { ProfileConfig } from "@/types/config";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { withUserConfig } from "../utils/config-overlay.ts";
import { IS_EN_BUILD } from "../utils/build-locale.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "/images/churan-avatar-static-v2.webp",
	name: IS_EN_BUILD ? "Churan" : "初然",
	bio: IS_EN_BUILD
		? "The pessimist is always right; the optimist keeps moving forward."
		: "悲观者永远正确 乐观者正在前行",
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/cr1437",
		},
		{
			name: "X",
			icon: "fa7-brands:x-twitter",
			url: "https://x.com/cr100830",
		},
		{
			name: "Bilibili",
			icon: "fa7-brands:bilibili",
			url: "https://space.bilibili.com/2101448217",
		},
		{
			name: "Email",
			icon: "material-symbols:mail-outline-rounded",
			url: "mailto:churan1437@qq.com",
		},
		{
			// QQ 会话链接：uin 即 QQ 号，资料卡底部联系方式也从这里读取号码。
			name: "QQ",
			icon: "fa7-brands:qq",
			url: "https://wpa.qq.com/msgrd?v=3&uin=1400527478&site=qq&menu=yes",
		},
		{
			name: i18n(I18nKey.support),
			icon: "material-symbols:favorite-outline-rounded",
			url: "/support/",
		},
	],
	/** 资料卡访客统计（不蒜子）：关闭时零 DOM、零脚本请求 */
	visitorCount: {
		enable: true,
	},
});
