window.addEventListener("DOMContentLoaded", myFunction);

function myFunction () {
  window.alert("Page Loaded");
}
document.getElementById("myId").innerHTML = "New text"


let myNum = 10;

if (myNum >= 15) {
  console.log("Num at least 15.")
}
else if (myNum >=12) {
  console.log("Num is at least 12.")
}
console.log("Fin");

switch (myNumber) {
  case 1:
    window.alert("Number 1");
    break;

  case 2:
    break;
  
  default:
    winsow.alert("Failed to match a case.");

}

for (let i = 0; i < 10; i++) {
  console.log(i);
}

let addNum = (a, b) => a + b;

let result = addNum(1, 12);
