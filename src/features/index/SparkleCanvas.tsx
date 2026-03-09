import { useEffect, useRef } from "preact/hooks";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

export default function SparkleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Particle[] = [];
    let lastSpawn = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.015;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = p.life * 0.8;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `hsla(${p.hue}, 70%, 85%, 1)`;
        ctx.shadowColor = `hsla(${p.hue}, 80%, 80%, ${alpha})`;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(drawParticles);
    };
    drawParticles();

    const handleMousemove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastSpawn < 40) return;
      lastSpawn = now;

      for (let i = 0; i < 2; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.6 + 0.2;
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          life: 1,
          maxLife: 1,
          size: Math.random() * 2 + 1,
          hue: 200 + Math.random() * 40,
        });
      }
    };

    const handleClick = (e: MouseEvent) => {
      const burstCount = 35 + Math.floor(Math.random() * 20);
      const cx = e.clientX;
      const cy = e.clientY;

      for (let i = 0; i < burstCount; i++) {
        const angle =
          (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.3;
        const speed = Math.random() * 3 + 1.5;
        const hue =
          Math.random() < 0.3
            ? 30 + Math.random() * 30
            : 200 + Math.random() * 50;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          maxLife: 1,
          size: Math.random() * 3 + 1.5,
          hue,
        });
      }

      for (let i = 0; i < 15; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.2 + 0.3;
        particles.push({
          x: cx + (Math.random() - 0.5) * 6,
          y: cy + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          maxLife: 1,
          size: Math.random() * 2 + 0.5,
          hue: 40 + Math.random() * 20,
        });
      }

      const flash = document.createElement("div");
      flash.className =
        "fixed w-0 h-0 rounded-full bg-[radial-gradient(circle,rgba(255,240,200,0.5)_0%,rgba(255,200,100,0.15)_40%,transparent_70%)] pointer-events-none z-[25] -translate-x-1/2 -translate-y-1/2 animate-supernovaFlash";
      flash.style.left = `${cx}px`;
      flash.style.top = `${cy}px`;
      document.body.appendChild(flash);
      flash.addEventListener("animationend", () => flash.remove());
    };

    document.addEventListener("mousemove", handleMousemove);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("mousemove", handleMousemove);
      document.removeEventListener("click", handleClick);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="sparkle-canvas"
      class="pointer-events-none fixed inset-0 z-[20]"
      aria-hidden
    />
  );
}
