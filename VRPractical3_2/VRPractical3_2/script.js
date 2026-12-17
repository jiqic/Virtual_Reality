let scene, car, dude;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  console.log(dudeTemplate);
  console.log(carTemplate);
  car=new Car(0, 0, 5);
  dude=new Dude(0, 0, 10);
  loop();
})

function loop(){
car.drive();
dude.walk();
  window.requestAnimationFrame(loop);
}