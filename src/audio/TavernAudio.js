// Web Audio API Hearthstone Tavern 4-Track Dynamic BGM & Tactile Card/Combat Foley Sound Engine

export const BGM_TRACKS = [
  { id: 'lute', name: '🎵 별빛 여관 류트', tempoMs: 360, wave: 'triangle', cutoff: 1600,
    melody: [293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 261.63, 293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66],
    bass: [146.83, 146.83, 130.81, 130.81, 116.54, 116.54, 130.81, 146.83] },
  { id: 'icecrown', name: '❄️ 얼음왕관 오르간', tempoMs: 420, wave: 'sine', cutoff: 1100,
    melody: [220.0, 261.63, 329.63, 311.13, 261.63, 220.0, 196.0, 220.0, 293.66, 329.63, 392.0, 349.23, 329.63, 261.63, 246.94, 220.0],
    bass: [110.0, 110.0, 98.0, 98.0, 87.31, 87.31, 98.0, 110.0] },
  { id: 'void', name: '🌌 공허 신스 앰비언트', tempoMs: 460, wave: 'sawtooth', cutoff: 760,
    melody: [185.0, 196.0, 246.94, 220.0, 185.0, 164.81, 196.0, 185.0, 277.18, 246.94, 220.0, 196.0, 185.0, 164.81, 146.83, 164.81],
    bass: [92.5, 92.5, 82.41, 82.41, 73.42, 73.42, 82.41, 92.5] },
  { id: 'epic_boss', name: '🔥 고대신 에픽 전투곡', tempoMs: 250, wave: 'sawtooth', cutoff: 1950,
    melody: [293.66, 293.66, 349.23, 440.0, 415.30, 392.0, 349.23, 329.63, 293.66, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0, 349.23],
    bass: [146.83, 146.83, 174.61, 174.61, 130.81, 130.81, 164.81, 146.83] },
  { id: 'fel_metal', name: '🟣 악마사냥꾼 펠 메탈', tempoMs: 215, wave: 'sawtooth', cutoff: 2200,
    melody: [329.63, 329.63, 392.0, 329.63, 440.0, 466.16, 440.0, 392.0, 329.63, 493.88, 523.25, 493.88, 440.0, 392.0, 349.23, 329.63],
    bass: [164.81, 164.81, 196.0, 164.81, 146.83, 146.83, 174.61, 164.81] },
  { id: 'titan_orchestra', name: '⚜️ 티탄 신전 오케스트라', tempoMs: 390, wave: 'triangle', cutoff: 1750,
    melody: [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 440.0, 523.25, 587.33, 523.25, 493.88, 440.0, 392.0, 440.0, 493.88, 523.25],
    bass: [130.81, 130.81, 196.0, 196.0, 174.61, 174.61, 196.0, 130.81] },
  { id: 'bg_accordion', name: '♟️ 전장 선술집 아코디언', tempoMs: 290, wave: 'square', cutoff: 1350,
    melody: [392.0, 440.0, 493.88, 523.25, 493.88, 440.0, 392.0, 329.63, 349.23, 392.0, 440.0, 493.88, 440.0, 392.0, 349.23, 329.63],
    bass: [196.0, 146.83, 196.0, 146.83, 174.61, 130.81, 196.0, 146.83] },
  { id: 'expedition_delve', name: '⛏️ 성계 수정 광산', tempoMs: 310, wave: 'triangle', cutoff: 1680,
    melody: [293.66, 369.99, 440.0, 587.33, 523.25, 440.0, 392.0, 329.63, 293.66, 369.99, 440.0, 659.25, 587.33, 493.88, 440.0, 369.99],
    bass: [146.83, 220.0, 196.0, 146.83, 164.81, 220.0, 196.0, 146.83] },
  { id: 'great_dark_cosmos', name: '🌌 끝없는 어둠 성계 교향곡', tempoMs: 340, wave: 'triangle', cutoff: 1850,
    melody: [246.94, 329.63, 392.0, 493.88, 587.33, 493.88, 440.0, 392.0, 293.66, 392.0, 493.88, 659.25, 587.33, 493.88, 440.0, 329.63],
    bass: [123.47, 123.47, 146.83, 146.83, 164.81, 164.81, 146.83, 123.47] },
  { id: 'nathria_waltz', name: '🩸 나스리아 성채 왈츠', tempoMs: 300, wave: 'sine', cutoff: 1450,
    melody: [293.66, 349.23, 440.0, 293.66, 349.23, 440.0, 466.16, 440.0, 392.0, 349.23, 329.63, 349.23, 440.0, 523.25, 440.0, 349.23],
    bass: [146.83, 220.0, 220.0, 116.54, 174.61, 174.61, 130.81, 196.0] }
];

