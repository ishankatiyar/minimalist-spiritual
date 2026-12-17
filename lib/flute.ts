/**
 * A small synthesised bansuri, so the site needs no audio files. It wanders
 * through slow phrases in Vrindavani Sarang and only starts when asked to.
 */
const SA = 293.66; // D4
const BEAT = 0.95; // seconds

// [semitones above Sa, beats]. null is a breath.
type Note = readonly [number | null, number];
const phrases: readonly (readonly Note[])[] = [
  [[0, 2], [2, 1], [5, 1], [7, 4], [null, 3]],
  [[7, 1], [10, 1], [7, 2], [5, 1], [2, 4], [null, 3]],
  [[2, 1], [5, 1], [7, 1], [11, 1], [12, 5], [null, 4]],
  [[12, 2], [10, 1], [7, 2], [5, 1], [2, 2], [0, 5], [null, 4]],
  [[-1, 1], [0, 3], [2, 1], [5, 2], [2, 1], [0, 4], [null, 4]],
];

const pitch = (semitones: number) => SA * 2 ** (semitones / 12);

function noise(context: AudioContext, seconds: number, shape: (position: number) => number) {
  const buffer = context.createBuffer(2, context.sampleRate * seconds, context.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * shape(i / data.length);
    }
  }
  return buffer;
}

function createFlute() {
  const context = new AudioContext();
  const master = new GainNode(context, { gain: 0 });
  master.connect(context.destination);

  const voice = new GainNode(context, { gain: 0 });
  const tone = new BiquadFilterNode(context, { type: "lowpass", frequency: 1800 });
  const reverb = new ConvolverNode(context, { buffer: noise(context, 3.5, (p) => (1 - p) ** 3) });
  voice.connect(tone);
  tone.connect(new GainNode(context, { gain: 0.55 })).connect(master);
  tone.connect(reverb).connect(new GainNode(context, { gain: 0.5 })).connect(master);

  const vibrato = new OscillatorNode(context, { frequency: 4.6 });
  const vibratoDepth = new GainNode(context, { gain: 0 });
  vibrato.connect(vibratoDepth);
  vibrato.start();

  const partials = [1, 0.22, 0.07].map((gain, index) => {
    const oscillator = new OscillatorNode(context, { frequency: SA * (index + 1) });
    vibratoDepth.connect(oscillator.detune);
    oscillator.connect(new GainNode(context, { gain })).connect(voice);
    oscillator.start();
    return oscillator;
  });

  const breath = new AudioBufferSourceNode(context, {
    buffer: noise(context, 2, () => 1),
    loop: true,
  });
  breath
    .connect(new BiquadFilterNode(context, { type: "bandpass", frequency: SA * 3, Q: 1.2 }))
    .connect(new GainNode(context, { gain: 0.05 }))
    .connect(voice);
  breath.start();

  let timer: ReturnType<typeof setTimeout>;
  let index = 0;

  function playPhrase() {
    const start = context.currentTime + 0.1;
    let time = start;
    for (const [semitones, beats] of phrases[index % phrases.length]) {
      const length = beats * BEAT;
      if (semitones === null) {
        voice.gain.setTargetAtTime(0, time, 0.35);
      } else {
        partials.forEach((oscillator, i) =>
          oscillator.frequency.setTargetAtTime(pitch(semitones) * (i + 1), time, 0.05),
        );
        voice.gain.setTargetAtTime(0.5, time, 0.18);
        voice.gain.setTargetAtTime(0.36, time + length * 0.6, 0.4);
        vibratoDepth.gain.setTargetAtTime(0, time, 0.05);
        vibratoDepth.gain.setTargetAtTime(length > 2 ? 14 : 4, time + length * 0.35, 0.5);
      }
      time += length;
    }
    index++;
    timer = setTimeout(playPhrase, (time - start) * 1000);
  }

  return {
    play() {
      clearTimeout(timer);
      void context.resume();
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(0.22, context.currentTime, 0.8);
      playPhrase();
    },
    stop() {
      clearTimeout(timer);
      const now = context.currentTime;
      partials.forEach((oscillator) => oscillator.frequency.cancelScheduledValues(now));
      vibratoDepth.gain.cancelScheduledValues(now);
      voice.gain.cancelScheduledValues(now);
      voice.gain.setTargetAtTime(0, now, 0.2);
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0, now, 0.25);
      timer = setTimeout(() => void context.suspend(), 1500);
    },
  };
}

let flute: ReturnType<typeof createFlute> | undefined;

export const playFlute = () => (flute ??= createFlute()).play();
export const stopFlute = () => flute?.stop();
