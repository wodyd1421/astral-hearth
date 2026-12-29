// ASTRAL HEARTH — Update 7 (v7.6): High-FPS HTML5 Canvas Particle & Shockwave VFX Engine!
// Renders non-blocking particle bursts, shockwave rings, slash arcs & screen-shake over the live tabletop.

const PALETTES = {
  fireball:   ['#ffdd66', '#ff8822', '#ff3b14', '#fff3c4'],
  crit:       ['#fff6a3', '#ffd23f', '#ff9d00', '#ffffff'],
  hemorrhage: ['#ff1e42', '#b80028', '#ff6e84', '#5c0014'],
  shield_pop: ['#fff8c4', '#ffe159', '#99e6ff', '#ffffff'],
  titan_beam: ['#ffe885', '#7be3ff', '#ffffff', '#c59bff'],
  magnetic:   ['#5ef2ff', '#26b6ff', '#d6fbff', '#ffde59'],
  void:       ['#c86bff', '#7a2cff', '#ff5cc8', '#e6ccff'],
  heal:       ['#6bff95', '#c8ffd8', '#38d97c', '#fff6b3'],
  outcast:    ['#00ff9d', '#9b4dff', '#7dffcc', '#ffffff'],
  forge:      ['#ffae2b', '#ff6200', '#fff0a8', '#ffd27a'],
  starship:   ['#69d8ff', '#ffe26a', '#358cff', '#ffffff'],
  infuse:     ['#ff3868', '#ff80b0', '#ffd24d', '#ffffff'],
  overkill:   ['#ff5a22', '#ffd23f', '#ff1e42', '#ffffff'],
  hit:        ['#ffd98a', '#ff6b4a', '#ffffff']
};

export class VfxEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.rings = [];
    this.slashes = [];
    this.rafId = null;
  }

  attach(canvasEl) {
    if (!canvasEl) return;
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.resize();
  }

  stop() {
    if (this.rafId) {
      try { cancelAnimationFrame(this.rafId); } catch (_) {}
      this.rafId = null;
    }
    this.particles.length = 0;
    this.rings.length = 0;
    this.slashes.length = 0;
    if (this.ctx && this.canvas) {
      try { this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); } catch (_) {}
    }
    this.canvas = null;
    this.ctx = null;
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (this.canvas.width !== Math.floor(w * dpr) || this.canvas.height !== Math.floor(h * dpr)) {
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
      if (this.ctx) this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  burst(kind = 'hit', x = window.innerWidth / 2, y = window.innerHeight / 2, count = 26) {
    const pal = PALETTES[kind] || PALETTES.hit;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (kind === 'crit' || kind === 'titan_beam' || kind === 'starship' || kind === 'overkill' ? 3.2 : 2.1) + Math.random() * 5.2;
      this.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (kind === 'heal' ? 2.6 : kind === 'infuse' ? 1.4 : 0.4),
        r: 2.2 + Math.random() * (kind === 'titan_beam' || kind === 'starship' ? 5.2 : 3.6),
        life: 1,
        decay: 0.022 + Math.random() * 0.022,
        color: pal[i % pal.length],
        gravity: kind === 'heal' ? -0.06 : (kind === 'void' || kind === 'infuse' || kind === 'starship') ? 0 : 0.11
      });
    }
    this.rings.push({
      x, y,
      r: 8,
      maxR: (kind === 'titan_beam' || kind === 'starship') ? 160 : (kind === 'crit' || kind === 'hemorrhage' || kind === 'overkill') ? 118 : 76,
      life: 1,
      color: pal[0],
      width: (kind === 'titan_beam' || kind === 'starship') ? 6 : 3.5
    });
    if (kind === 'crit' || kind === 'hemorrhage' || kind === 'outcast' || kind === 'overkill') {
      this.slashes.push({ x, y, life: 1, color: pal[0], doubleX: kind === 'hemorrhage' || kind === 'overkill' });
    }
    this.ensureLoop();
  }

  beam(kind = 'titan_beam', x = window.innerWidth / 2, y = window.innerHeight / 2) {
    this.burst(kind, x, y, 42);
    const pal = PALETTES[kind] || PALETTES.titan_beam;
    for (let i = 0; i < 18; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 44,
        y: y - Math.random() * 240,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 3.5 + Math.random() * 4,
        r: 2.8 + Math.random() * 3.2,
        life: 1,
        decay: 0.024,
        color: pal[i % pal.length],
        gravity: 0.04
      });
    }
    this.ensureLoop();
  }

  shake(targetEl, heavy = false) {
    if (!targetEl) return;
    const cls = heavy ? 'vfx-shake-heavy' : 'vfx-shake-light';
    targetEl.classList.remove('vfx-shake-heavy', 'vfx-shake-light');
    void targetEl.offsetWidth;
    targetEl.classList.add(cls);
    setTimeout(() => targetEl.classList.remove(cls), heavy ? 420 : 240);
  }

  ensureLoop() {
    if (this.rafId || !this.ctx || !this.canvas) return;
    const tick = () => {
      if (!this.canvas || !document.body.contains(this.canvas)) {
        this.rafId = null;
        return;
      }
      this.resize();
      const ctx = this.ctx;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = this.rings.length - 1; i >= 0; i--) {
        const rg = this.rings[i];
        rg.r += (rg.maxR - rg.r) * 0.16;
        rg.life -= 0.045;
        if (rg.life <= 0) { this.rings.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = rg.life * 0.85;
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = rg.width * rg.life;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = this.slashes.length - 1; i >= 0; i--) {
        const sl = this.slashes[i];
        sl.life -= 0.055;
        if (sl.life <= 0) { this.slashes.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = sl.life;
        ctx.strokeStyle = sl.color;
        ctx.lineWidth = 5 * sl.life;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sl.x - 54, sl.y - 42);
        ctx.lineTo(sl.x + 54, sl.y + 42);
        if (sl.doubleX) {
          ctx.moveTo(sl.x + 54, sl.y - 42);
          ctx.lineTo(sl.x - 54, sl.y + 42);
        }
        ctx.stroke();
        ctx.restore();
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.97;
        p.life -= p.decay;
        if (p.life <= 0) { this.particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, p.r * p.life), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (this.particles.length > 0 || this.rings.length > 0 || this.slashes.length > 0) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }
}
