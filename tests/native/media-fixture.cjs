// Synthetic local RGB blocks exercise crop, alpha and zoom without network assets.
const { crc32, deflateSync } = require('node:zlib');
function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const bytes = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), bytes, u32(crc32(bytes))]);
}
function sample(index) {
  const width = 72,
    height = 48,
    stride = 3 * width + 1,
    rows = Buffer.alloc(stride * height);
  const palette = [
    [36, 114, 212],
    [19, 145, 98],
    [232, 135, 53],
  ];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const color = palette[(index + Number(x > width * 0.68) + Number(y > height * 0.72)) % 3];
      rows.set(color, y * stride + 3 * x + 1);
    }
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', Buffer.concat([u32(width), u32(height), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(rows)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
  return 'data:image/png;base64,' + png.toString('base64');
}
const pictures = ['Lago', 'Bosque', 'Rio'].map((label, i) => ({
  label,
  id: String(i),
  uri: sample(i),
}));
module.exports =
  'export const pictures=' +
  JSON.stringify(pictures) +
  ';\n' +
  `
export const sampleFiles=[{id:'one',file:{uri:pictures[0]!.uri,name:'local.png',mimeType:'image/png'},progress:0,state:'selected' as const}];
export async function localUpload(_file:unknown,progress:(value:number)=>void,signal:AbortSignal){
  progress(45);
  await new Promise(resolve=>setTimeout(resolve,360));
  if(!signal.aborted)progress(100);
}
`;
