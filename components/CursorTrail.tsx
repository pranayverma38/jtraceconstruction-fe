"use client";
import { useEffect, useState } from "react";

/** Port of the original fixed 2D-canvas "oscillating trails" cursor effect (desktop ≥1121px only). */
function Trails() {
  useEffect(() => {
    const canvas = document.getElementById("canvas") as HTMLCanvasElement;
    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D & { running: boolean; frame: number };
    const pos = { x: 0, y: 0 };
    const settings = { friction: 0.5, trails: 10, size: 10, dampening: 0.1, tension: 0.98 };

    class Node { x = 0; y = 0; vx = 0; vy = 0; }
    class Line {
      spring: number; friction: number; nodes: Node[] = [];
      constructor(spring: number) {
        this.spring = spring + 0.1 * Math.random() - 0.02;
        this.friction = settings.friction + 0.01 * Math.random() - 0.002;
        for (let i = 0; i < settings.size; i++) {
          const n = new Node();
          n.x = pos.x; n.y = pos.y;
          this.nodes.push(n);
        }
      }
      update() {
        let spring = this.spring;
        let t = this.nodes[0];
        t.vx += (pos.x - t.x) * spring;
        t.vy += (pos.y - t.y) * spring;
        for (let i = 0, n = this.nodes.length; i < n; i++) {
          t = this.nodes[i];
          if (i > 0) {
            const prev = this.nodes[i - 1];
            t.vx += (prev.x - t.x) * spring;
            t.vy += (prev.y - t.y) * spring;
            t.vx += prev.vx * settings.dampening;
            t.vy += prev.vy * settings.dampening;
          }
          t.vx *= this.friction;
          t.vy *= this.friction;
          t.x += t.vx;
          t.y += t.vy;
          spring *= settings.tension;
        }
      }
      draw() {
        let a = this.nodes[0], b: Node;
        let x = a.x, y = a.y;
        ctx.beginPath();
        ctx.moveTo(x, y);
        let i = 1;
        for (const last = this.nodes.length - 2; i < last; i++) {
          a = this.nodes[i];
          b = this.nodes[i + 1];
          x = 0.5 * (a.x + b.x);
          y = 0.5 * (a.y + b.y);
          ctx.quadraticCurveTo(a.x, a.y, x, y);
        }
        a = this.nodes[i];
        b = this.nodes[i + 1];
        ctx.quadraticCurveTo(a.x, a.y, b.x, b.y);
        ctx.stroke();
        ctx.closePath();
      }
    }

    let lines: Line[] = [];
    const loop = () => {
      if (!ctx.running) return;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "hsla(34.19, 34.96%, 48.24%, 0.2)";
      ctx.lineWidth = 1;
      for (const l of lines) { l.update(); l.draw(); }
      ctx.frame++;
      requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => { pos.x = e.clientX; pos.y = e.clientY; };
    const onFirst = (e: MouseEvent) => {
      document.removeEventListener("mousemove", onFirst);
      document.addEventListener("mousemove", onMove);
      onMove(e);
      lines = [];
      for (let i = 0; i < settings.trails; i++) lines.push(new Line(0.4 + (i / settings.trails) * 0.025));
      loop();
    };
    const resize = () => { canvas.width = window.innerWidth - 20; canvas.height = window.innerHeight; };

    ctx.running = true;
    ctx.frame = 1;
    document.addEventListener("mousemove", onFirst);
    window.addEventListener("resize", resize);
    resize();
    return () => {
      ctx.running = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      document.removeEventListener("mousemove", onFirst);
      document.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="canvas" className="pointer-events-none fixed inset-0 z-100" />;
}

export function CursorTrail() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1121px)");
    setOn(mq.matches);
    const h = (e: MediaQueryListEvent) => setOn(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  return on ? <Trails /> : null;
}
