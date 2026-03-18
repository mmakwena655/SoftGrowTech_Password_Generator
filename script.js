const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

const particlesArray = [];
const particlesCount = 100;

class Particle {
  constructor(){
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
    this.alpha = Math.random() * 0.5 + 0.3; // glow transparency
    this.alphaSpeed = Math.random() * 0.02; // twinkle speed
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;

    // Bounce off edges
    if(this.x < 0 || this.x > w) this.speedX *= -1;
    if(this.y < 0 || this.y > h) this.speedY *= -1;

    // Twinkle effect
    this.alpha += this.alphaSpeed;
    if(this.alpha > 0.8 || this.alpha < 0.3) this.alphaSpeed *= -1;
  }
  draw(){
    ctx.shadowBlur = 8; // glow radius
    ctx.shadowColor = 'white';
    ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fill();
  }
}

function init(){
  particlesArray.length = 0; // reset array
  for(let i=0;i<particlesCount;i++){
    particlesArray.push(new Particle());
  }
}

function animate(){
  ctx.clearRect(0,0,w,h);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

window.addEventListener('resize',()=>{
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  init(); // reinitialize particles on resize
});

init();
animate();