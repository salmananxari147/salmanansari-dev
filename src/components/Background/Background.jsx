import { useEffect, useRef } from 'react';
import './Background.css';

export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    const context = canvas.getContext('2d', { alpha: true });
    const mobile = window.matchMedia('(max-width: 760px)').matches;
    const count = mobile ? 12 : 28;
    const pointer = { x: 0, y: 0, active: false };
    let frame = 0;
    let running = true;
    const particles = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      particles.length = 0;
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
        });
      }
    };

    const draw = () => {
      if (!running) return;
      frame = window.requestAnimationFrame(draw);
      if (document.hidden) return;

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const link = mobile ? 70 : 100;
      const linkSq = link * link;

      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
        if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 22500 && distSq > 0) {
            particle.x += dx * 0.003;
            particle.y += dy * 0.003;
          }
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > linkSq) continue;

          const dist = Math.sqrt(distSq);
          context.strokeStyle = `rgba(249, 115, 22, ${((1 - dist / link) * 0.14).toFixed(3)})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      context.fillStyle = 'rgba(235, 238, 245, 0.4)';
      for (const particle of particles) {
        context.beginPath();
        context.arc(particle.x, particle.y, 1.2, 0, Math.PI * 2);
        context.fill();
      }
    };

    const onMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    seed();

    // Defer start slightly to let the main page thread paint freely
    const timer = setTimeout(() => {
      frame = window.requestAnimationFrame(draw);
    }, 100);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    return () => {
      running = false;
      clearTimeout(timer);
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="site-bg" aria-hidden="true">
      <span className="site-bg__blob site-bg__blob--a" />
      <span className="site-bg__blob site-bg__blob--b" />
      <span className="site-bg__blob site-bg__blob--c" />
      <canvas ref={canvasRef} className="site-bg__net" />
    </div>
  );
}
