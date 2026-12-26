"use client";

import { useEffect, useRef } from "react";

const POINTS = 24;
const SPEED = 30; // How fast each point catches up with the one ahead, per second.
const WIDTH = 5;

/*
 * A thin line in the accent colour that follows the mouse, like the lines in the hero.
 * It fades out when the mouse rests, and never runs on touch screens or with reduced motion.
 */
export default function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const allowed = matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: 0, y: 0 };
    let points: { x: number; y: number }[] = [];
    let frame = 0;
    let last = 0;
    let color = "";

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = innerWidth * ratio;
      canvas.height = innerHeight * ratio;
      context.scale(ratio, ratio);
      context.lineCap = "round";
    };

    const rest = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      context.clearRect(0, 0, innerWidth, innerHeight);
    };

    // Forget the position too, so the line does not streak across when the mouse comes back.
    const leave = () => {
      rest();
      points = [];
    };

    const draw = (now: number) => {
      const follow = 1 - Math.exp((-SPEED * Math.min(now - last, 50)) / 1000);
      last = now;

      points[0] = { ...mouse };
      for (let i = 1; i < POINTS; i++) {
        points[i].x += (points[i - 1].x - points[i].x) * follow;
        points[i].y += (points[i - 1].y - points[i].y) * follow;
      }

      context.clearRect(0, 0, innerWidth, innerHeight);
      context.strokeStyle = color;
      for (let i = 1; i < POINTS - 1; i++) {
        const strength = 1 - i / POINTS;
        const [before, point, after] = [points[i - 1], points[i], points[i + 1]];
        context.globalAlpha = strength * 0.8;
        context.lineWidth = WIDTH * strength;
        context.beginPath();
        context.moveTo((before.x + point.x) / 2, (before.y + point.y) / 2);
        context.quadraticCurveTo(point.x, point.y, (point.x + after.x) / 2, (point.y + after.y) / 2);
        context.stroke();
      }

      const tail = points[POINTS - 1];
      if (Math.hypot(mouse.x - tail.x, mouse.y - tail.y) < 1) rest();
      else frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !allowed.matches || reduced.matches) return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!points.length) points = Array.from({ length: POINTS }, () => ({ ...mouse }));
      if (!frame) {
        color = getComputedStyle(canvas).color;
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      leave();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className="cursor-trail" aria-hidden="true" />;
}
