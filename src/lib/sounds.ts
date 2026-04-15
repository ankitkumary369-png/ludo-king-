const audioCtx = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

const playTone = (freq: number, type: OscillatorType, duration: number, volume: number = 0.1) => {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
};

export const sounds = {
  roll: () => {
    playTone(150, 'sine', 0.2, 0.05);
    setTimeout(() => playTone(200, 'sine', 0.2, 0.05), 100);
  },
  move: () => {
    playTone(440, 'sine', 0.1, 0.05);
  },
  kill: () => {
    playTone(100, 'sawtooth', 0.5, 0.1);
    playTone(150, 'sawtooth', 0.5, 0.1);
  },
  win: () => {
    playTone(523.25, 'sine', 0.5, 0.1); // C5
    setTimeout(() => playTone(659.25, 'sine', 0.5, 0.1), 150); // E5
    setTimeout(() => playTone(783.99, 'sine', 0.5, 0.1), 300); // G5
    setTimeout(() => playTone(1046.50, 'sine', 1, 0.1), 450); // C6
  },
  home: () => {
    playTone(880, 'sine', 0.3, 0.1);
    setTimeout(() => playTone(1100, 'sine', 0.3, 0.1), 100);
  }
};
