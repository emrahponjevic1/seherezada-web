// Render once per packshot. Each bead magnifies the actual photograph beneath it.
function drawCondensation(photo, seed) {
  const layer = photo.parentElement.querySelector('.dew');
  const width = photo.naturalWidth;
  const height = photo.naturalHeight;
  if (!width || !height) return;
  layer.width = width;
  layer.height = height;
  const ctx = layer.getContext('2d');
  const scale = width / 381;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (let i = 0; i < 435; i++) {
    const nx = .03 + .94 * random();
    const ny = .10 + .84 * random();
    // Keep the front lettering clear, concentrating larger drops along the sides.
    const onLabel = ny > .43 && ny < .74 && nx > .18 && nx < .83;
    if (onLabel && random() > .24) continue;
    const x = nx * width;
    const y = ny * height;
    const radius = (1.3 + Math.pow(random(), 2.8) * (onLabel ? 3 : 6.8)) * scale;
    const stretch = .92 + random() * .43;
    const ry = radius * stretch;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((random() - .5) * .45);
    ctx.scale(radius, ry);
    ctx.beginPath();
    ctx.ellipse(0, 0, 1, 1, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(photo, x - radius * .7, y - ry * .85, radius * 1.45, ry * 1.45, -1, -1, 2, 2);
    const surface = ctx.createLinearGradient(-.45, -1, .35, 1);
    surface.addColorStop(0, 'rgba(245,253,255,.62)');
    surface.addColorStop(.30, 'rgba(231,249,255,.10)');
    surface.addColorStop(.60, 'rgba(16,32,34,.24)');
    surface.addColorStop(.82, 'rgba(241,252,255,.30)');
    surface.addColorStop(1, 'rgba(9,21,22,.60)');
    ctx.fillStyle = surface;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.strokeStyle = 'rgba(23,33,32,.38)';
    ctx.lineWidth = .16;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.88)';
    ctx.beginPath();
    ctx.ellipse(-.33, -.49, .27, .13, -.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Clip the overlay to the original bottle alpha, including its narrow neck.
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(photo, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
}

document.querySelectorAll('.bottle > img').forEach((photo, index) => {
  const paint = () => drawCondensation(photo, 1234 + index * 619);
  if (photo.complete && photo.naturalWidth) paint();
  else photo.addEventListener('load', paint, { once: true });
});
