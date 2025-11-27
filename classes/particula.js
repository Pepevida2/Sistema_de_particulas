class Particula {
  constructor(_x, _y) {
    this.pos = createVector(_x, _y);

    this.vel = p5.Vector.random2D();
    this.vel.setMag(random(0.5, 2));

    this.tVida = (random(100, 200));
    this.tVidaInicial = this.tVida;

    this.estaMuerta = false;

    this.diam = 15; 

    this.velAngular = random(-0.1, 0.05);

   
    this.c = color(random(0, 255), random(0, 255), random(0, 255),150);

    this.dirForzada = 0;
  }

  update() {
    if (!this.estaMuerta) {

  
      if (this.dirForzada !== 0) {
       
        this.vel.x = this.dirForzada * 10;   
        this.vel.y = random(0, 0);         
      } else {
        
        this.vel.rotate(this.velAngular);
        this.vel.setMag(10);                 
      }

      this.pos.add(this.vel);

    
      this.tVida -= 1;
    }

  
    if (this.tVida <= 0 && !this.estaMuerta) {
      this.estaMuerta = true;
    }
  }

  display() {
    fill(this.c);
    noStroke();

    this.diamFinal = map(this.tVida, this.tVidaInicial, 0, this.diam, 0);

    let d = this.diamFinal / 2;

    //square(this.pos.x, this.pos.y, this.diamFinal);
    //rotate(45);
    circle(this.pos.x, this.pos.y, this.diamFinal);
    triangle(
    this.pos.x, this.pos.y - d, //punto arriba
    this.pos.x - d, this.pos.y + d, //punto izq
    this.pos.x + d, this.pos.y + d   //punto der
   );
  }
}
