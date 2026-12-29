const { spawn, spawnSync } = require('node:child_process');
// Usage: node tests/native/measure.cjs video.mp4 android|ios
// PTS is read separately to retain variable capture intervals. Keep only two decoded frames.
if (!process.argv[2] || !['ios', 'android'].includes(process.argv[3]))
  throw Error('Expected a video and android or ios');
const filename = process.argv[2],
  ios = process.argv[3] === 'ios';
function exec(file, args) {
  const result = spawnSync(file, args, { maxBuffer: 4 * 1024 * 1024 });
  if (result.status !== 0) throw Error(result.stderr?.toString().slice(-300));
  return result.stdout;
}
const times = exec('ffprobe', [
  '-v',
  'error',
  '-select_streams',
  'v:0',
  '-show_entries',
  'frame=best_effort_timestamp_time',
  '-of',
  'csv=p=0',
  filename,
])
  .toString()
  .trim()
  .split('\n')
  .map((l) => parseFloat(l))
  .filter(Number.isFinite);
// These probe positions are for the Pixel 6 and iPhone 17 timing scene at default display scale.
const w = ios ? 402 : 411,
  h = 720;
// Compare patches at different lags. The closest matches are observed repeats
// in the video, not a platform guarantee about the indicator's rotation period.
function recurrence(samples) {
  const bins = new Map();
  for (const [i, first] of samples.entries()) {
    for (let j = i + 1; j < samples.length; j++) {
      const second = samples[j];
      const elapsed = second.t - first.t;
      if (elapsed < 300 || elapsed >= 1700) continue;
      const lag = Math.round(elapsed / 50) * 50;
      const bin = bins.get(lag) ?? { lag, count: 0, loss: 0 };
      for (let k = 0; k < first.data.length; k++)
        bin.loss += Math.abs(first.data[k] - second.data[k]);
      bin.count++;
      bins.set(lag, bin);
    }
  }
  return [...bins.values()]
    .filter((bin) => bin.count >= 12)
    .sort((a, b) => a.loss / a.count - b.loss / b.count)
    .slice(0, 2)
    .map((bin) => bin.lag);
}

