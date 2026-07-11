import type { AudioProtocol } from "./types";

type ActiveNodes = {
  context: AudioContext;
  master: GainNode;
  sources: AudioScheduledSourceNode[];
};

function createNoiseBuffer(context: AudioContext, seconds = 4): AudioBuffer {
  const frames = context.sampleRate * seconds;
  const buffer = context.createBuffer(2, frames, context.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    let previous = 0;
    for (let index = 0; index < frames; index += 1) {
      const white = Math.random() * 2 - 1;
      previous = previous * 0.985 + white * 0.015;
      data[index] = previous * 3.2;
    }
  }
  return buffer;
}

export class AudioSessionEngine {
  private active: ActiveNodes | null = null;

  async start(protocol: AudioProtocol, userVolume: number): Promise<void> {
    await this.stop();
    const AudioContextClass =
      window.AudioContext ??
      (window as typeof window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) {
      throw new Error("Web Audio is not supported by this browser.");
    }

    const context = new AudioContextClass({ latencyHint: "playback" });
    await context.resume();
    const master = context.createGain();
    const safeVolume = Math.min(0.5, Math.max(0.03, userVolume));
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.exponentialRampToValueAtTime(
      safeVolume,
      context.currentTime + protocol.rampSeconds,
    );
    master.connect(context.destination);

    const sources: AudioScheduledSourceNode[] = [];
    const merger = context.createChannelMerger(2);
    merger.connect(master);

    if (protocol.toneGain > 0) {
      const left = context.createOscillator();
      const right = context.createOscillator();
      const leftGain = context.createGain();
      const rightGain = context.createGain();
      const halfBeat = protocol.beatHz / 2;

      left.type = "sine";
      right.type = "sine";
      left.frequency.value = protocol.carrierHz - halfBeat;
      right.frequency.value = protocol.carrierHz + halfBeat;
      leftGain.gain.value = protocol.toneGain;
      rightGain.gain.value = protocol.toneGain;
      left.connect(leftGain).connect(merger, 0, 0);
      right.connect(rightGain).connect(merger, 0, 1);
      left.start();
      right.start();
      sources.push(left, right);
    }

    if (protocol.noiseGain > 0) {
      const noise = context.createBufferSource();
      const noiseGain = context.createGain();
      const filter = context.createBiquadFilter();
      noise.buffer = createNoiseBuffer(context);
      noise.loop = true;
      noiseGain.gain.value = protocol.noiseGain;
      filter.type = "lowpass";
      filter.frequency.value = 1100;
      filter.Q.value = 0.35;
      noise.connect(filter).connect(noiseGain).connect(master);
      noise.start();
      sources.push(noise);
    }

    this.active = { context, master, sources };
  }

  async stop(): Promise<void> {
    if (!this.active) return;
    const { context, master, sources } = this.active;
    this.active = null;
    const now = context.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    for (const source of sources) {
      try {
        source.stop(now + 0.4);
      } catch {
        // A source may already have stopped at the session boundary.
      }
    }
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    await context.close();
  }
}

export async function playChannelTest(
  channel: "left" | "right",
  userVolume: number,
): Promise<void> {
  const AudioContextClass =
    window.AudioContext ??
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) throw new Error("Web Audio is not supported.");
  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const merger = context.createChannelMerger(2);
  oscillator.frequency.value = 330;
  gain.gain.value = Math.min(0.18, Math.max(0.02, userVolume * 0.3));
  oscillator.connect(gain).connect(merger, 0, channel === "left" ? 0 : 1);
  merger.connect(context.destination);
  oscillator.start();
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.7);
  oscillator.stop(context.currentTime + 0.75);
  oscillator.addEventListener("ended", () => void context.close());
}
