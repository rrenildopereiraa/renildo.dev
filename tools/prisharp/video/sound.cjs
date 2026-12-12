// node sound.js <events.json> <out.wav>: the Trackpad kit, rendered offline at each event.
const { chromium } = require("playwright");
const fs = require("fs");
const [evFile, outWav] = process.argv.slice(2);
const { duration, events } = JSON.parse(fs.readFileSync(evFile, "utf8"));
void (async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const wav = await p.evaluate(
    async ({ duration, events }) => {
      const sr = 48000,
        ctx = new OfflineAudioContext(2, Math.ceil(sr * duration), sr);
      const master = ctx.createGain();
      master.gain.value = 0.8;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      master.connect(comp).connect(ctx.destination);
      const noiseBuf = ctx.createBuffer(1, sr, sr);
      {
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      function hit({ modes, gain, burst = 0.002, body = 0, bodyF = 140, at = 0, hp = 300 }) {
        const t = at;
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        const env = ctx.createGain();
        env.gain.setValueAtTime(1, t);
        env.gain.exponentialRampToValueAtTime(0.0001, t + burst);
        const h = ctx.createBiquadFilter();
        h.type = "highpass";
        h.frequency.value = hp;
        const sum = ctx.createGain();
        sum.gain.value = gain;
        src.connect(env).connect(h);
        for (const [f, q, g] of modes) {
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = f * (0.985 + Math.random() * 0.03);
          bp.Q.value = q;
          const mg = ctx.createGain();
          mg.gain.value = g * Math.sqrt(q);
          h.connect(bp).connect(mg).connect(sum);
        }
        const raw = ctx.createGain();
        raw.gain.value = 0.25;
        h.connect(raw).connect(sum);
        sum.connect(master);
        src.start(t, Math.random() * 0.8);
        src.stop(t + 0.12);
        if (body) {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.frequency.value = bodyF;
          g.gain.setValueAtTime(body, t);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
          o.connect(g).connect(master);
          o.start(t);
          o.stop(t + 0.04);
        }
      }
      const click = (o) =>
        hit({
          modes: [
            [1800, 8, 1],
            [3600, 10, 0.4],
          ],
          gain: 0.22,
          burst: 0.003,
          body: 0.05,
          bodyF: 110,
          ...o,
        });
      const release = (o) => hit({ modes: [[2200, 8, 1]], gain: 0.08, burst: 0.002, ...o });
      for (const [t, kind] of events) {
        if (kind === "click") {
          click({ at: t });
          release({ at: t + 0.09 });
        }
        if (kind === "key") {
          click({ at: t, gain: 0.14 });
          release({ at: t + 0.07, gain: 0.05 });
        }
        if (kind === "soft") release({ at: t, gain: 0.05 });
      }
      const buf = await ctx.startRendering();
      // to 16-bit WAV
      const n = buf.length,
        ch = 2,
        data = new DataView(new ArrayBuffer(44 + n * ch * 2));
      const w = (o, s) => [...s].forEach((c, i) => data.setUint8(o + i, c.charCodeAt(0)));
      w(0, "RIFF");
      data.setUint32(4, 36 + n * ch * 2, true);
      w(8, "WAVEfmt ");
      data.setUint32(16, 16, true);
      data.setUint16(20, 1, true);
      data.setUint16(22, ch, true);
      data.setUint32(24, sr, true);
      data.setUint32(28, sr * ch * 2, true);
      data.setUint16(32, ch * 2, true);
      data.setUint16(34, 16, true);
      w(36, "data");
      data.setUint32(40, n * ch * 2, true);
      const L = buf.getChannelData(0),
        R = buf.getChannelData(1);
      for (let i = 0; i < n; i++) {
        data.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true);
        data.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true);
      }
      let s = "";
      const bytes = new Uint8Array(data.buffer);
      for (let i = 0; i < bytes.length; i += 0x8000)
        s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return btoa(s);
    },
    { duration, events },
  );
  fs.writeFileSync(outWav, Buffer.from(wav, "base64"));
  await b.close();
})();
