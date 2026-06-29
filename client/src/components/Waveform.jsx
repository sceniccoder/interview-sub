import React, { useRef, useEffect } from 'react';

const Waveform = ({ analyser, isActive }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const bufferLength = analyser ? analyser.frequencyBinCount : 128;
    const dataArray = new Uint8Array(bufferLength);

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let phase = 0;

    const draw = () => {
      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;

      // Clear with very slight transparency to create trailing effect
      ctx.clearRect(0, 0, width, height);

      if (isActive && analyser) {
        // Active microphone waveform drawing
        analyser.getByteFrequencyData(dataArray);

        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        
        // Gradient stroke
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, '#0070f3');
        gradient.addColorStop(0.5, '#00dfd8');
        gradient.addColorStop(1, '#7800f3');
        ctx.strokeStyle = gradient;

        ctx.beginPath();
        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0; // scale 0 to 2
          const y = (v * height) / 2;

          // Add minor smoothing boundary
          const scale = Math.sin((i / bufferLength) * Math.PI);
          const offset = (y - height / 2) * scale * 0.8;
          const finalY = height / 2 + offset;

          if (i === 0) {
            ctx.moveTo(x, finalY);
          } else {
            ctx.lineTo(x, finalY);
          }

          x += sliceWidth;
        }

        ctx.lineTo(width, height / 2);
        ctx.stroke();

        // Draw mirror glow effect
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(0, 223, 216, 0.2)';
        ctx.beginPath();
        x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;
          const scale = Math.sin((i / bufferLength) * Math.PI);
          const offset = (y - height / 2) * scale * 1.2;
          const finalY = height / 2 - offset; // inverted mirror

          if (i === 0) {
            ctx.moveTo(x, finalY);
          } else {
            ctx.lineTo(x, finalY);
          }
          x += sliceWidth;
        }
        ctx.stroke();
      } else {
        // Idle state: draw smooth breathing sine waves
        ctx.lineWidth = 2;
        phase += 0.05;

        // Wave 1 (Cyan)
        ctx.strokeStyle = 'rgba(0, 223, 216, 0.35)';
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * 0.015 + phase) * 8 * Math.sin((x / width) * Math.PI);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Wave 2 (Blue)
        ctx.strokeStyle = 'rgba(0, 112, 243, 0.2)';
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * 0.02 - phase * 0.7) * 12 * Math.sin((x / width) * Math.PI);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, [analyser, isActive]);

  return (
    <div className="w-full h-16 relative overflow-hidden bg-black/10 rounded-xl border border-white/5 py-1">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default Waveform;
