'use client';

import { useEffect, useRef } from 'react';

export default function BlueTexture({ minScale = 0 }: { minScale?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const source = new Image();
    let disposed = false;
    const draw = () => {
      if (disposed || !source.naturalWidth) return;
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(ratio, ratio);
      // Sample only the original blue sky; mirror rows to avoid visible seams.
      const scale = Math.max(minScale, width / source.naturalWidth, height / source.naturalHeight);
      const tileWidth = source.naturalWidth * scale;
      const tileHeight = 420 * scale;
      for (let y = 0, row = 0; y < height; y += tileHeight, row++) {
        ctx.save();
        ctx.translate((width - tileWidth) / 2, y + (row % 2 ? tileHeight : 0));
        ctx.scale(1, row % 2 ? -1 : 1);
        ctx.drawImage(source, 0, 0, source.naturalWidth, 420, 0, 0, tileWidth, tileHeight);
        ctx.restore();
      }
    };
    source.onload = draw;
    source.src = '/career-agent/spiral-background.png';
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => { disposed = true; observer.disconnect(); source.onload = null; };
  }, [minScale]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />;
}
