// node tests/native/media-motion.cjs file.mp4 ios|android
// Capture testMediaMotion or its Android equivalent at the original lab resolution.
const { execFileSync } = require('node:child_process');
const [file, platform] = process.argv.slice(2);
if (!file || !['android', 'ios'].includes(platform)) throw Error('Expected recording and platform');
const ios = platform === 'ios';
const {
  streams: [stream],
  frames,
} = JSON.parse(
  execFileSync('ffprobe', [
    '-v',
    'error',
    '-select_streams',
    'v:0',
    '-show_entries',
    'stream=width,height:frame=best_effort_timestamp_time',
    '-of',
    'json',
    file,
  ]),
);
if (stream.width !== (ios ? 1206 : 1080) || stream.height !== (ios ? 2622 : 2400))
  throw Error('Unexpected image dimensions');
for (const [region, x, y, channel] of [
  ['slide', ios ? 600 : 530, ios ? 700 : 620, 2],
  ['zoom', ios ? 920 : 820, ios ? 1270 : 1150, 0],
]) {
  const pixels = execFileSync('ffmpeg', [
    '-v',
    'error',
    '-i',
    file,
    '-vf',
    'crop=8:8:' + x + ':' + y + ',scale=1:1,format=rgb24,settb=1/25,setpts=N',
    '-enc_time_base',
    '1:25',
    '-fps_mode',
    'passthrough',
    '-f',
    'rawvideo',
    '-',
  ]);
  if (pixels.length !== frames.length * 3) throw Error('Missing samples');
  const values = frames.map((frame, i) => [
    Math.round(+frame.best_effort_timestamp_time * 1000),
    pixels[3 * i + channel],
  ]);
  if (values.some(([ms]) => !Number.isFinite(ms))) throw Error('Missing timestamp');
  const changes = values.filter(([, value], i) => !i || Math.abs(value - values[i - 1][1]) > 3);
  console.log(
    JSON.stringify({
      region,
      x,
      y,
      channel: channel ? 'blue' : 'red',
      samples: values.length,
      changes,
    }),
  );
}
