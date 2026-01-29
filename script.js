const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let lines = [];
const gravity = 0.02;
let x = innerWidth / 2;
let y = innerWidth / 2;

const resize = () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
};

resize();

const addLine = delay => {
  setTimeout(() => {
    lines.push({
      x,
      y,
      width: Math.random() * 20,
      vx: Math.random() - 0.5,
      vy: -1 - Math.random(),
      rotation: Math.random() * 2,
      vr: Math.random() * 0.2,
      opacity: 1
    });
  }, delay);
};

Array.from({ length: 800 }).forEach((_, i) => addLine(i * 5));

const loop = () => {
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  for (const line of lines) {
    ctx.globalAlpha = line.opacity;
    ctx.beginPath();
    ctx.moveTo(line.x, line.y);
    ctx.lineTo(
      line.x + line.width * Math.cos(line.rotation),
      line.y + line.width * Math.sin(line.rotation)
    );
    ctx.stroke();

    line.x += line.vx;
    line.y += line.vy;
    line.vy += gravity;
    line.rotation += line.vr;
    line.opacity -= 0.005;

    if (line.opacity < 0) {
      line.opacity = 1;
      line.x = x;
      line.y = y;
      line.vy = -1 - Math.random();
    }
  }

  requestAnimationFrame(loop);
};

requestAnimationFrame(loop);

addEventListener('mousemove', e => {
  x = e.pageX;
  y = e.pageY;
});

addEventListener('resize', resize);
