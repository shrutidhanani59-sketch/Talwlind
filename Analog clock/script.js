const hr = document.querySelector("#hour");
const min = document.querySelector("#min");
const sec = document.querySelector("#sec");

function displayTime() {

    const date = new Date();

    const hh = date.getHours() % 12;
    const mm = date.getMinutes();
    const ss = date.getSeconds();

    const hRotation = 30 * hh + mm / 2 + ss / 120;
    const mRotation = 6 * mm + ss / 10;
    const sRotation = 6 * ss;

    hr.style.transform = `rotate(${hRotation}deg)`;
    min.style.transform = `rotate(${mRotation}deg)`;
    sec.style.transform = `rotate(${sRotation}deg)`;
}

displayTime();
setInterval(displayTime, 1000);