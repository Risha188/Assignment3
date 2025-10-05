const boxes = document.getElementsByClassName('box');
const greet = document.getElementById('greet');
const h1 = document.getElementById('h1');
const input = document.getElementById('input');

for(let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click",() => {
        boxes[i].style.backgroundColor = boxes[i].innerText
    })
}

greet.addEventListener("click",() => {
    h1.innerText = "Hello," + input.value;
})
