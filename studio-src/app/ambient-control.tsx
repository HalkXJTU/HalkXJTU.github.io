"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./language";

export function AmbientControl() {
  const { language } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);

  const stop = async () => {
    const context = contextRef.current;
    contextRef.current = null;
    setPlaying(false);
    if (context && context.state !== "closed") await context.close();
  };

  const start = async () => {
    if (contextRef.current) return;
    const context = new AudioContext();
    const master = context.createGain();
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.exponentialRampToValueAtTime(0.025, context.currentTime + 1.6);
    master.connect(context.destination);

    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 520;
    filter.Q.value = 0.7;
    filter.connect(master);

    [73.42, 110, 146.83].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = index === 1 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 3 - 2;
      gain.gain.value = index === 1 ? 0.23 : 0.09;
      oscillator.connect(gain).connect(filter);
      oscillator.start();
    });

    const buffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < channel.length; i += 1) channel[i] = (Math.random() * 2 - 1) * 0.18;
    const wind = context.createBufferSource();
    const windFilter = context.createBiquadFilter();
    const windGain = context.createGain();
    wind.buffer = buffer;
    wind.loop = true;
    windFilter.type = "lowpass";
    windFilter.frequency.value = 240;
    windGain.gain.value = 0.12;
    wind.connect(windFilter).connect(windGain).connect(master);
    wind.start();

    contextRef.current = context;
    setPlaying(true);
  };

  useEffect(() => () => void stop(), []);

  return (
    <button
      className={`ambient-control ${playing ? "is-playing" : ""}`}
      type="button"
      onClick={() => void (playing ? stop() : start())}
      aria-pressed={playing}
      aria-label={playing ? (language === "zh" ? "关闭环境声音" : "Turn ambient sound off") : (language === "zh" ? "开启环境声音" : "Turn ambient sound on")}
    >
      <span className="sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{language === "zh" ? "环境声" : "AMBIENT"} {playing ? "ON" : "OFF"}</span>
    </button>
  );
}
