import { useEffect, useRef } from "preact/hooks";

interface ConstellationStar {
  x: number;
  y: number;
  born: number;
  size: number;
  hue: number;
}

const MAX_LINE_DIST = 220;

export default function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cStars: ConstellationStar[] = [];
    let animationId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const drawConstellation = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = Date.now();

      for (let i = 0; i < cStars.length; i++) {
        for (let j = i + 1; j < cStars.length; j++) {
          const a = cStars[i];
          const b = cStars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MAX_LINE_DIST) {
            const alpha = (1 - dist / MAX_LINE_DIST) * 0.35;
            const fadeA = Math.min((now - a.born) / 800, 1);
            const fadeB = Math.min((now - b.born) / 800, 1);
            const fade = Math.min(fadeA, fadeB);

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(180, 210, 255, ${alpha * fade})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      for (const s of cStars) {
        const age = (now - s.born) / 1000;
        const fadeIn = Math.min(age / 0.5, 1);
        const pulse = 1 + Math.sin(age * 1.8 + s.x) * 0.2;

        ctx.save();
        ctx.globalAlpha = fadeIn * 0.25 * pulse;
        ctx.fillStyle = `hsla(${s.hue}, 60%, 80%, 1)`;
        ctx.shadowColor = `hsla(${s.hue}, 70%, 75%, 0.6)`;
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 3 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = fadeIn * 0.9;
        ctx.fillStyle = `hsla(${s.hue}, 30%, 95%, 1)`;
        ctx.shadowColor = `hsla(${s.hue}, 50%, 85%, 0.5)`;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = fadeIn * 0.3 * pulse;
        ctx.strokeStyle = `hsla(${s.hue}, 40%, 92%, 1)`;
        ctx.lineWidth = 0.5;
        const ray = s.size * 5 * pulse;
        ctx.beginPath();
        ctx.moveTo(s.x - ray, s.y);
        ctx.lineTo(s.x + ray, s.y);
        ctx.moveTo(s.x, s.y - ray);
        ctx.lineTo(s.x, s.y + ray);
        ctx.stroke();
        ctx.restore();
      }

      animationId = requestAnimationFrame(drawConstellation);
    };
    drawConstellation();

    const handleClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, input")) return;

      const star: ConstellationStar = {
        x: e.clientX,
        y: e.clientY,
        born: Date.now(),
        size: Math.random() * 1.5 + 1.5,
        hue:
          Math.random() < 0.5
            ? 210 + Math.random() * 30
            : 30 + Math.random() * 20,
      };
      cStars = [...cStars, star];

      const hint = hintRef.current;
      if (hint && cStars.length === 1) {
        hint.style.opacity = "0";
        setTimeout(() => (hint.style.display = "none"), 1000);
      }

      const counter = counterRef.current;
      if (counter) {
        counter.textContent =
          cStars.length === 1 ? "1 star" : `${cStars.length} stars`;
        counter.style.opacity = "1";
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        id="constellation-canvas"
        class="pointer-events-none fixed inset-0 z-8"
        aria-hidden
      />
      <div
        ref={counterRef}
        id="star-count"
        class="fixed top-7 right-7 z-30 font-sans text-[0.75rem] font-light tracking-[0.15em] text-[rgba(180,200,230,0.4)] opacity-0 transition-opacity duration-500"
      />
    </>
  );
}
