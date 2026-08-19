const windowBox = document.querySelector(".window");
const header = document.querySelector(".window-header");

let isDragging = false;
let offsetX = 0;
let offsetY = 0;

header.addEventListener("mousedown", function (e) {

    isDragging = true;

    offsetX = e.clientX - windowBox.offsetLeft;
    offsetY = e.clientY - windowBox.offsetTop;

});

document.addEventListener("mousemove", function (e) {

    if (!isDragging) return;

    windowBox.style.left = `${e.clientX - offsetX}px`;
    windowBox.style.top = `${e.clientY - offsetY}px`;

});

document.addEventListener("mouseup", function () {

    isDragging = false;

});