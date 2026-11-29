// Test helper: copies a JPEG and inserts an EXIF APP1 segment with Orientation = N
// (6 = phone held upright: stored sideways, shown rotated 90 deg clockwise).
// Usage: node tests/tools/make-exif.mjs <in.jpg> <out.jpg> [orientation=6]
import { readFileSync, writeFileSync } from "node:fs";
const [src, dst, o = "6"] = process.argv.slice(2);
const jpg = readFileSync(src);
if (jpg[0] !== 0xff || jpg[1] !== 0xd8) throw new Error("not a JPEG");
const tiff = Buffer.alloc(26);
tiff.write("MM", 0, "ascii"); tiff.writeUInt16BE(42, 2); tiff.writeUInt32BE(8, 4); // header, IFD0 at 8
tiff.writeUInt16BE(1, 8);                                                            // 1 entry
tiff.writeUInt16BE(0x0112, 10); tiff.writeUInt16BE(3, 12); tiff.writeUInt32BE(1, 14); tiff.writeUInt16BE(+o, 18); // Orientation SHORT
tiff.writeUInt32BE(0, 22);                                                           // no next IFD
const body = Buffer.concat([Buffer.from("Exif\0\0", "binary"), tiff]);
const seg = Buffer.alloc(4); seg.writeUInt16BE(0xffe1, 0); seg.writeUInt16BE(body.length + 2, 2);
writeFileSync(dst, Buffer.concat([jpg.subarray(0, 2), seg, body, jpg.subarray(2)]));
console.log(`wrote ${dst} with orientation ${o}`);
