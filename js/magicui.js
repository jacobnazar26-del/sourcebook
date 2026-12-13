/*
  Vanilla JS ports of Magic UI components (https://magicui.design, MIT License).
  - Marquee: repeats the track so the loop is seamless (React prop `repeat`).
  - AnimatedBeam: curved SVG paths between two elements with a moving gradient,
    redrawn on resize (React props: curvature, reverse, duration, delay, colors).
*/
{
  // Marquee
  for (const m of document.querySelectorAll('.marquee')) {
    const track = m.querySelector('.marquee-track');
    const n = +(m.dataset.repeat || 4);
    for (let i = 1; i < n; i++) {
      const c = track.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      m.appendChild(c);
    }
  }

  // Animated Beam
  const NS = 'http://www.w3.org/2000/svg';
  function animatedBeam(svg, container, from, to, o) {
    const id = 'beam' + Math.random().toString(36).slice(2, 8);
    const g = document.createElementNS(NS, 'g');
    g.innerHTML =
      `<path class="base" stroke="${o.pathColor}" stroke-width="${o.pathWidth}" stroke-opacity="${o.pathOpacity}" fill="none" stroke-linecap="round"/>` +
      `<path class="glow" stroke="url(#${id})" stroke-width="${o.pathWidth + 1}" fill="none" stroke-linecap="round"/>` +
      `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse">` +
      `<stop stop-color="${o.start}" stop-opacity="0"/><stop stop-color="${o.start}"/>` +
      `<stop offset="32.5%" stop-color="${o.stop}"/><stop offset="100%" stop-color="${o.stop}" stop-opacity="0"/>` +
      `</linearGradient></defs>`;
    svg.appendChild(g);
    const grad = g.querySelector('linearGradient');
    let box = { x0: 0, w: 1 };
    function layout() {
      const c = container.getBoundingClientRect();
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      const sx = a.left - c.left + a.width / 2 + (o.startXOffset || 0);
      const sy = a.top - c.top + a.height / 2;
      const ex = b.left - c.left + b.width / 2;
      const ey = b.top - c.top + b.height / 2;
      const cy = sy - o.curvature;
      const d = `M ${sx},${sy} Q ${(sx + ex) / 2},${cy} ${ex},${ey}`;
      g.querySelectorAll('path').forEach(p => p.setAttribute('d', d));
      box = { x0: Math.min(sx, ex), w: Math.abs(ex - sx) || 1, y: sy };
      grad.setAttribute('y1', 0); grad.setAttribute('y2', 0);
    }
    const t0 = performance.now() + o.delay * 1000;
    function tick(now) {
      let p = ((now - t0) / (o.duration * 1000)) % 1;
      if (p < 0) p += 1;
      // React original animates x1 10%→110%, x2 0%→100% (reverse: 90%→-10%, 100%→0%)
      const x1 = o.reverse ? 0.9 - p : 0.1 + p;
      const x2 = o.reverse ? 1.0 - p : 0.0 + p;
      grad.setAttribute('x1', box.x0 + x1 * box.w);
      grad.setAttribute('x2', box.x0 + x2 * box.w);
      requestAnimationFrame(tick);
    }
    layout();
    new ResizeObserver(layout).observe(container);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(tick);
  }

  const stage = document.getElementById('beamStage');
  const svg = document.getElementById('beams');
  if (stage && svg) {
    const hub = document.getElementById('hub');
    const base = { pathColor: '#9AA59F', pathWidth: 2, pathOpacity: 0.25, start: '#E9C27F', stop: '#8A5A1C', duration: 4, delay: 0 };
    ['b1', 'b2', 'b3'].forEach((id, i) =>
      animatedBeam(svg, stage, document.getElementById(id), hub, { ...base, curvature: [40, 0, -40][i], delay: i * 0.4 }));
    ['u1', 'u2', 'u3', 'u4'].forEach((id, i) =>
      animatedBeam(svg, stage, hub, document.getElementById(id), { ...base, curvature: [50, 15, -15, -50][i], delay: 1.2 + i * 0.3, start: '#B8D8C4', stop: '#5E7F6E' }));
  }
}
