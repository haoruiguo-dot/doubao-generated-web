import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

interface AsciiBackgroundProps {
  intensity?: number;
  color?: string;
}

const AsciiBackground: React.FC<AsciiBackgroundProps> = ({ 
  intensity = 0.2, 
  color = '#0ff' 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = container.clientWidth;
    let height = container.clientHeight;
    let fontSize = 8;
    let columns = Math.floor(width / fontSize);
    let drops: number[] = Array(columns).fill(1);
    let characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

    const resizeCanvas = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      columns = Math.floor(width / fontSize);
      drops = Array(columns).fill(1);
      
      canvas.width = width;
      canvas.height = height;
      
      ctx.font = `${fontSize}px monospace`;
      ctx.fillStyle = color;
    };

    const draw = () => {
      // Semi-transparent black background for trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);
      
      ctx.fillStyle = color;
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        
        drops[i]++;
      }
      
      animationId = requestAnimationFrame(draw);
    };

    // Handle mouse movement to create interactive effect
    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      
      // Find the column under the mouse
      const column = Math.floor(mouseX / fontSize);
      
      // Disturb the drops around the mouse
      if (column >= 0 && column < drops.length) {
        for (let i = Math.max(0, column - 5); i <= Math.min(drops.length - 1, column + 5); i++) {
          if (Math.random() > 0.7) {
            drops[i] = Math.max(0, drops[i] - Math.floor(Math.random() * 20));
          }
        }
      }
    };

    // Initialize
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    
    // Start animation
    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [color, intensity]);

  return (
    <Container ref={containerRef} style={{ opacity: intensity }}>
      <Canvas ref={canvasRef} />
    </Container>
  );
};

const Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
`;

const Canvas = styled.canvas`
  display: block;
  width: 100%;
  height: 100%;
`;

export default AsciiBackground;