"use client";

import { useEffect, useRef } from "react";

/**
 * Wallpaper do site: um terreno 3D em wireframe, monocromático,
 * que "anda" devagar em direção à câmera e reage ao mouse.
 * Fica parado quando `paused` é true ou com "reduzir movimento".
 */

const COLS = 56;
const ROWS = 42;
const X_SPAN = 13;
const Z_NEAR = 1.4;
const Z_FAR = 34;
const SPEED = 0.9;
const CAMERA_HEIGHT = 1.25;

function terrainHeight(x: number, z: number): number {
  const side = Math.min(Math.abs(x) / 9.5, 1.35);
  const valley = Math.pow(side, 2.4) * 3.4;

  const n =
    Math.sin(x * 0.55 + z * 0.35) * 0.5 +
    Math.sin(x * 0.21 - z * 0.62) * 0.6 +
    Math.sin(z * 0.17 + x * 0.93) * 0.25;

  return valley * (0.72 + 0.32 * n) + n * 0.1;
}

// Estrelas com posições fixas (pseudoaleatório determinístico).
const STARS = Array.from({ length: 90 }, (_, i) => {
  const r = (seed: number) => {
    const v = Math.sin(seed * 9301 + 49297) * 233280;
    return v - Math.floor(v);
  };
  return {
    x: r(i + 1),
    y: r(i + 101) * 0.85,
    size: r(i + 201) * 1.1 + 0.3,
    phase: r(i + 301) * Math.PI * 2,
  };
});

export default function Wallpaper({ paused = false }: { paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastDraw = 0;
    let time = 0;

    // Paralaxe do mouse (alvo e valor suavizado).
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const horizon = height * (0.5 + pointer.y * 0.02);
      const fov = Math.max(width, height) * 0.55;
      const camX = pointer.x * 0.9;
      const camY = CAMERA_HEIGHT + pointer.y * 0.25;
      const offset = time * SPEED;

      // Céu: estrelas piscando de leve.
      for (const star of STARS) {
        const twinkle = 0.35 + 0.35 * Math.sin(time * 0.8 + star.phase);
        ctx.fillStyle = `rgba(255,255,255,${0.08 + twinkle * 0.25})`;
        ctx.fillRect(
          star.x * width - pointer.x * 6,
          star.y * horizon,
          star.size,
          star.size
        );
      }

      // Brilho no horizonte.
      const glow = ctx.createRadialGradient(
        width / 2,
        horizon,
        0,
        width / 2,
        horizon,
        width * 0.55
      );
      glow.addColorStop(0, "rgba(255,255,255,0.07)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Projeta todos os pontos do terreno.
      const points: { x: number; y: number }[][] = [];
      const alphas: number[] = [];

      for (let r = 0; r < ROWS; r++) {
        const t = r / (ROWS - 1);
        const z = Z_NEAR + Math.pow(t, 1.6) * (Z_FAR - Z_NEAR);
        const row: { x: number; y: number }[] = [];

        for (let c = 0; c < COLS; c++) {
          const x = -X_SPAN + (c / (COLS - 1)) * X_SPAN * 2;
          const y = terrainHeight(x, z + offset);
          row.push({
            x: width / 2 + ((x - camX) * fov) / z,
            y: horizon + ((camY - y) * fov) / z,
          });
        }

        points.push(row);
        // Some no horizonte e perto da câmera.
        const fadeFar = 1 - t;
        const fadeNear = Math.min(1, t * 6);
        alphas.push(Math.pow(fadeFar, 1.3) * fadeNear);
      }

      ctx.lineWidth = 1;

      // Linhas horizontais (do fundo para a frente).
      for (let r = ROWS - 1; r >= 0; r--) {
        const row = points[r];
        ctx.strokeStyle = `rgba(255,255,255,${alphas[r] * 0.22})`;
        ctx.beginPath();
        ctx.moveTo(row[0].x, row[0].y);
        for (let c = 1; c < COLS; c++) ctx.lineTo(row[c].x, row[c].y);
        ctx.stroke();
      }

      // Linhas de profundidade, desenhadas em lote por faixa.
      for (let r = 1; r < ROWS; r++) {
        ctx.strokeStyle = `rgba(255,255,255,${alphas[r] * 0.1})`;
        ctx.beginPath();
        for (let c = 0; c < COLS; c += 2) {
          ctx.moveTo(points[r - 1][c].x, points[r - 1][c].y);
          ctx.lineTo(points[r][c].x, points[r][c].y);
        }
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      frame = window.requestAnimationFrame(loop);

      // ~30 fps é suficiente para um fundo.
      if (now - lastDraw < 33) return;
      const delta = lastDraw ? Math.min((now - lastDraw) / 1000, 0.1) : 0;
      lastDraw = now;

      if (pausedRef.current) return;

      time += delta;
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.tx = (event.clientX / width) * 2 - 1;
      pointer.ty = (event.clientY / height) * 2 - 1;
    };

    const onResize = () => {
      resize();
      draw();
    };

    resize();
    draw();

    if (!reduceMotion) {
      frame = window.requestAnimationFrame(loop);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0">
      <canvas ref={canvasRef} className="absolute inset-0" />
      {/* Vinheta */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)]" />
      {/* Granulado de filme */}
      <div className="grain absolute inset-0 opacity-[0.07]" />
    </div>
  );
}
