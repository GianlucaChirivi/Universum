const outerspace = document.querySelector("#outerspace");
const ctx = outerspace.getContext("2d");


const NUMBER_OF_STARS = 9000;
const FPS = 60;
const BACKGROUND_COLOR = "rgba(10, 10, 20, 0.35)";


let width, height, centerX, centerY;

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const rect = outerspace.getBoundingClientRect();

  outerspace.width = rect.width * dpr;
  outerspace.height = rect.height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  width = rect.width;
  height = rect.height;
  centerX = width * 0.5;
  centerY = height * 0.5;
}

resizeCanvas();
window.addEventListener("resize", () => {
  resizeCanvas();
  setup();
});

class Star {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = random(-centerX, centerX);
    this.y = random(-centerY, centerY);
    this.z = random(0.2, 1);           
    this.radiusMax = random(0.5, 2.2); 
    this.speed = random(2, 6) * this.z;
    this.life = random(0, width);
  }

  update() {
    this.life -= this.speed;
    if (this.life <= 0) {
      this.reset();
      return false;
    }
    return true;
  }

  draw() {
    if (!this.update()) return;

    const k = 1 / this.life;

    const x = this.x * k;
    const y = this.y * k;

    const screenX = centerX + x * width;
    const screenY = centerY + y * height;

    let radius = this.radiusMax * (1 - this.life / width);
    radius = Math.max(0, radius);
    if (radius === 0) return;

    const alpha = Math.min(1, this.z + 0.3);

    ctx.beginPath();
    ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fill();
  }
}


const stars = [];

function setup() {
  stars.length = 0;
  for (let i = 0; i < NUMBER_OF_STARS; i++) {
    stars.push(new Star());
  }
}

setup();


let lastTime = performance.now();
const interval = 1000 / FPS;

function draw(time) {
  if (time - lastTime > interval) {
    lastTime = time;

    ctx.fillStyle = BACKGROUND_COLOR;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
      stars[i].draw();
    }
  }

  requestAnimationFrame(draw);
}

requestAnimationFrame(draw);


function random(min, max) {
  return Math.random() * (max - min) + min;
}
