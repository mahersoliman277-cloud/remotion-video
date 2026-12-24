import fs from "fs";
import path from "path";

const sampleRate = 44100;
const durationSec = 0.14;
const numSamples = Math.floor(sampleRate * durationSec);
const dataSize = numSamples * 2;
const buffer = Buffer.alloc(44 + dataSize);

buffer.write("RIFF", 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write("WAVE", 8);
buffer.write("fmt ", 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write("data", 36);
buffer.writeUInt32LE(dataSize, 40);

for (let i = 0; i < numSamples; i++) {
  const t = i / sampleRate;
  const env = Math.exp(-t * 42);
  const freq = 190 * Math.exp(-t * 14) + 55;
  const sample = Math.sin(2 * Math.PI * freq * t) * env * 0.7;
  buffer.writeInt16LE(Math.max(-1, Math.min(1, sample)) * 32767, 44 + i * 2);
}

const outPath = path.join(process.cwd(), "public", "sfx", "beat.wav");
fs.writeFileSync(outPath, buffer);
console.log("Generated:", outPath);
