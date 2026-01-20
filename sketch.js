let bgParticles = [];
let trailParticles = [];

// DOM Elements
let sliderCount, sliderSpeed, sliderSize;
let valCount, valSpeed, valSize;

function setup() {
    createCanvas(windowWidth, windowHeight);

    // Select DOM elements
    sliderCount = document.getElementById('pCount');
    sliderSpeed = document.getElementById('pSpeed');
    sliderSize = document.getElementById('pSize');

    valCount = document.getElementById('valCount');
    valSpeed = document.getElementById('valSpeed');
    valSize = document.getElementById('valSize');

    // Initialize with default count (read from simple default or slider)
    updateParticleCount();
}

function draw() {
    background('#1a1a1a');

    // Update labels
    valCount.innerText = sliderCount.value;
    valSpeed.innerText = sliderSpeed.value;
    valSize.innerText = sliderSize.value;

    // Dynamic Particle Count Management
    updateParticleCount();

    // Draw and update background particles
    // We pass the current speed and size multiplier to update/display methods
    let currentSpeed = parseFloat(sliderSpeed.value);
    let currentSizeMult = parseFloat(sliderSize.value);

    for (let p of bgParticles) {
        p.update(currentSpeed);
        p.display(currentSizeMult);
    }

    // Draw and update trail particles
    for (let i = trailParticles.length - 1; i >= 0; i--) {
        let p = trailParticles[i];
        p.update();
        p.display();
        if (p.isDead()) {
            trailParticles.splice(i, 1);
        }
    }

    // Generate particles if mouse is dragged
    if (mouseIsPressed && (mouseX > 280 || mouseY > 300)) {
        // Simple check to avoid drawing when clicking on controls (approximate)
        // Better way: check if target is canvas, but p5 handles mouseState globally.
        // For now, let's just let it draw everywhere or maybe block over controls if we wanted.
        // Let's just generate. It feels fine.
        for (let i = 0; i < 5; i++) {
            trailParticles.push(new TrailParticle(mouseX, mouseY));
        }
    }
}

function updateParticleCount() {
    let targetCount = parseInt(sliderCount.value);

    // Add particles if too few
    while (bgParticles.length < targetCount) {
        bgParticles.push(new BgParticle());
    }

    // Remove particles if too many
    while (bgParticles.length > targetCount) {
        bgParticles.pop();
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

// --- Classes ---

class BgParticle {
    constructor() {
        this.x = random(width);
        this.y = random(height);
        this.baseSize = random(1, 4); // Store a base size
        this.baseSpeedX = random(-0.5, 0.5);
        this.baseSpeedY = random(-0.5, 0.5);
        this.alpha = random(50, 150);
    }

    update(speedMult) {
        this.x += this.baseSpeedX * speedMult;
        this.y += this.baseSpeedY * speedMult;

        // Wrap around edges
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
    }

    display(sizeMult) {
        noStroke();
        fill(255, this.alpha);
        ellipse(this.x, this.y, this.baseSize * sizeMult);
    }
}

class TrailParticle {
    constructor(x, y) {
        this.x = x + random(-10, 10);
        this.y = y + random(-10, 10);
        this.size = random(2, 8);
        this.vx = random(-2, 2);
        this.vy = random(-2, 2);
        this.life = 255;
        this.color = random() > 0.5 ? color(0, 255, 255) : color(255, 0, 255);
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= 4;
    }

    display() {
        noStroke();
        this.color.setAlpha(this.life);

        fill(this.color.levels[0], this.color.levels[1], this.color.levels[2], this.life * 0.3);
        ellipse(this.x, this.y, this.size * 2);

        fill(this.color);
        ellipse(this.x, this.y, this.size);
    }

    isDead() {
        return this.life <= 0;
    }
}
