/**
 * 番剧数据的英文文案（与 animeData 的中文标题一一对应）。
 * 英文构建时由 src/pages/anime.astro 按原中文标题取用；
 * 新增番剧条目时请在这里补上对应英文，避免 /en/anime/ 回退成中文。
 */
export interface AnimeEnglishCopy {
	title: string;
	genres: string[];
	description?: string;
}

export const animeEnglishByTitle: Record<string, AnimeEnglishCopy> = {
	"Re:从零开始的异世界生活": {
		title: "Re:ZERO -Starting Life in Another World-",
		genres: ["Fantasy", "Isekai", "Mystery"],
		description:
			"Covers the full run: both seasons, the OVAs, the Director's Cut and more.",
	},
	"百变的七仓同学": {
		title: "Pseudo Harem",
		genres: ["Romance", "Comedy", "School"],
	},
	"四月是你的谎言": {
		title: "Your Lie in April",
		genres: ["Romance", "Music", "Healing"],
	},
	"迷途之子!!!!!": {
		title: "BanG Dream! It's MyGO!!!!!",
		genres: ["Music", "Band", "Youth"],
	},
	"埃罗芒阿老师": {
		title: "Eromanga Sensei",
		genres: ["Romance", "Comedy", "Slice of Life"],
	},
	"1999！神秘学对策部": {
		title: "1999! Arcane Incident Department Animation",
		genres: ["Mystery", "Supernatural"],
		description: "Watched the English dub.",
	},
	"超超超超超喜欢你的100个女朋友": {
		title:
			"The 100 Girlfriends Who Really, Really, Really, Really, Really Love You",
		genres: ["Romance", "Comedy", "Harem"],
	},
	"京剧猫": {
		title: "Beijing Opera Cats",
		genres: ["Chinese Animation", "Shounen", "Fantasy"],
		description: "Includes Season 4 and the rest of the series.",
	},
	"擅长捉弄的高木同学": {
		title: "Teasing Master Takagi-san",
		genres: ["Romance", "Comedy", "Slice of Life"],
		description: "Includes all three seasons and the movie.",
	},
	"颂乐人偶（Ave Mujica）": {
		title: "BanG Dream! Ave Mujica",
		genres: ["Music", "Band", "Drama"],
	},
	"CLANNAD": {
		title: "CLANNAD",
		genres: ["Romance", "Family", "Healing"],
	},
	"心灵想要大声呼喊": {
		title: "The Anthem of the Heart",
		genres: ["Youth", "Movie", "Healing"],
	},
	"不动声色的柏田与喜形于色的太田": {
		title: "Inexpressive Kashiwada and Expressive Oota",
		genres: ["Romance", "Comedy", "Slice of Life"],
	},
	"魔法少女小圆": {
		title: "Puella Magi Madoka Magica",
		genres: ["Magical Girl", "Fantasy", "Drama"],
	},
	"快把我哥带走": {
		title: "Please Take My Brother Away!",
		genres: ["Chinese Animation", "Comedy", "Slice of Life"],
	},
	"葬送的芙莉莲": {
		title: "Frieren: Beyond Journey's End",
		genres: ["Fantasy", "Adventure", "Healing"],
	},
	"伍六七": {
		title: "Scissor Seven",
		genres: ["Chinese Animation", "Shounen", "Comedy"],
		description:
			"Includes every season: Scissor Seven, The Strongest Hairstylist, Xuanwu Country, Memory Fragments and Shadow Fate.",
	},
	"辉夜大小姐想让我告白": {
		title: "Kaguya-sama: Love Is War",
		genres: ["Romance", "Comedy", "School"],
		description:
			"Includes the complete run: Season 1, Season 2, Ultra Romantic and the movie.",
	},
	"总之就是非常可爱": {
		title: "TONIKAWA: Over The Moon For You",
		genres: ["Romance", "Comedy", "Slice of Life"],
		description: "Includes all of Seasons 1 and 2.",
	},
	"玉子市场": {
		title: "Tamako Market",
		genres: ["Slice of Life", "Healing", "Romance"],
		description: "Includes the movie Tamako Love Story.",
	},
	"中二病也要谈恋爱！": {
		title: "Love, Chunibyo & Other Delusions!",
		genres: ["Romance", "Comedy", "School"],
		description:
			"Includes the original series, Lite, SP, Take On Me, Depth of Field and more.",
	},
	"EVA 新世纪福音战士": {
		title: "Neon Genesis Evangelion",
		genres: ["Mecha", "Sci-Fi", "Classic"],
		description:
			"Includes the TV series and the Rebuild of Evangelion film series (Jo, Ha, Q and more).",
	},
	"青春猪头少年不会梦到兔女郎学姐": {
		title: "Rascal Does Not Dream of Bunny Girl Senpai",
		genres: ["Romance", "Fantasy", "School"],
	},
	"冰菓": {
		title: "Hyouka",
		genres: ["Detective", "School", "Slice of Life"],
	},
	"三体": {
		title: "Three-Body",
		genres: ["Sci-Fi", "Chinese Animation", "Mystery"],
	},
	"赛马娘": {
		title: "Uma Musume Pretty Derby",
		genres: ["Sports", "Idol", "Game Adaptation"],
	},
	"樱花庄的宠物女孩": {
		title: "The Pet Girl of Sakurasou",
		genres: ["Romance", "School", "Slice of Life"],
	},
	"别当欧尼酱了！": {
		title: "Onimai: I'm Now Your Sister!",
		genres: ["Comedy", "Slice of Life", "Gender Bender"],
	},
	"天气之子": {
		title: "Weathering With You",
		genres: ["Movie", "Romance", "Fantasy"],
	},
	"你的名字。": {
		title: "Your Name.",
		genres: ["Movie", "Romance", "Fantasy"],
	},
	"铃芽之旅": {
		title: "Suzume",
		genres: ["Movie", "Fantasy", "Adventure"],
	},
	"我推的孩子": {
		title: "Oshi no Ko",
		genres: ["Idol", "Mystery", "Showbiz"],
	},
	"我想吃掉你的胰脏": {
		title: "I Want to Eat Your Pancreas",
		genres: ["Movie", "Romance", "Healing"],
	},
	"孤独摇滚！": {
		title: "Bocchi the Rock!",
		genres: ["Music", "Comedy", "Slice of Life"],
	},
	"邻座的怪同学": {
		title: "My Little Monster",
		genres: ["Romance", "School", "Comedy"],
	},
	"正相反的你与我": {
		title: "You and I Are Polar Opposites",
		genres: ["Romance", "School", "Comedy"],
	},
	"莉可丽丝": {
		title: "Lycoris Recoil",
		genres: ["Action", "Slice of Life", "Original"],
	},
	"虚构推理": {
		title: "In/Spectre",
		genres: ["Mystery", "Detective", "Fantasy"],
	},
	"知晓天空之蓝的人啊": {
		title: "Her Blue Sky",
		genres: ["Movie", "Youth", "Healing"],
	},
	"我们仍未知道那天所看见的花的名字。": {
		title: "Anohana: The Flower We Saw That Day",
		genres: ["Healing", "Youth", "Tearjerker"],
	},
	"死神少爷与黑女仆": {
		title: "The Duke of Death and His Maid",
		genres: ["Romance", "Fantasy", "Comedy"],
	},
	"末日后酒店": {
		title: "Apocalypse Hotel",
		genres: ["Sci-Fi", "Slice of Life", "Healing"],
	},
	"关于前辈很烦人的事": {
		title: "My Senpai is Annoying",
		genres: ["Romance", "Workplace", "Comedy"],
	},
	"Love Live! School Idol Project": {
		title: "Love Live! School Idol Project",
		genres: ["Music", "Idol", "School"],
	},
	"青之箱": {
		title: "Blue Box",
		genres: ["Romance", "Sports", "School"],
	},
	"天使降临到我身边！": {
		title: "Wataten!: An Angel Flew Down to Me",
		genres: ["Slice of Life", "Healing", "Comedy"],
	},
	"夜樱家的大作战": {
		title: "Mission: Yozakura Family",
		genres: ["Action", "Comedy", "Family"],
	},
	"夏日重现": {
		title: "Summer Time Rendering",
		genres: ["Mystery", "Time Loop", "Action"],
	},
	"我立于百万生命之上": {
		title: "I'm Standing on a Million Lives",
		genres: ["Isekai", "Adventure", "Fantasy"],
	},
	"金牌得主": {
		title: "Medalist",
		genres: ["Sports", "Figure Skating", "Inspirational"],
	},
	"小市民系列": {
		title: "How to Become Ordinary",
		genres: [
			"Detective",
			"July 2024",
			"Honobu Yonezawa",
			"Novel Adaptation",
			"TV",
			"School",
		],
	},
	"夏洛特": {
		title: "Charlotte",
		genres: ["Jun Maeda", "P.A.WORKS", "Original", "School", "Key", "July 2015"],
		description: "Still lingers in my mind.",
	},
	"月色真美": {
		title: "Tsukigakirei",
		genres: [
			"Romance",
			"School",
			"Original",
			"Youth",
			"Pure Romance",
			"April 2017",
		],
		description:
			"Halfway through I wanted to scold the writer, but the ending was so well done that I can only call it a masterpiece.",
	},
};
