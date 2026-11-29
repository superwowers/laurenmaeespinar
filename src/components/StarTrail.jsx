import { useEffect } from 'react';

// Cursor stardust, real-sky style: tiny pinpoints of varying size and
// brightness appear along the pointer path as it moves, twinkle briefly and
// fade. Nothing is drawn over text or controls. Off for touch-only devices.
const TEXTY =
  'p,h1,h2,h3,h4,h5,h6,a,button,small,b,strong,em,i,li,code,pre,label,input,textarea,select,time,td,th,.name,.copy,.role,.lead,.eyebrow,.gl,.gfoot,.status,.pill,.catch,.tagrow,.num';
const MAX = 640;
const STEP = 9;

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
    // render at least 1.5x so sub-pixel star dots stay round, not blocky
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
    const fit = () => {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();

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

    const stars = [];
    let raf = 0;
    let last = 0;
    let px = null;
    let py = null;
    let pmove = 0;
    let ink = inkOf();
    let dark = isDark();

    const spawn = (x, y) => {
      if (stars.length >= MAX) return;
      const r = 0.45 + Math.pow(Math.random(), 2.4) * 1.5 + (Math.random() > 0.93 ? 0.6 : 0);
      const life = (reduce ? 1400 : 1800) + Math.random() * (reduce ? 800 : 1200);
      stars.push({
        x,
        y,
        r,
        life,
        max: life,
        vx: (Math.random() - 0.5) * (reduce ? 14 : 38),
        vy: (Math.random() - 0.5) * (reduce ? 14 : 38),
        phase: Math.random() * Math.PI * 2,
        a: 0.45 + Math.random() * 0.55,
      });
    };

    const scatter = (px, py, count, reach) => {
      for (let k = 0; k < count; k += 1) {
        const ang = Math.random() * Math.PI * 2;
        const d = Math.sqrt(Math.random()) * reach;
        const x = px + Math.cos(ang) * d;
        const y = py + Math.sin(ang) * d;
        if (inText(x, y)) continue;
        spawn(x, y);
      }
    };

    const render = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ink;
      const tone = dark ? 1 : 0.88;
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (inText(s.x, s.y)) continue;
        const t = s.life / s.max;
        const fade = Math.min(1, t * 1.7);
        const twinkle = 1 - 0.16 + 0.16 * Math.sin(now / 190 + s.phase);
        const alpha = Math.min(0.95, s.a * fade * twinkle * tone);
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // a star pinned to the pointer, so the effect visibly follows the cursor
      if (px !== null) {
        const idle = now - pmove;
        if (idle < 700 && !inText(px, py)) {
          const k = 1 - idle / 700;
          const tw = 1 - 0.14 + 0.14 * Math.sin(now / 150);
          ctx.globalAlpha = Math.min(0.95, 0.9 * k * tw * tone);
          ctx.beginPath();
          ctx.arc(px, py, 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      const dt = Math.min(Math.max(now - last, 1), 50);
      last = now;
      for (let i = stars.length - 1; i >= 0; i -= 1) {
        const s = stars[i];
        s.life -= dt;
        if (s.life <= 0) {
          stars[i] = stars[stars.length - 1];
          stars.pop();
          continue;
        }
        s.x += (s.vx * dt) / 1000;
        s.y += (s.vy * dt) / 1000;
      }
      render(now);
      raf = stars.length || (px !== null && now - pmove < 800) ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      fit();
      if (!raf) render(performance.now());
    };

    collect();
    window.addEventListener('scroll', scheduleRects, true);
    window.addEventListener('resize', scheduleRects);
    window.addEventListener('resize', onResize);

    let lx = null;
    let ly = null;

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const x = e.clientX;
      const y = e.clientY;
      ink = inkOf();
      dark = isDark();
      px = x;
      py = y;
      pmove = performance.now();
      if (lx === null) {
        lx = x;
        ly = y;
        scatter(x, y, 6, 26);
        start();
        return;
      }
      const dx = x - lx;
      const dy = y - ly;
      const dist = Math.hypot(dx, dy);
      const n = Math.max(1, Math.round(dist / STEP));
      for (let i = 1; i <= n; i += 1) {
        scatter(lx + (dx * i) / n, ly + (dy * i) / n, 2 + Math.floor(Math.random() * 3), 28);
      }
      // a tiny flick should still sparkle a little
      if (dist < 16) scatter(x, y, 5, 40);
      lx = x;
      ly = y;
      start();
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', scheduleRects, true);
      window.removeEventListener('resize', scheduleRects);
      if (pendingRects) cancelAnimationFrame(pendingRects);
      if (raf) cancelAnimationFrame(raf);
      canvas.remove();
    };
  }, []);

  return null;
}