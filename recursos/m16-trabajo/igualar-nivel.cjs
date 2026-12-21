const fs = require("node:fs");
const path = require("node:path");

// Ajuste lineal por clip. Conserva la dinámica interna y limita el pico a -2 dBFS.
const dir = path.join(__dirname, "muestras", process.argv[2] || "");
for (const file of fs.readdirSync(dir).filter(name => name.endsWith(".wav"))) {
  const filename = path.join(dir, file);
  const wav = fs.readFileSync(filename);
  let pcm;
  for (let at = 12; at + 8 < wav.length;) {
    const type = wav.toString("ascii", at, at + 4);
    const size = wav.readUInt32LE(at + 4);
    if (type === "fmt " && (wav.readUInt16LE(at + 8) !== 1 || wav.readUInt16LE(at + 22) !== 16)) {
      throw new Error(`Formato no compatible: ${file}`);
    }
    if (type === "data") pcm = wav.subarray(at + 8, at + 8 + size);
    at += 8 + size + size % 2;
  }
  if (!pcm?.length) throw new Error(`Audio vacío: ${file}`);
  let peak = 0;
  for (let i = 0; i < pcm.length; i += 2) peak = Math.max(peak, Math.abs(pcm.readInt16LE(i)));
  if (!peak) throw new Error(`Audio silencioso: ${file}`);
  let count = 0;
  let energy = 0;
  for (let i = 0; i < pcm.length; i += 2) {
    const sample = pcm.readInt16LE(i);
    if (Math.abs(sample) < peak * 0.03) continue;
    energy += sample ** 2;
    count++;
  }
  const gain = Math.min(32767 * 10 ** (-20 / 20) / Math.sqrt(energy / count), 32767 * 10 ** (-2 / 20) / peak);
  for (let i = 0; i < pcm.length; i += 2) pcm.writeInt16LE(Math.round(pcm.readInt16LE(i) * gain), i);
  fs.writeFileSync(filename, wav);
}
