const canvas = document.getElementById('audio-visualizer');
if (canvas) {
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function neonColor(angle, time) {
    // Cambia el color según el ángulo y el tiempo para efecto neón
    const hue = (angle * 180 / Math.PI + time * 40) % 360;
    return `hsl(${hue}, 100%, 60%)`;
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const bars = 64;
    const radius = Math.min(canvas.width, canvas.height) * 0.25;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const time = Date.now() * 0.002;

    // Dibuja ondas concéntricas animadas
    for (let w = 1; w <= 3; w++) {
      ctx.save();
      ctx.beginPath();
      const waveRadius = radius + w * 30 + Math.sin(time + w) * 10;
      ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `hsla(${180 + w * 60 + time * 40}, 100%, 60%, 0.15)`;
      ctx.lineWidth = 4;
      ctx.shadowBlur = 20;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.stroke();
      ctx.restore();
    }

    // Dibuja las barras en círculo
    for (let i = 0; i < bars; i++) {
      const angle = (i / bars) * Math.PI * 2;
      // Simulación de amplitud animada
      const amplitude = Math.abs(Math.sin(time + i * 0.2 + Math.cos(time + i))) * 0.7 + 0.3;
      const barLength = radius * 0.7 + amplitude * radius * 0.8;

      const x1 = centerX + Math.cos(angle) * radius;
      const y1 = centerY + Math.sin(angle) * radius;
      const x2 = centerX + Math.cos(angle) * (radius + barLength);
      const y2 = centerY + Math.sin(angle) * (radius + barLength);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = neonColor(angle, time);
      ctx.lineWidth = 6;
      ctx.shadowBlur = 20;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.stroke();
      ctx.restore();
    }

    // Dibuja un círculo central neón
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.7, 0, Math.PI * 2);
    ctx.strokeStyle = `hsl(${(time * 40) % 360}, 100%, 70%)`;
    ctx.lineWidth = 8;
    ctx.shadowBlur = 30;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.stroke();
    ctx.restore();

    requestAnimationFrame(draw);
  }
  draw();
}