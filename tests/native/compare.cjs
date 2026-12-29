// Compare paired local captures from the pinned emulator / simulator only.
// node tests/native/compare.cjs ios|android <react-dir> <angular-dir>
// Input must be equally sized non-interlaced RGB(A) PNGs. No images are saved.
const fs = require('node:fs'),
  path = require('node:path');
const [platform, react, angular] = process.argv.slice(2);
if (!['android', 'ios'].includes(platform) || !react || !angular)
  throw Error('Expected platform and two capture folders');
const ios = platform === 'ios';
function pixels(file) {
  const b = fs.readFileSync(file);
  if (
    b.readUInt32BE(0) !== 0x89504e47 ||
    b.toString('ascii', 12, 16) !== 'IHDR' ||
    b[24] !== 8 ||
    ![2, 6].includes(b[25]) ||
    b[28]
  )
    throw Error('Expected non-interlaced 8-bit RGB(A) PNG');
  const w = b.readUInt32BE(16),
    h = b.readUInt32BE(20),
    channels = b[25] === 2 ? 3 : 4,
    stride = w * channels;
  if (!w || !h || w * h > 16000000) throw Error('Unexpected image dimensions');
  const blocks = [];
  for (let i = 8; i < b.length; ) {
    const length = b.readUInt32BE(i);
    if (i + length + 12 > b.length) throw Error('Truncated PNG');
    if (b.toString('ascii', i + 4, i + 8) === 'IDAT')
      blocks.push(b.subarray(i + 8, i + 8 + length));
    i += length + 12;
  }
  const raw = require('node:zlib').inflateSync(Buffer.concat(blocks), {
    maxOutputLength: (stride + 1) * h,
  });
  if (raw.length !== (stride + 1) * h) throw Error('Invalid scanline data');
  const data = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    const start = y * (stride + 1),
      filter = raw[start];
    if (filter > 4) throw Error('Unsupported PNG row filter');
    for (let x = 0; x < stride; x++) {
      const i = y * stride + x,
        a = x < channels ? 0 : data[i - channels],
        up = y ? data[i - stride] : 0,
        corner = y && x >= channels ? data[i - stride - channels] : 0;
      let predicted = 0;
      if (filter === 1) predicted = a;
      if (filter === 2) predicted = up;
      if (filter === 3) predicted = (a + up) >> 1;
      if (filter === 4) {
        const p = a + up - corner,
          da = Math.abs(p - a),
          du = Math.abs(p - up),
          dc = Math.abs(p - corner);
        predicted = da <= du && da <= dc ? a : du <= dc ? up : corner;
      }
      data[i] = raw[start + 1 + x] + predicted;
    }
  }
  return { w, h, data, channels };
}
function records(dir, id) {
  const xml = fs.readFileSync(path.join(dir, id + '.xml'), 'utf8');
  return xml.split('<node ').flatMap((item) => {
    const obj = Object.fromEntries(
        Array.from(item.matchAll(/([\w-]+)="([^"]*)"/g), (m) => [m[1], m[2]]),
      ),
      name = obj['content-desc'] || obj.text;
    return name
      ? [
          JSON.stringify([
            name,
            obj.class,
            obj.clickable,
            obj.enabled,
            obj.checked,
            obj.selected,
            obj.bounds,
          ]),
        ]
      : [];
  });
}
const names = (dir) =>
  fs
    .readdirSync(dir)
    .filter((f) => /^\d+[a-z]+\.png$/.test(f))
    .sort();
const cases = names(react);
if (!cases.length || JSON.stringify(cases) !== JSON.stringify(names(angular)))
  throw Error('Expected matching nonempty capture sets');
for (const f of cases) {
  const a = pixels(path.join(react, f)),
    b = pixels(path.join(angular, f));
  // Full-screen media replaces the test controls. Include both toolbars.
  const viewer = /^(29(viewer|zoom|next|failure)|30view)\.png$/.test(f);
  const [top, bottom] = viewer
    ? ios
      ? [189, 2520]
      : [130, 2260]
    : ios
      ? [360, 2450]
      : [315, 2150];
  if (a.w !== b.w || a.h !== b.h || bottom > a.h) throw Error('Unmatched or undersized image pair');
  let changed = 0,
    large = 0;
  for (let i = top * a.w; i < bottom * a.w; i++) {
    let delta = 0;
    for (let c = 0; c < 3; c++)
      delta = Math.max(delta, Math.abs(a.data[i * a.channels + c] - b.data[i * b.channels + c]));
    if (delta) changed++;
    if (delta > 10) large++;
  }
  const scene = f.slice(0, -4),
    result = { scene, changed, large };
  if (!ios) {
    const r = records(react, scene),
      n = records(angular, scene),
      counts = new Map();
    for (const k of n) counts.set(k, (counts.get(k) ?? 0) + 1);
    let matched = 0;
    for (const k of r)
      if (counts.get(k)) {
        matched++;
        counts.set(k, counts.get(k) - 1);
      }
    result.accessibility = { react: r.length, angular: n.length, matched };
  }
  console.log(JSON.stringify(result));
}
