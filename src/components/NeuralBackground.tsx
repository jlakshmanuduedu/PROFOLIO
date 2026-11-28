import {useEffect, useRef} from 'react';

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawStaticLattice = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = Math.min(window.innerHeight * 1.05, 860);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const nodeCount = width < 768 ? 18 : 34;
      const maxDistance = width < 768 ? 135 : 185;

      // Deterministic pseudo-random layout so resizes stay clean without flicker
      const nodes = Array.from({length: nodeCount}, (_, i) => {
        const s1 = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
        const s2 = Math.sin(i * 78.233 + 1.732) * 24634.6345;
        const rx = s1 - Math.floor(s1);
        const ry = s2 - Math.floor(s2);
        return {
          x: rx * width,
          y: ry * height,
          radius: i % 4 === 0 ? 1.8 : 1.2,
          accent: i % 3 === 0 ? 'rgba(139, 92, 246, 0.45)' : 'rgba(59, 130, 246, 0.45)',
        };
      });

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dist = Math.hypot(node.x - other.x, node.y - other.y);
          if (dist < maxDistance) {
            const opacity = (1 - dist / maxDistance) * 0.13;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.accent;
        ctx.fill();
      }
    };

    drawStaticLattice();
    window.addEventListener('resize', drawStaticLattice, {passive: true});
    return () => window.removeEventListener('resize', drawStaticLattice);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[860px] overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 28% 0%, rgba(59, 130, 246, 0.14), transparent 70%), radial-gradient(ellipse 55% 45% at 78% 8%, rgba(139, 92, 246, 0.12), transparent 70%)',
        }}
      />
      <canvas ref={canvasRef} className="h-full w-full opacity-75" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050A18] to-transparent" />
    </div>
  );
}
