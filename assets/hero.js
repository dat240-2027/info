// Dots start scattered and assemble into the course code.
(() => {
  const canvas = document.getElementById("course-code");
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dots = [], width, height, start, frame;

  function build() {
    const ratio = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const mask = document.createElement("canvas");
    mask.width = width;
    mask.height = height;
    const m = mask.getContext("2d");
    let size = height * 0.95;
    m.font = `700 ${size}px "Encode Sans", system-ui, sans-serif`;
    size *= Math.min(1, (width * 0.97) / m.measureText("DAT240").width);
    m.font = `700 ${size}px "Encode Sans", system-ui, sans-serif`;
    m.textBaseline = "middle";
    m.fillText("DAT240", 0, height / 2);
    const pixels = m.getImageData(0, 0, width, height).data;

    const step = Math.max(4, Math.round(size / 24));
    dots = [];
    for (let y = step / 2; y < height; y += step) {
      for (let x = step / 2; x < width; x += step) {
        const on = pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 127;
        dots.push({ x, y, end: on ? step * 0.42 : step * 0.07,
          noise: Math.random() * step * 0.42, delay: Math.random() * 0.4 });
      }
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#fff";
    for (const d of dots) {
      const k = Math.min(1, Math.max(0, (t - d.delay) / 0.6));
      const e = k * k * (3 - 2 * k);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.noise * (1 - e) + d.end * e, 0, 7);
      ctx.fill();
    }
  }

  function tick(now) {
    start ??= now;
    const t = (now - start) / 2200;
    draw(Math.min(1, t));
    if (t < 1) frame = requestAnimationFrame(tick);
  }

  const go = () => {
    build();
    if (still) draw(1); else frame = requestAnimationFrame(tick);
  };
  document.fonts.load('700 1em "Encode Sans"').then(go, go);
  let last = width;
  addEventListener("resize", () => {
    if (canvas.clientWidth === last) return;
    last = canvas.clientWidth;
    cancelAnimationFrame(frame);
    build();
    draw(1);
  });
})();
