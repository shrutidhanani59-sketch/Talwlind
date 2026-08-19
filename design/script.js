let images = [
    "img1.jpg",
    "img2.jpg",
    "img3.jpg",
    "img4.jpg",
    "img5.jpg"
];

let titles = [
    "ORANGE PIE",
    "BLUEBERRY PIE",
    "STRAWBERRY PIE",
    "KIWI PIE",
    "APPLE PIE"
];

let index = 0;

let mainImage = document.querySelector("#mainImage");
let title = document.querySelector("#title");
let next = document.querySelector("#next");


function changeImage() {

    // Fade out
    mainImage.style.opacity = "0";

    setTimeout(function () {

        index++;

        // Last image પછી ફરી first image
        if (index >= images.length) {
            index = 0;
        }

        // Image change
        mainImage.src = images[index];

        // Title change
        title.innerText = titles[index];

        // Fade in
        mainImage.style.opacity = "1";

    }, 700);
}


/* Automatic change */

let sliderInterval = setInterval(changeImage, 3000);


/* Next button */

next.onclick = function () {

    clearInterval(sliderInterval);

    changeImage();

    sliderInterval = setInterval(changeImage, 3000);
};