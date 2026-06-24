const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.querySelector('input[type="color"]');

let desenhando = false;
let apagando = false;

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

ctx.lineCap = "round";
ctx.lineJoin = "round";
ctx.lineWidth = 5;
ctx.strokeStyle = colorPicker.value;

// desenhar
function iniciar(e){
desenhando = true;

ctx.beginPath();

ctx.moveTo(
e.offsetX,
e.offsetY
);
}

function desenhar(e){

if(!desenhando) return;

ctx.lineTo(
e.offsetX,
e.offsetY
);

ctx.stroke();
}

function parar(){

desenhando = false;

ctx.beginPath();

}

// eventos
canvas.addEventListener(
"mousedown",
iniciar
);

canvas.addEventListener(
"mousemove",
desenhar
);

canvas.addEventListener(
"mouseup",
parar
);

canvas.addEventListener(
"mouseleave",
parar
);

// trocar cor
colorPicker.addEventListener(
"input",
()=>{

ctx.strokeStyle =
colorPicker.value;

apagando = false;

}
);

// botões
const botoes =
document.querySelectorAll(".tool");

botoes[1].addEventListener(
"click",
()=>{

apagando = true;

ctx.strokeStyle =
"white";

}
);

// limpar
botoes[3].addEventListener(
"click",
()=>{

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

}
);