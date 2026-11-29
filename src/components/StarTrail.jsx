import { useEffect } from 'react';

// A real night-sky star field: tiny pinpoints of varying size and brightness,
// a few clumped together like real stars, nothing drawn over text or controls.
// Most of the field sits faintly visible; moving the cursor makes the stars it
// passes brighten and grow a touch — like the sky clearing where you look —
// then they settle back. Off for touch-only devices.
const TEXTY =
  'p,h1,h2,h3,h4,h5,h6,a,button,small,b,strong,em,i,li,code,pre,label,input,textarea,select,time,td,th,.name,.copy,.role,.lead,.eyebrow,.gl,.gfoot,.status,.pill,.catch,.tagrow,.num';
const REACH = 190;

export default function StarTrail() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, {
      position: 'fixed',
      inset: '0',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: '40',
    });
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const inkOf = () => {
      const pf = document.querySelector('.pf');
      const v = pf ? getComputedStyle(pf).getPropertyValue('--ink').trim() : '';
      return v || '#14161a';
    };
    const isDark = () => {
      const pf = document.querySelector('.pf');
      return !!pf && pf.classList.contains('dark');
    };

    // Text/control boxes in viewport coords, refreshed lazily on scroll/resize.
    let rects = [];
    let pendingRects = 0;
    let drawField = null;
    const collect = () => {
      pendingRects = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const next = [];
      document.querySelectorAll(TEXTY).forEach((el) => {
        if (el.closest('canvas')) return;
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) return;
        if (r.bottom < -10 || r.top > vh + 10 || r.right < -10 || r.left > vw + 10) return;
        next.push({ l: r.left - 4, t: r.top - 4, r: r.right + 4, b: r.bottom + 4 });
      });
      rects = next;
      // if nothing is animating, redraw the resting field with the new masks
      if (!raf && drawField) drawField(performance.now());
    };
    const scheduleRects = () => {
      if (pendingRects) return;
      pendingRects = requestAnimationFrame(collect);
    };
    const inText = (x, y) => {
      for (let i = 0; i < rects.length; i += 1) {
        const r = rects[i];
        if (x >= r.l && x <= r.r && y >= r.t && y <= r.b) return true;
      }
      return false;
    };

    const rng = (seed) => {
      let s = seed >>> 0;
      return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    };

    let stars = [];
    let raf = 0;
    let last = 0;
    let ink = inkOf();
    let dark = isDark();

    const makeStars = (w, h) => {
      const rand = rng(20261129);
      const n = Math.min(960, Math.max(260, Math.round((w * h) / 1600)));
      stars = [];
      // a handful of loose groups, so some stars sit close together like
      // real pairs and small clusters instead of perfectly even scatter
      const groups = [];
      for (let g = 0; g < Math.round(n / 26); g += 1) {
        groups.push({ x: rand() * w, y: rand() * h, s: 28 + rand() * 46 });
      }
      for (let i = 0; i < n; i += 1) {
        let x;
        let y;
        if (rand() < 0.34) {
          const g = groups[Math.floor(rand() * groups.length)];
          const a = rand() * Math.PI * 2;
          const d = Math.sqrt(rand()) * g.s;
          x = g.x + Math.cos(a) * d;
          y = g.y + Math.sin(a) * d;
        } else {
          x = 8 + rand() * (w - 16);
          y = 8 + rand() * (h - 16);
        }
        x = Math.min(w - 6, Math.max(6, x));
        y = Math.min(h - 6, Math.max(6, y));
        // most stars are pinpricks, a rare few are properly bright
        const big = rand();
        const r = 0.35 + Math.pow(rand(), 3) * 1.15 + (big > 0.97 ? 0.5 : 0);
        const base = 0.13 + Math.pow(rand(), 2.2) * 0.5;
        stars.push({
          x,
          y,
          r,
          base,
          // some stars are almost invisible until the cursor comes near
          latent: rand() < 0.35,
          peak: 0.6 + rand() * 0.4,
          boost: 0,
          phase: rand() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      makeStars(window.innerWidth, window.innerHeight);
      render(performance.now());
    };
    window.addEventListener('resize', resize);
    collect();
    window.addEventListener('scroll', scheduleRects, true);
    window.addEventListener('resize', scheduleRects);

    const render = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ink;
      const tone = dark ? 1 : 0.85;
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (inText(s.x, s.y)) continue;
        const b = s.boost;
        const rest = s.latent ? 0.015 : s.base;
        let a = rest + b * (s.peak - rest);
        if (b > 0.04) a *= 1 - 0.1 + 0.1 * Math.sin(now / 280 + s.phase);
        ctx.globalAlpha = Math.min(0.9, a * tone);
        const rr = Math.max(0.5, s.r * (1 + b * 0.4));
        if (dark && b > 0.4 && s.r > 0.85) {
          // faint bloom on the brightest stars, like a long exposure
          ctx.globalAlpha = Math.min(0.16, a * tone * 0.22);
          ctx.beginPath();
          ctx.arc(s.x, s.y, rr * 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = Math.min(0.9, a * tone);
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, rr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    drawField = render;

    const tick = (now) => {
      const dt = Math.min(Math.max(now - last, 1), 50);
      last = now;
      const decay = Math.exp(-dt / (reduce ? 520 : 760));
      let alive = 0;
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (s.boost > 0) {
          s.boost *= decay;
          if (s.boost < 0.012) s.boost = 0;
          else alive += 1;
        }
      }
      render(now);
      raf = alive ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    resize();

    let lx = null;
    let ly = null;

    // Segment-to-point distance, so fast cursor jumps still wake every star
    // along the way.
    const segDist = (x, y, x1, y1, x2, y2) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len2 = dx * dx + dy * dy;
      let t = len2 ? ((x - x1) * dx + (y - y1) * dy) / len2 : 0;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(x - (x1 + dx * t), y - (y1 + dy * t));
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const x = e.clientX;
      const y = e.clientY;
      ink = inkOf();
      dark = isDark();
      if (lx === null) {
        lx = x;
        ly = y;
        return;
      }
      let lit = 0;
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const d = segDist(s.x, s.y, lx, ly, x, y);
        if (d < REACH) {
          const add = 1 - d / REACH;
          if (add > s.boost) {
            s.boost = add;
            lit += 1;
          }
        }
      }
      lx = x;
      ly = y;
      if (lit) start();
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', scheduleRects, true);
      window.removeEventListener('resize', scheduleRects);
      if (pendingRects) cancelAnimationFrame(pendingRects);
      if (raf) cancelAnimationFrame(raf);
      canvas.remove();
    };
  }, []);

  return null;
}