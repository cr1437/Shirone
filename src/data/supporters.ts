export interface Supporter {
	/** 展示用昵称 */
	name: string;
	/** 可选的留言或备注 */
	note?: string;
	/** 可选的个人主页链接 */
	url?: string;
}

/**
 * 博客与 Shizako APP 共用的支持者感谢名单。
 *
 * 收到支持者同意后，在这里添加一条记录即可同步展示在支持页面：
 * { name: "昵称", note: "想展示的一句话", url: "https://example.com" }
 */
export const supporters: Supporter[] = [];
