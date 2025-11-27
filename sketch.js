let sp = [];

function setup() {
  angleMode(DEGREES);
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(0, 15);

  for (const [index, particula] of sp.entries()) {   //sp.entries??

   //----con click ----
   
  if (mouseIsPressed) {
  particula.c = color(255,255),55; // blancas

  // mitad izquierda / mitad derecha
  particula.dirForzada = (index % 2 === 0) ? -1 : 1;
} else {
  particula.dirForzada = 0;
}

  
  particula.update();
  particula.display();

  if (particula.estaMuerta) {
    sp.splice(index, 1);
  }
}
  

  let np = new Particula(mouseX, mouseY);
  sp.push(np);
}

function mouseClicked() {
  let np = new Particula(mouseX, mouseY);
  sp.push(np);
}

