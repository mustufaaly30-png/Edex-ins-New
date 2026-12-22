'use client';

import { useEffect, useRef } from 'react';

export default function FigmaCanvas({ html }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const scaleCanvas = () => {
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!stage || !canvas) return;
      const viewportW = document.documentElement.clientWidth || window.innerWidth;
      if (viewportW <= 1200) {
        canvas.style.transform = 'none';
        canvas.style.marginLeft = '0px';
        canvas.style.width = '100%';
        stage.style.height = 'auto';
      } else if (viewportW >= 1920) {
        canvas.style.width = '1920px';
        canvas.style.transform = 'none';
        canvas.style.marginLeft = Math.max(0, (viewportW - 1920) / 2) + 'px';
        stage.style.height = 'auto';
      } else {
        const scale = viewportW / 1920;
        canvas.style.width = '1920px';
        canvas.style.marginLeft = '0px';
        canvas.style.transform = `scale(${scale})`;
        stage.style.height = `${Math.ceil(canvas.scrollHeight * scale)}px`;
      }
    };

    scaleCanvas();
    window.addEventListener('resize', scaleCanvas);
    window.addEventListener('load', scaleCanvas);
    const t = setTimeout(scaleCanvas, 200);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', scaleCanvas);
      window.removeEventListener('load', scaleCanvas);
    };
  }, [html]);

  return (
    <main className="figma-stage" ref={stageRef}>
      <div
        className="figma-canvas"
        ref={canvasRef}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </main>
  );
}