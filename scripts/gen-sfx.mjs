import fs from "fs";
import path from "path";

const sr = 44100;

function writeWav(filename, samples) {
  const dataSize = samples.length * 2;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(v * 32767, 44 + i * 2);
  }
  const out = path.join(process.cwd(), "public", "sfx", filename);
  fs.writeFileSync(out, buf);
}

// 1. click.wav: نقرة مونتاج حادة
const clickLen = Math.floor(sr * 0.045);
const click = new Float32Array(clickLen);
for (let i = 0; i < clickLen; i++) {
  const t = i / sr;
  const env = Math.exp(-t * 140);
  const noise = (Math.random() * 2 - 1) * 0.45;
  const tone = Math.sin(2 * Math.PI * (1400 * Math.exp(-t * 40) + 220) * t) * 0.65;
  click[i] = (noise + tone) * env;
}

// 2. whoosh.wav: سحبة انتقال ناعمة
const whooshLen = Math.floor(sr * 0.28);
const whoosh = new Float32Array(whooshLen);
let lp = 0;
for (let i = 0; i < whooshLen; i++) {
  const p = i / whooshLen;
  const env = Math.sin(Math.PI * p) * 0.45;
  const noise = Math.random() * 2 - 1;
  const alpha = 0.04 + p * 0.22;
  lp = lp + alpha * (noise - lp);
  whoosh[i] = lp * env * 2.2;
}

// 3. sub.wav: ضربة بيس عميقة للفلاشات الكبيرة
const subLen = Math.floor(sr * 0.22);
const sub = new Float32Array(subLen);
for (let i = 0; i < subLen; i++) {
  const t = i / sr;
  const env = Math.exp(-t * 18);
  const freq = 115 * Math.exp(-t * 9) + 42;
  sub[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.75;
}

writeWav("click.wav", click);
writeWav("whoosh.wav", whoosh);
writeWav("sub.wav", sub);
console.log("Generated SFX: click.wav, whoosh.wav, sub.wav");
