const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

canvas.width = 800
canvas.height = 400

const spiderman = new Image()
spiderman.src = "images/spiderman.png"

const heart = new Image()
heart.src = "images/heart.png"

const princess = new Image()
princess.src = "images/princess.png"

let score = 0

let player = {

x:350,
y:320,
width:50,
height:50,
vy:0,
jump:false

}

let hearts = []
let obstacles = []
let obstacleCount = 0

const introMessage = `En un mundo lleno de misiones, mapas por explorar y aventuras por desbloquear… apareciste tú, mi niño de sonrisa coqueta.

Ahora tengo mi compañerito de  juegos con el que puedo derribar brutos de arena en lego fornite, y a quien ganar en mortal combat mientras hago caras graciosas.
 Y es que esa es una de las muchas cosas que amo compartir contigo mi amor.
Asi que..Este pequeño juego es parte de nuestra aventura, espero lo disfrutes amor

`


function typeWriter(text, element){

let i = 0

function typing(){

if(i < text.length){

element.innerHTML += text.charAt(i)

i++

setTimeout(typing,30)

}

}

typing()

}


function showIntro(){

document.getElementById("menu").classList.add("hidden")

document.getElementById("intro").classList.remove("hidden")

document.getElementById("introText").innerHTML=""

typeWriter(introMessage,document.getElementById("introText"))

}


function backMenu(){

document.getElementById("intro").classList.add("hidden")

document.getElementById("menu").classList.remove("hidden")

}


function startGame(){

document.getElementById("menu").classList.add("hidden")

document.getElementById("gameArea").classList.remove("hidden")

level1()

}


document.addEventListener("keydown",(e)=>{

if(e.key==="ArrowLeft") player.x-=20

if(e.key==="ArrowRight") player.x+=20

if((e.key===" " || e.key==="ArrowUp") && !player.jump){

player.vy=-12
player.jump=true

}

})


function level1(){

document.getElementById("levelTitle").innerText="LEVEL 1"

setInterval(()=>{

hearts.push({

x:Math.random()*760,
y:0

})

},900)


function update(){

ctx.clearRect(0,0,800,400)

ctx.drawImage(spiderman,player.x,player.y,50,50)

hearts.forEach((h,i)=>{

h.y+=3

ctx.drawImage(heart,h.x,h.y,30,30)

if(

h.y>player.y &&
h.x>player.x &&
h.x<player.x+50

){

score++

hearts.splice(i,1)

}

if(h.y>400){

hearts.splice(i,1)

}

})

document.getElementById("score").innerText="Score: "+score

if(score>=10){

level2()
return

}

requestAnimationFrame(update)

}

update()

}


function level2(){

document.getElementById("levelTitle").innerText="LEVEL 2"

canvas.style.backgroundImage="url('images/castle2.png')"

player.x=100

obstacleCount = 0

let nextObstacle = 120


function run(){

ctx.clearRect(0,0,800,400)

player.vy+=0.6

player.y+=player.vy

if(player.y>=320){

player.y=320
player.jump=false

}

player.x+=1.3


if(player.x > nextObstacle && obstacleCount < 10){

obstacles.push({

x:1200,
y:320,
width:15,
height:20 + Math.random()*40

})

obstacleCount++

nextObstacle += 110

}


ctx.drawImage(spiderman,player.x,player.y,50,50)

ctx.drawImage(princess,720,300,70,70)


obstacles.forEach((o,i)=>{

o.x-=6

ctx.fillStyle="#9e9e9e"

ctx.fillRect(o.x,o.y,o.width,o.height)

if(

player.x < o.x+o.width &&
player.x+50 > o.x &&
player.y < o.y+o.height &&
player.y+50 > o.y

){

lose()

}

})


if(player.x>650){

finalScene()
return

}

requestAnimationFrame(run)

}

run()

}


function lose(){

document.getElementById("gameArea").classList.add("hidden")

document.getElementById("loseScreen").classList.remove("hidden")

}


function finalScene(){

document.getElementById("gameArea").classList.add("hidden")

document.getElementById("finalScene").classList.remove("hidden")

}


function showReward(){

document.getElementById("finalScene").classList.add("hidden")

document.getElementById("rewardScreen").classList.remove("hidden")

}


function restart(){

location.reload()

}
