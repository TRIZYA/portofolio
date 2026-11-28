"use client";

import { useEffect, useRef } from "react";

const NODE_COUNT = 80;
const LINK_DISTANCE = 150;

export function PlexusBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let nodes: Array<{ x: number; y: number; vx: number; vy: number }> = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
      }));
    };
    const draw = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      const color = dark ? "255,255,255" : "0,0,0";
      ctx.clearRect(0, 0, width, height);
      nodes.forEach((node) => {
        node.x = (node.x + node.vx + width) % width;
        node.y = (node.y + node.vy + height) % height;
        nodes.forEach((other) => {
          const distance = Math.hypot(node.x - other.x, node.y - other.y);
          if (distance > 0 && distance < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(${color},${0.12 * (1 - distance / LINK_DISTANCE)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });
        ctx.fillStyle = `rgba(${color},0.22)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    animationFrame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="plexus-background" />;
}
