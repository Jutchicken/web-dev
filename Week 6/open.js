const div1 = document.querySelector("#div1");
let x = 0;

setInterval(() => {
  div1.style.left = x+'px';
  x++;
}, 100);