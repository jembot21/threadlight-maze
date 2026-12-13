// Gesture-unlocked, offline synthesis. No audio files or network requests.
let context;

export function unlockAudio() {
  if (!context) {
    context = new AudioContext();
    const hum = context.createOscillator(), gain = context.createGain();
    gain.gain.value = .007; hum.frequency.value = 82;
    hum.connect(gain).connect(context.destination); hum.start();
  }
  if (context.state === 'suspended') context.resume();
}

export function sound(name) {
  if (!context) return;
  const notes = {
    step: [180, .035], seal: [880, .35], cut: [90, .3], warning: [145, .18],
    flare: [620, .3], ui: [440, .07], win: [660, .65],
  };
  const [frequency, duration] = notes[name] || notes.ui;
  const oscillator = context.createOscillator(), gain = context.createGain();
  oscillator.type = name === 'cut' ? 'sawtooth' : 'sine';
  oscillator.frequency.setValueAtTime(frequency, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(frequency * (name === 'seal' || name === 'win' ? 2 : .6), context.currentTime + duration);
  gain.gain.setValueAtTime(.055, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(); oscillator.stop(context.currentTime + duration);
}
