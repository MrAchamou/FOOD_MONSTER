import { useEffect, useRef } from 'react';

export default function AnimatedLogo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let rotation = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = 20;

      // Create gradient
      const gradient = ctx.createConicGradient(rotation, centerX, centerY);
      gradient.addColorStop(0, '#ffd700'); // Gold
      gradient.addColorStop(0.5, '#dc2626'); // Red
      gradient.addColorStop(1, '#ffd700'); // Gold

      // Draw outer circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Draw inner circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, 12, 0, 2 * Math.PI);
      ctx.fillStyle = 'hsl(240, 10%, 3.9%)';
      ctx.fill();

      rotation += 0.02;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={40}
      height={40}
      className="w-10 h-10"
      data-testid="animated-logo"
    />
  );
}