async function main() {
  const patches = [[], [], []];
  const video = spawn(
    'ffmpeg',
    [
      '-v',
      'error',
      '-i',
      filename,
      '-vf',
      'scale=' +
        w +
        ':-1:flags=area,crop=' +
        w +
        ':' +
        h +
        ':0:0:exact=1,format=rgb24,settb=expr=1/60,setpts=N',
      '-enc_time_base',
      '1:60',
      '-fps_mode',
      'passthrough',
      '-pix_fmt',
      'rgb24',
      '-f',
      'rawvideo',
      '-',
    ],
    { stdio: ['ignore', 'pipe', 'inherit'] },
  );
  const result = new Promise((resolve, reject) => {
    video.on('error', reject);
    video.on('close', resolve);
  });
  let last,
    stage = -1,
    t0 = 0,
    frames = [];
  const bytes = w * h * 3;
  let current = Buffer.alloc(bytes),
    previous = Buffer.alloc(bytes),
    offset = 0,
    j = -1;
  for await (const chunk of video.stdout) {
    let pos = 0;
    while (pos < chunk.length) {
      const n = chunk.copy(current, offset, pos, Math.min(chunk.length, pos + bytes - offset));
      offset += n;
      pos += n;
      if (offset < bytes) continue;
      offset = 0;
      j++;
      const frame = current,
        prior = previous;
      previous = current;
      current = prior;
      const px = (x, y, k = 0) => frame[(w * y + x) * 3 + k];
      const color = (x, y) => [0, 1, 2].map((k) => px(x, y, k));
      const t = Math.round(times[j] * 1000);
      // A blue/black edge tags each phase. Positions below successive colour bars
      // are subtracted so that expansion above does not count towards the next control.
      const start = color(135, 76),
        v = start[2] > 150 ? 0 : 1;
      if (start[0] > 50 || start[1] > 50 || (stage < 0 && v === 1)) continue;
      let a = 0,
        p = 0,
        z = 0;
      for (let y = 285; y < h; y++) {
        const [r, g, b] = color(118, y);
        if (!a && r < 60 && g > 180 && b < 60) a = y;
        if (!p && r > 180 && g < 60 && b > 180) p = y;
        if (!z && r > 180 && g < 60 && b < 60) z = y;
      }
      if (!a || !p || !z) continue;
      if (last !== v) {
        last = v;
        stage++;
        t0 = t;
      }
      const region = (x, y, width, height) => {
        let dif = 0,
          n = 0;
        for (let r = y; r < y + height; r++)
          for (let c = x; c < x + width; c++) {
            let value = px(c, r);
            if (j > 0) dif += Math.abs(prior[(r * w + c) * 3] - value);
            n++;
          }
        return +(dif / n).toFixed(2);
      };
      // The final steady interval excludes mounting, loading transitions and exit.
      if (stage === 9 && t - t0 >= 500 && t - t0 < 4000) {
        for (const [i, [x, y]] of [
          [30, 120],
          [90, 112],
          [216, 120],
        ].entries()) {
          const data = new Uint8Array(19 * 19);
          let index = 0;
          for (let dy = -9; dy <= 9; dy++)
            for (let dx = -9; dx <= 9; dx++) data[index++] = px(x + dx, y + dy);
          patches[i].push({ t, data });
        }
      }
      frames.push({
        t,
        stage,
        dt: t - t0,
        a,
        p: p - a,
        z: z - p,
        button: px(75, 184),
        body: px(108, a + 72),
        spinner: region(20, 108, 24, 24),
        load: region(74, 100, 36, 24),
        icon: region(190, 105, 46, 30),
        sw: region(w - 82, 220, 60, 32),
        arrow: region(w - 64, 274, 42, 36),
      });
    }
  }
  if ((await result) !== 0 || j + 1 !== times.length || offset) throw Error('Frame count mismatch');
  if (stage !== 9) throw Error('Expected ten colour phases');
  summarize(frames, patches);
}
function summarize(frames, patches) {
  const phases = Array.from({ length: 10 }, (_, i) => frames.filter((f) => f.stage === i));
  const closed = phases[0].at(-1),
    open = phases[1].at(-1);
  const keys = ['a', 'p', 'z', 'button'];
  if (keys.some((k) => open[k] - closed[k] < 20)) throw Error('Missing open/closed probes');
  const rows = phases.map((group, i) => {
    const target = [1, 3, 5, 7].includes(i) ? open : closed;
    const settle = keys.map((k) => {
      const tolerance = k === 'button' ? 3 : 2;
      const last = group.findLastIndex((f) => Math.abs(f[k] - target[k]) > tolerance);
      return group[last + 1]?.dt ?? null;
    });
    const intermediate = group.filter((f) =>
      keys.some((k) => Math.min(Math.abs(f[k] - open[k]), Math.abs(f[k] - closed[k])) > 3),
    ).length;
    const reversals = keys.filter((k) =>
      group.some((f, j) => j > 0 && (f[k] - group[j - 1][k]) * (i % 2 ? 1 : -1) < -3),
    );
    const moving = (key) => group.filter((f) => f[key] > 0.4).at(-1)?.dt;
    return {
      stage: i,
      count: group.length,
      settle,
      intermediate,
      reversals,
      maxGap: Math.max(
        0,
        ...group
          .slice(1)
          .filter((f) => f.dt < 320)
          .map((f, j) => f.t - group[j].t),
      ),
      panelRange: [Math.min(...group.map((f) => f.p)), Math.max(...group.map((f) => f.p))],
      // Probe black projected content only once it is clear of the clipping edge.
      blankPanelFrames: group.filter((f) => f.p - closed.p > 40 && f.body > 235).length,
      arrow: moving('arrow'),
      nativeSwitch: moving('sw'),
    };
  });
  // Mean absolute change of the red channel in fixed indicator regions.
  const activity = (stage, low, high) => {
    const group = phases[stage].filter((f) => f.dt >= low && f.dt < high);
    return ['spinner', 'load', 'icon'].map((k) =>
      group.length ? +(group.reduce((sum, f) => sum + f[k], 0) / group.length).toFixed(2) : null,
    );
  };
  const press = phases[9].filter((f) => f.button > 4);
  const result = {
    frames: frames.length,
    rows,
    active: activity(9, 500, 4000),
    closestLagsMs: patches.map(recurrence),
    inactive: activity(8, 110, 400),
    hold: [
      press[0]?.dt,
      press.at(-1)?.dt,
      press.length ? Math.max(...press.map((f) => f.button)) : null,
      frames.at(-1).button,
    ],
  };
  console.log(JSON.stringify(result));
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
