"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

export function SpringCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const motionDisabled = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion
  );
  const [resetCount, setResetCount] = useState<number>(0);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const animationFrameRef = useRef<number | null>(null);

  // Animation Loop & Particle Lifecycle
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = 280 * 2;

    const cols = Math.floor(canvas.width / 48);
    const rows = Math.floor(canvas.height / 48);
    const particles: Particle[] = [];

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = (i + 0.5) * 48;
        const y = (j + 0.5) * 48;
        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: 0,
          vy: 0,
        });
      }
    }

    if (!isRunning || motionDisabled) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particles) {
          ctx.beginPath();
          ctx.arc(p.originX, p.originY, 3, 0, Math.PI * 2);
          ctx.fillStyle = "#191919";
          ctx.fill();
        }
      }
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const spring = 0.05;
    const damping = 0.88;
    const mouseRadius = 140 * 2;

    function render() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Spring force towards origin
        const dx = p.originX - p.x;
        const dy = p.originY - p.y;
        p.vx += dx * spring;
        p.vy += dy * spring;

        // Pointer repulsion force
        if (mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (dist < mouseRadius && dist > 0) {
            const force = (1 - dist / mouseRadius) * 8;
            p.vx += (mdx / dist) * force;
            p.vy += (mdy / dist) * force;
          }
        }

        // Apply damping
        p.vx *= damping;
        p.vy *= damping;

        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#191919";
        ctx.fill();

        // Draw spring connection to origin
        ctx.beginPath();
        ctx.moveTo(p.originX, p.originY);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = "rgba(25, 25, 25, 0.15)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    }

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isRunning, motionDisabled, resetCount]);

  function handleMouseMove(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    mouseRef.current = {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      active: true,
    };
  }

  function handleMouseLeave() {
    mouseRef.current.active = false;
  }

  function handleReset() {
    setResetCount((prev) => prev + 1);
  }

  return (
    <div className="p-6 md:p-8 bg-surface border border-hairline space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-4">
        <div>
          <span className="font-mono text-xs text-ink-faint uppercase tracking-wider">
            Creative Coding Sandbox 02
          </span>
          <h3 className="font-display text-2xl text-ink font-normal">
            Spring Physics Particle Force-Field
          </h3>
          <p className="font-mono text-xs text-ink-muted mt-1">
            Hooke&apos;s Law spring tension, velocity damping, and 2D pointer displacement.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setIsRunning(!isRunning)}
            className="gap-1.5"
            disabled={motionDisabled}
          >
            {isRunning ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Simulate</span>
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={handleReset}
            className="gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Grid</span>
          </Button>
        </div>
      </div>

      {/* Canvas Frame */}
      <div className="relative w-full h-[280px] bg-canvas border border-hairline overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full h-full cursor-crosshair"
        />
        <div className="absolute bottom-3 left-4 pointer-events-none font-mono text-[10px] text-ink-muted bg-canvas/80 px-2 py-0.5 border border-hairline">
          Move cursor or drag across the grid to exert force
        </div>
      </div>
    </div>
  );
}
