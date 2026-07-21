// Web Audio API Synthesizer for Cinematic Portfolio
class SynthAudioEngine {
  constructor() {
    this.ctx = null;
    this.ambientOscs = [];
    this.ambientGain = null;
    this.isPlayingAmbient = false;
    this.muted = false;
    this.lfoInterval = null;
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.ambientGain.connect(this.ctx.destination);
    } catch (e) {
      console.warn("Web Audio API not supported on this browser:", e);
    }
  }

  // Synthesize low-frequency atmospheric drone
  startAmbient() {
    this.init();
    if (!this.ctx || this.isPlayingAmbient) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    try {
      this.ambientOscs = [];

      // Synth pad voice 1 (Base Drone)
      const osc1 = this.ctx.createOscillator();
      const filter1 = this.ctx.createBiquadFilter();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note
      filter1.type = 'lowpass';
      filter1.frequency.setValueAtTime(180, this.ctx.currentTime);

      // Synth pad voice 2 (Detuned Harmonic Drone)
      const osc2 = this.ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(82.4, this.ctx.currentTime); // E2 note
      
      // Delay effect for atmospheric depth
      const delay = this.ctx.createDelay();
      delay.delayTime.setValueAtTime(0.4, this.ctx.currentTime);
      const delayGain = this.ctx.createGain();
      delayGain.gain.setValueAtTime(0.3, this.ctx.currentTime);

      // Connect nodes
      osc1.connect(filter1);
      filter1.connect(this.ambientGain);

      osc2.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(this.ambientGain);
      delayGain.connect(delay); // Feedback loop

      // Start oscillators
      osc1.start();
      osc2.start();

      this.ambientOscs.push(osc1, osc2);
      this.isPlayingAmbient = true;

      // Smooth fade-in
      const fadeDuration = 2.0;
      this.ambientGain.gain.linearRampToValueAtTime(
        this.muted ? 0 : 0.25, 
        this.ctx.currentTime + fadeDuration
      );

      // Modulate filter frequency to simulate breathing ambient space
      let direction = 1;
      let currentFreq = 180;
      this.lfoInterval = setInterval(() => {
        if (!this.ctx || this.muted) return;
        currentFreq += direction * 5;
        if (currentFreq > 300) direction = -1;
        if (currentFreq < 120) direction = 1;
        try {
          filter1.frequency.linearRampToValueAtTime(currentFreq, this.ctx.currentTime + 0.1);
        } catch (e) {}
      }, 100);

      // Start a soft generative space melody loop
      this.startMelodyLoop();
    } catch (err) {
      console.error("Failed to start synth engine:", err);
    }
  }

  // Pulsing high notes (space chime melody)
  startMelodyLoop() {
    const notes = [220, 293.66, 329.63, 440, 587.33, 659.25, 880]; // A3, D4, E4, A4, D5, E5, A5
    
    this.melodyTimer = setInterval(() => {
      if (!this.ctx || this.muted || !this.isPlayingAmbient) return;
      if (Math.random() > 0.45) return; // Add randomness

      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const delay = this.ctx.createDelay();
        const delayGain = this.ctx.createGain();

        osc.type = 'sine';
        // Random note from scale
        const note = notes[Math.floor(Math.random() * notes.length)];
        osc.frequency.setValueAtTime(note, this.ctx.currentTime);

        gain.gain.setValueAtTime(0, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.5);

        delay.delayTime.setValueAtTime(0.3, this.ctx.currentTime);
        delayGain.gain.setValueAtTime(0.2, this.ctx.currentTime);

        osc.connect(gain);
        gain.connect(this.ambientGain);
        
        gain.connect(delay);
        delay.connect(delayGain);
        delayGain.connect(this.ambientGain);

        osc.start();
        osc.stop(this.ctx.currentTime + 1.8);
      } catch (e) {}
    }, 1500);
  }

  stopAmbient() {
    if (!this.isPlayingAmbient) return;
    
    clearInterval(this.lfoInterval);
    clearInterval(this.melodyTimer);

    if (this.ambientGain) {
      this.ambientGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);
    }

    setTimeout(() => {
      this.ambientOscs.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {}
      });
      this.ambientOscs = [];
      this.isPlayingAmbient = false;
    }, 500);
  }

  setMute(isMuted) {
    this.muted = isMuted;
    if (!this.ctx || !this.ambientGain) return;
    
    const targetGain = isMuted ? 0 : 0.25;
    this.ambientGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.3);
  }

  // High-tech UI click sound (high frequency slide)
  playClick() {
    this.init();
    if (!this.ctx || this.muted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1500, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.15);
    } catch (e) {}
  }

  // Futuristic hover beep
  playHover() {
    this.init();
    if (!this.ctx || this.muted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000, this.ctx.currentTime);
      osc.frequency.setValueAtTime(1400, this.ctx.currentTime + 0.03);

      gain.gain.setValueAtTime(0.03, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {}
  }
}

export const audio = new SynthAudioEngine();
