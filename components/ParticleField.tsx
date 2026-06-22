"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: 0 | 1; // 0 = blue, 1 = purple
  a: number;
};

const BLUE = "108, 140, 255"; // --color-accent
const PURPLE = "176, 108, 255"; // --color-accent-2

/**
 * Futuristic optical-fibre particle stream: blue & purple particles drifting
 * left-to-right across the hero, with faint connecting filaments. Canvas-based
 * for 60fps; honours prefers-reduced-motion (renders a single static frame).
 */
export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;

    function seed() {
      const density = Math.min(120, Math.floor((width * height) / 14000));
      particles = Array.from({ length: density }, () => spawn(true));
    }

    function spawn(anywhere: boolean): Particle {
      return {
        x: anywhere ? Math.random() * width : -10,
        y: Math.random() * height,
        vx: 0.15 + Math.random() * 0.55, // drift right
        vy: (Math.random() - 0.5) * 0.25,
        r: 0.8 + Math.random() * 1.8,
        hue: Math.random() > 0.5 ? 1 : 0,
        a: 0.25 + Math.random() * 0.5,
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);

      // Connecting filaments between nearby particles.
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 12000) {
            const alpha = (1 - dist2 / 12000) * 0.12;
            ctx!.strokeStyle = `rgba(${p.hue ? PURPLE : BLUE}, ${alpha})`;
            ctx!.lineWidth = 0.6;
            ctx!.beginPath();
            ctx!.moveTo(p.x, p.y);
            ctx!.lineTo(q.x, q.y);
            ctx!.stroke();
          }
        }
      }

      // Particles.
      for (const p of particles) {
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${p.hue ? PURPLE : BLUE}, ${p.a})`;
        ctx!.shadowBlur = 8;
        ctx!.shadowColor = `rgba(${p.hue ? PURPLE : BLUE}, 0.8)`;
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.shadowBlur = 0;
    }

    function tick() {
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > width + 10 || p.y < -10 || p.y > height + 10) {
          Object.assign(p, spawn(false));
        }
      }
      draw();
      raf = requestAnimationFrame(tick);
    }

    resize();
    if (reduced) {
      draw();
    } else {
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
