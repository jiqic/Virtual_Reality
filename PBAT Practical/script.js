let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let time_text, balls = [], t = 60;

let score = 0;
let scoretext;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  time_text = document.getElementById("time");
  scoretext = document.getElementById("score");
  for(let i = 0;i < 50; i++){
    let x = rnd(-10,10);
    let y = rnd(0,20);
    let z = rnd(-10,10);

    balls.push(new Ball(x,y,z));
  }
  countdown();
  loop();
})

function countdown(){
  time_text.setAttribute("value",`Time: ${t}`);
  t--;
  setTimeout(countdown,1000);
}

function loop(){
  scoretext.setAttribute("value",`Score: ${score}`);
  for(let ball of balls){
    ball.move();
  }
  window.requestAnimationFrame(loop);
}

