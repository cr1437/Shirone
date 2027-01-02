/**
 * 封面渐变占位（LQIP）：构建期读取本地封面图的平均色相，给三色 oklch 渐变用。
 * 只服务于「有封面图」的文章；远程封面、灰度图或取色失败返回 null，
 * 组件据此回退到原来的占位样式。结果按文件路径缓存，同一张封面只读一次。
 */
import path from "node:path";
import sharp from "sharp";

const hueCache = new Map<string, number | null>();

function rgbToHue(r: number, g: number, b: number): number | null {
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const delta = max - min;
	if (delta === 0) return null; // 灰度图没有可用的色相
	let hue: number;
	if (max === r) hue = ((g - b) / delta) % 6;
	else if (max === g) hue = (b - r) / delta + 2;
	else hue = (r - g) / delta + 4;
	hue *= 60;
	if (hue < 0) hue += 360;
	return Math.round(hue);
}

/** 相对本地封面（相对 src/）解析成磁盘文件；远程、站内绝对路径、data URI 返回 null。 */
function resolveLocalCoverFile(image: string, basePath: string): string | null {
	if (!image) return null;
	if (
		/^(?:https?:)?\/\//i.test(image) ||
		image.startsWith("/") ||
		image.startsWith("data:")
	) {
		return null;
	}
	return path.resolve("src", basePath, image);
}

/** 读取封面图平均色相（0-359）；取不到返回 null。 */
export async function getCoverHue(
	image: string,
	basePath: string,
): Promise<number | null> {
	const file = resolveLocalCoverFile(image, basePath);
	if (!file) return null;
	if (hueCache.has(file)) return hueCache.get(file) ?? null;
	let hue: number | null = null;
	try {
		// 缩到 1x1 取平均色，避免整图统计的开销
		const { data } = await sharp(file)
			.resize(1, 1, { fit: "cover" })
			.removeAlpha()
			.raw()
			.toBuffer({ resolveWithObject: true });
		hue = rgbToHue(data[0] ?? 0, data[1] ?? 0, data[2] ?? 0);
	} catch {
		hue = null;
	}
	hueCache.set(file, hue);
	return hue;
}
