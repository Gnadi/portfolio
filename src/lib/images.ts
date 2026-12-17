import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Size {
	width: number;
	height: number;
}

const cache = new Map<string, Size | undefined>();

/**
 * Pixel size of an image under `public/`, read from its header at build time, so
 * every screenshot can carry `width`/`height` and the page does not jump while
 * lazy images load. Handles WebP (lossy, lossless, extended) and PNG; anything
 * else returns `undefined` and the image simply renders without the hint.
 */
export function publicImageSize(src: string): Size | undefined {
	if (cache.has(src)) return cache.get(src);
	let size: Size | undefined;
	try {
		const buf = readFileSync(join(process.cwd(), 'public', src));
		if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
			const chunk = buf.toString('ascii', 12, 16);
			if (chunk === 'VP8 ') {
				size = { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
			} else if (chunk === 'VP8L') {
				const bits = buf.readUInt32LE(21);
				size = { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
			} else if (chunk === 'VP8X') {
				size = { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
			}
		} else if (buf.readUInt32BE(0) === 0x89504e47) {
			size = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
		}
	} catch {
		size = undefined;
	}
	cache.set(src, size);
	return size;
}
