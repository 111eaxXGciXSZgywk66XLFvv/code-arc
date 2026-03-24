let fR = [], fr = []; 
let fVelTh = [];
let fXTh = [], fYTh = [], fZTh = [];
let num = 30;
let num2 = 20;
let colors = [];

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  colorMode(HSB, 360, 100, 100, 100);
  frameRate(30);
  noStroke();

  for (let j = 0; j < num2; j++) {
    fVelTh[j] = random(-0.05, 0.05);
    fXTh[j] = random(TWO_PI);
    fYTh[j] = random(TWO_PI);
    fZTh[j] = random(TWO_PI);

    fR[j] = random(100, 250);
    fr[j] = fR[j] - fR[j] * 0.2;
    colors[j] = color(random(200, 360), 60, 100, 80);
  }
}

function draw() {
  background(0);
  lights();

  for (let i = 0; i < num2; i++) {
    fZTh[i] += fVelTh[i];

    push(); // ProcessingのpushMatrixの代わり
    rotateX(fXTh[i]);
    rotateY(fYTh[i]);
    rotateZ(fZTh[i]);
    
    fill(colors[i]);
    drawCustomShape(i);
    pop();
  }
}

// createShapeの代わりに、描画関数として定義
function drawCustomShape(j) {
  let phi;
  
  // 上面
  phi = HALF_PI + 0.1;
  drawStrip(fR[j], fr[j], phi, phi);

  // 下面
  phi = HALF_PI - 0.1;
  drawStrip(fR[j], fr[j], phi, phi);

  // 外周面
  drawStrip(fR[j], fR[j], HALF_PI + 0.1, HALF_PI - 0.1);

  // 内周面
  drawStrip(fr[j], fr[j], HALF_PI + 0.1, HALF_PI - 0.1);
  
  // 断面（簡易化して描画）
  drawCap(j, 0);
  drawCap(j, (HALF_PI * (num - 1)) / num);
}

function drawStrip(r1, r2, phi1, phi2) {
  beginShape(TRIANGLE_STRIP);
  for (let i = 0; i < num; i++) {
    let angle = (HALF_PI * i) / num;
    vertex(r1 * cos(angle) * sin(phi1), r1 * sin(angle) * sin(phi1), r1 * cos(phi1));
    vertex(r2 * cos(angle) * sin(phi2), r2 * sin(angle) * sin(phi2), r2 * cos(phi2));
  }
  endShape();
}

function drawCap(j, angle) {
  beginShape(TRIANGLE_STRIP);
  let p1 = HALF_PI + 0.1;
  let p2 = HALF_PI - 0.1;
  vertex(fR[j] * cos(angle) * sin(p1), fR[j] * sin(angle) * sin(p1), fR[j] * cos(p1));
  vertex(fr[j] * cos(angle) * sin(p1), fr[j] * sin(angle) * sin(p1), fr[j] * cos(p1));
  vertex(fR[j] * cos(angle) * sin(p2), fR[j] * sin(angle) * sin(p2), fR[j] * cos(p2));
  vertex(fr[j] * cos(angle) * sin(p2), fr[j] * sin(angle) * sin(p2), fr[j] * cos(p2));
  endShape();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function mousePressed() {
  location.reload();
}
