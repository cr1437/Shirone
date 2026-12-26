/**
 * 友情链接数据配置。
 * 用于管理友情链接页面的数据：src/pages/friends.astro → organisms/FriendSection。
 *
 * 添加友链：在 friendsData 中追加一项即可，页面 / 筛选标签自动生成。
 * tags 会聚合为页面顶部的筛选 chip（OR 命中：选中多个标签时命中任一即显示）。
 */
export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 友情链接数据
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "番茄主理人",
		imgurl: "https://blog.fqzlr.top/logo/icon.webp",
		desc: "不因虚度年华而悔恨，不因碌碌无为而羞愧",
		siteurl: "https://blog.fqzlr.top",
		tags: ["Blog"],
	},
	{
		id: 2,
		title: "x1shang — 山与回响",
		imgurl: "https://x1shang.top/apple-touch-icon.png",
		desc: "山有轮廓，思绪没有。",
		siteurl: "https://x1shang.top/",
		tags: ["Blog"],
	},
	{
		id: 3,
		title: "二次元宅男录",
		imgurl: "https://li8.me/favicon/avatar-180.png",
		desc: "记录技术与生活——八奈奈的个人博客。",
		siteurl: "https://li8.me/",
		tags: ["Blog"],
	},
];

// 获取所有友情链接数据（稳定顺序，测试可复现）
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据（避免固定排序，按需使用）
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