export class TavernAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.bgmTimer = null;
    this.step = 0;
    this.currentTrack = 'lute';
    this.bgmVolume = 0.22;
    this.sfxVolume = 0.78;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.bgmGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.72;
    this.bgmGain.gain.value = this.bgmVolume;
    this.sfxGain.gain.value = this.sfxVolume;
    this.bgmGain.connect(this.master);
    this.sfxGain.connect(this.master);
    this.master.connect(this.ctx.destination);
    this.startTavernBgm();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.04);
    return this.muted;
  }

  setTrack(trackId) {
    if (!BGM_TRACKS.some(t => t.id === trackId)) return;
    this.currentTrack = trackId;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
      this.startTavernBgm();
    }
  }

  setBgmVolume(vol) {
    this.bgmVolume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (this.bgmGain && this.ctx) this.bgmGain.gain.setTargetAtTime(this.bgmVolume, this.ctx.currentTime, 0.04);
  }

  setSfxVolume(vol) {
    this.sfxVolume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (this.sfxGain && this.ctx) this.sfxGain.gain.setTargetAtTime(this.sfxVolume, this.ctx.currentTime, 0.04);
  }

  startTavernBgm() {
    if (this.bgmTimer) return;
    const track = BGM_TRACKS.find(t => t.id === this.currentTrack) || BGM_TRACKS[0];
    this.bgmTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running' || this.muted || this.bgmVolume <= 0.005) return;
      const t = BGM_TRACKS.find(x => x.id === this.currentTrack) || track;
      const i = this.step++;
      const now = this.ctx.currentTime;
      const f = t.melody[i % t.melody.length];
      this.pluck(f, 0.42, 0.13, this.bgmGain, now, t.wave, t.cutoff);
      if (i % 2 === 0) {
        const bf = t.bass[Math.floor(i / 2) % t.bass.length];
        this.pluck(bf, 0.75, 0.15, this.bgmGain, now, 'triangle', Math.min(1200, t.cutoff));
      }
    }, track.tempoMs);
  }

  pluck(freq, dur, vol, dest, t0, wave = 'triangle', cutoff = 1600) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const filt = this.ctx.createBiquadFilter();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, t0);
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(cutoff, t0);
    filt.frequency.exponentialRampToValueAtTime(280, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(filt); filt.connect(g); g.connect(dest);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }

  play(kind) {
    this.init();
    if (!this.ctx || this.muted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    const now = this.ctx.currentTime;

    switch (kind) {
      case 'card_draw':
        this.noise(0.09, 2400, 0.14);
        this.tone(420, 680, 0.08, 'sine', 0.08);
        break;
      case 'card_slam':
        this.tone(145, 42, 0.16, 'triangle', 0.34);
        this.noise(0.11, 750, 0.25);
        break;
      case 'attack_hit':
        this.tone(180, 48, 0.18, 'sawtooth', 0.28);
        this.noise(0.15, 1300, 0.32);
        break;
      case 'crit':
        this.tone(130, 38, 0.24, 'sawtooth', 0.36);
        this.tone(880, 1760, 0.16, 'triangle', 0.24, 0.02);
        this.tone(1320, 2640, 0.22, 'sine', 0.2, 0.05);
        this.noise(0.18, 2200, 0.35);
        break;
      case 'hemorrhage':
        this.noise(0.22, 3200, 0.38);
        this.tone(240, 46, 0.28, 'sawtooth', 0.36);
        this.tone(920, 310, 0.22, 'triangle', 0.24, 0.04);
        break;
      case 'hemorrhage_kill':
        this.noise(0.32, 3600, 0.42);
        this.tone(160, 28, 0.55, 'sawtooth', 0.42);
        [622.25, 466.16, 311.13, 155.56].forEach((f, idx) =>
          this.tone(f, f * 0.92, 0.48, 'sawtooth', 0.2, idx * 0.055)
        );
        break;
      case 'emote':
        this.tone(480, 740, 0.11, 'sine', 0.13);
        break;
      case 'hero_transform':
        this.noise(0.28, 1200, 0.28);
        [220, 277.18, 329.63, 440, 554.37, 659.25, 880].forEach((f, idx) =>
          this.tone(f, f * 1.02, 0.85, 'triangle', 0.18, idx * 0.075)
        );
        break;
      case 'relic_pick':
        [587.33, 739.99, 880, 1174.66].forEach((f, idx) =>
          this.tone(f, f * 1.01, 0.45, 'sine', 0.17, idx * 0.065)
        );
        break;
      case 'spell_cast':
        this.tone(360, 1080, 0.28, 'sine', 0.16);
        this.tone(540, 1620, 0.24, 'triangle', 0.11, 0.04);
        break;
      case 'shield_pop':
        this.tone(1600, 2400, 0.16, 'triangle', 0.2);
        this.noise(0.14, 3800, 0.2);
        break;
      case 'heal':
        [523.25, 659.25, 783.99].forEach((f, idx) => this.tone(f, f * 1.03, 0.24, 'sine', 0.12, idx * 0.055));
        break;
      case 'armor':
        this.tone(320, 460, 0.12, 'square', 0.12);
        this.tone(640, 780, 0.14, 'triangle', 0.14, 0.04);
        break;
      case 'coin':
        this.tone(1318, 2637, 0.22, 'sine', 0.16);
        break;
      case 'end_turn':
        this.tone(260, 180, 0.12, 'triangle', 0.22);
        this.tone(390, 520, 0.16, 'sine', 0.12, 0.06);
        break;
      case 'legendary':
        [392, 493.88, 587.33, 783.99, 987.77, 1174.66].forEach((f, idx) =>
          this.tone(f, f * 1.01, 0.65, 'triangle', 0.18, idx * 0.065)
        );
        break;
      case 'titan_ability':
        this.noise(0.18, 2200, 0.24);
        [261.63, 392.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
          this.tone(f, f * 1.03, 0.72, 'sine', 0.19, idx * 0.05)
        );
        break;
      case 'magnetic_fuse':
        this.tone(240, 880, 0.22, 'sawtooth', 0.18);
        this.tone(660, 1320, 0.2, 'triangle', 0.16, 0.08);
        this.noise(0.14, 3400, 0.22);
        break;
      case 'forge_hammer':
        this.tone(920, 480, 0.18, 'square', 0.18);
        this.tone(1380, 1120, 0.28, 'triangle', 0.18, 0.06);
        this.noise(0.1, 3000, 0.2);
        break;
      case 'outcast_proc':
        this.tone(520, 1040, 0.16, 'sawtooth', 0.14);
        this.tone(780, 1560, 0.2, 'sine', 0.14, 0.04);
        break;
      case 'triple_golden':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) =>
          this.tone(f, f * 1.02, 0.52, 'triangle', 0.2, idx * 0.06)
        );
        break;
      case 'excavate':
        this.noise(0.11, 3200, 0.22);
        this.tone(980, 540, 0.12, 'square', 0.14);
        [587.33, 880, 1174.66].forEach((f, idx) =>
          this.tone(f, f * 1.02, 0.28, 'sine', 0.15, 0.04 + idx * 0.05)
        );
        break;
      case 'finale':
        [392.0, 493.88, 587.33, 783.99, 987.77].forEach((f, idx) =>
          this.tone(f, f * 1.015, 0.48, 'triangle', 0.18, idx * 0.045)
        );
        break;
      case 'miniaturize':
        this.tone(740, 1320, 0.12, 'sine', 0.14);
        this.tone(1046.5, 1567.98, 0.16, 'triangle', 0.12, 0.05);
        break;
      case 'secret':
        [329.63, 415.30, 523.25, 659.25].forEach((f, idx) =>
          this.tone(f, f * 1.03, 0.34, 'sine', 0.14, idx * 0.05)
        );
        break;
      case 'starship_launch':
        this.noise(0.42, 1600, 0.34);
        this.tone(90, 420, 0.45, 'sawtooth', 0.22);
        [261.63, 392.0, 523.25, 783.99, 1046.5].forEach((f, idx) =>
          this.tone(f, f * 1.04, 0.55, 'triangle', 0.18, idx * 0.06)
        );
        break;
      case 'infuse_complete':
        [440.0, 554.37, 659.25, 880.0, 1108.73].forEach((f, idx) =>
          this.tone(f, f * 1.02, 0.42, 'sine', 0.16, idx * 0.05)
        );
        this.noise(0.14, 2800, 0.16);
        break;
      case 'overkill_boom':
        this.tone(150, 34, 0.32, 'sawtooth', 0.38);
        this.noise(0.24, 1900, 0.36);
        this.tone(620, 220, 0.2, 'triangle', 0.2, 0.03);
        break;
      case 'board_click':
        this.pluck(520 + Math.random() * 320, 0.28, 0.2, this.sfxGain, now);
        break;
      case 'victory':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => this.tone(f, f, 0.55, 'triangle', 0.2, idx * 0.09));
        break;
      case 'defeat':
        [329.63, 293.66, 261.63, 220].forEach((f, idx) => this.tone(f, f * 0.94, 0.45, 'sawtooth', 0.12, idx * 0.14));
        break;
      default:
        this.tone(720, 960, 0.06, 'sine', 0.1);
    }
  }

  tone(f1, f2, dur, type = 'sine', peak = 0.15, delay = 0) {
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, f1), t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(this.sfxGain);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }

  noise(dur, cutoff = 1800, peak = 0.2) {
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = cutoff;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(peak, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    src.connect(f); f.connect(g); g.connect(this.sfxGain);
    src.start();
  }
}
