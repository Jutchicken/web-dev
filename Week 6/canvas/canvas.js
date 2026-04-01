const canvas = document.querySelector("#canvas");
//const canvasbyTag = document.querySelector("canvas")[0];

const ctx = canvas.getContext("2d");
/*
ctx.beginPath();
ctx.moveTo(100, 100);
ctx.lineTo(500, 500);
ctx.lineTo(500, 100);
ctx.lineTo(100, 100);
ctx.closePath();

ctx.strokeStyle = "#000";
ctx.fillStyle = "turquoise";
ctx.fill();
ctx.lineWidth = 5;
ctx.stroke();

ctx.beginPath();
ctx.rect(50, 400, 100, 200);
ctx.closePath();
ctx.fillStyle = "green";
ctx.fill();
ctx.stroke();
*/
ctx.fillStyle = "red";
ctx.strokeStyle = "blue";
ctx.lineWidth = 10;

ctx.beginPath();
ctx.arc(400, 300, 200, 0, 1.5*Math.PI);
ctx.lineTo(400, 300);
//ctx.closePath();
ctx.fill();
ctx.stroke();

