import { useEffect, useRef } from "react";
import useInView from "../../hooks/useInView";

/**
 * The hero backdrop: slanted light shafts (CSS) and drifting plankton drawn
 * on a 2D canvas. It replaces a three.js scene that cost ~880 KB to show the
 * same thing. The canvas only animates while the hero is on screen.
 */

const COUNT = 160;
const FOV = 8; // virtual camera distance; nearer plankton draw bigger

function makePlankton() {
  return Array.from({ length: COUNT }, () => ({
    x: (Math.random() - 0.5) * 18,
    y: (Math.random() - 0.5) * 12,
    z: (Math.random() - 0.5) * 10,
  }));
}

export default function OceanScene() {
  const [containerRef, inView] = useInView("0px");
  const canvasRef = useRef(null);
  const plankton = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return undefined;
    plankton.current ??= makePlankton();
    if (!performance.getEntriesByName?.("3d-ready").length) performance.mark?.("3d-ready");

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = (delta, angle) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#3fe8d3";
      const scale = height / 9; // world units → pixels, roughly the old camera
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      for (const p of plankton.current) {
        p.y += delta * 0.25;
        if (p.y > 6) p.y = -6;
        // Slow turn around the vertical axis, then a simple perspective.
        const x = p.x * cos + p.z * sin;
        const z = -p.x * sin + p.z * cos;
        const depth = FOV - z;
        if (depth <= 0.5) continue;
        const k = FOV / depth;
        const sx = width / 2 + x * scale * k;
        const sy = height / 2 - p.y * scale * k;
        if (sx < -4 || sx > width + 4 || sy < -4 || sy > height + 4) continue;
        // Fog: distant plankton fade into the water.
        ctx.globalAlpha = Math.max(0, Math.min(1, (16 - depth) / 10)) * 0.6;
        const r = Math.max(0.6, 1.6 * k);
        ctx.fillRect(sx - r / 2, sy - r / 2, r, r);
      }
      ctx.globalAlpha = 1;
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!inView || reduced) {
      draw(0, 0);
      return () => ro.disconnect();
    }

    let frame = 0;
    let last = performance.now();
    let angle = 0;
    const tick = (now) => {
      const delta = Math.min((now - last) / 1000, 0.1);
      last = now;
      angle += delta * 0.01;
      draw(delta, angle);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [inView]);

  return (
    <div ref={containerRef} className="ocean-scene">
      <div className="ocean-scene__rays">
        <span />
        <span />
        <span />
        <span />
      </div>
      <canvas ref={canvasRef} className="ocean-scene__canvas" />
    </div>
  );
}
