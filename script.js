const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const bestText = document.getElementById("best");

const size = 20;
const cells = 25;

let snake;
let food;

let score;
let direction;

let state;

let best =
localStorage.getItem("best") || 0;

bestText.textContent = best;

function reset(){

snake = [

{
x:12,
y:12
}

];

score = 0;

direction = null;

food = createFood();

state = "waiting";

scoreText.textContent = 0;

}

function createFood(){

let f;

do{

f={

x:Math.floor(
Math.random()*cells
),

y:Math.floor(
Math.random()*cells
)

};

}

while(

snake.some(

s=>

s.x===f.x &&

s.y===f.y

)

);

return f;

}

function draw(){

ctx.clearRect(

0,
0,
500,
500

);

ctx.fillStyle="#ef4444";

ctx.fillRect(

food.x*size,

food.y*size,

size,

size

);

snake.forEach((part,i)=>{

ctx.fillStyle=

i===0

?

"#22c55e"

:

"#4ade80";

ctx.fillRect(

part.x*size,

part.y*size,

size,

size

);

});

if(state==="waiting"){

overlay(

"Press SPACE",

"to Start"

);

}

if(state==="paused"){

overlay(

"Paused",

"Press P"

);

}

if(state==="gameover"){

overlay(

"Game Over",

"R to Restart"

);

}

}

function overlay(

line1,

line2

){

ctx.fillStyle=

"rgba(0,0,0,.65)";

ctx.fillRect(

0,

0,

500,

500

);

ctx.fillStyle="white";

ctx.font=

"36px sans-serif";

ctx.textAlign=

"center";

ctx.fillText(

line1,

250,

230

);

ctx.font=

"18px sans-serif";

ctx.fillText(

line2,

250,

270

);

}

function update(){

if(

state !==

"playing"

)return;

let head={

...snake[0]

};

switch(direction){

case"UP":

head.y--;

break;

case"DOWN":

head.y++;

break;

case"LEFT":

head.x--;

break;

case"RIGHT":

head.x++;

break;

}

if(

head.x<0||

head.y<0||

head.x>=cells||

head.y>=cells||

snake.some(

s=>

s.x===head.x&&

s.y===head.y

)

){

state="gameover";

return;

}

snake.unshift(head);

if(

head.x===food.x&&

head.y===food.y

){

score++;

scoreText.textContent=

score;

food=createFood();

if(

score>

best

){

best=score;

localStorage.setItem(

"best",

best

);

bestText.textContent=

best;

}

}

else{

snake.pop();

}

}

document.addEventListener(

"keydown",

e=>{

const key=

e.key.toLowerCase();

if(

e.code==="Space" &&

state==="waiting"

){

state="playing";

direction="RIGHT";

}

if(

key==="r"

){

reset();

}

if(

key==="p"

){

if(

state==="playing"

)

state="paused";

else if(

state==="paused"

)

state="playing";

}

if(

direction!=="DOWN"&&

(key==="w"||

e.key==="ArrowUp")

)

direction="UP";

if(

direction!=="UP"&&

(key==="s"||

e.key==="ArrowDown")

)

direction="DOWN";

if(

direction!=="RIGHT"&&

(key==="a"||

e.key==="ArrowLeft")

)

direction="LEFT";

if(

direction!=="LEFT"&&

(key==="d"||

e.key==="ArrowRight")

)

direction="RIGHT";

}

);

reset();

setInterval(()=>{

update();

draw();

},100);