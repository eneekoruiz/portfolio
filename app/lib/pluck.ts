/** Seconds a string goes on sounding. */
const LENGTH = 2.6;

let audio: AudioContext | null = null;
let out: AudioNode | null = null;
const sounds = new Map<number, AudioBuffer>();

/**
 * The sound of a plucked string (Karplus and Strong): a burst of noise going
 * round a loop as long as the wave, losing its edge on every lap.
 */
function sound(context: AudioContext, pitch: number) {
  const kept = sounds.get(pitch);
  if (kept) return kept;
  const rate = context.sampleRate;
  const buffer = context.createBuffer(1, rate * LENGTH, rate);
  const data = buffer.getChannelData(0);
  const lap = rate / pitch - 0.5;
  const whole = Math.floor(lap);
  const rest = lap - whole;
  let soft = 0;
  for (let i = 0; i <= whole; i++) data[i] = soft = soft * 0.45 + (Math.random() * 2 - 1) * 0.55;
  for (let i = whole + 2; i < data.length; i++) {
    const a = data[i - whole] * (1 - rest) + data[i - whole - 1] * rest;
    const b = data[i - whole - 1] * (1 - rest) + data[i - whole - 2] * rest;
    data[i] = (a + b) * 0.4985;
  }
  const fade = rate * 0.3;
  for (let i = 0; i < fade; i++) data[data.length - 1 - i] *= i / fade;
  sounds.set(pitch, buffer);
  return buffer;
}

/** Only ever called from a press: before one, browsers keep quiet. */
export function pluck(pitch: number, force = 1, after = 0) {
  if (!audio) {
    audio = new AudioContext();
    const squash = audio.createDynamicsCompressor();
    squash.connect(audio.destination);
    out = squash;
  }
  if (audio.state === "suspended") void audio.resume();
  const source = audio.createBufferSource();
  const gain = audio.createGain();
  gain.gain.value = 0.55 * force;
  source.buffer = sound(audio, pitch);
  source.connect(gain).connect(out!);
  source.start(audio.currentTime + after);
}
