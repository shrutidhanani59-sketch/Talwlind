let images = [
    "img1.jpg",
    "img2.jpg",
    "img3.jpg",
    "img4.jpg",
    "img5.jpg"
];

let gradients = [
    "linear-gradient(135deg, #ff9a9e, #fad0c4)",
    "linear-gradient(135deg, #89f7fe, #66a6ff)",
    "linear-gradient(135deg, #a8e063, #56ab2f)",
    "linear-gradient(135deg, #f6d365, #fda085)",
    "linear-gradient(135deg, #c471f5, #fa71cd)"
];

let titles = [
    "Beautiful Nature",
    "Ocean View",
    "Green Forest",
    "Beautiful Sunset",
    "Purple Sky"
];

let descriptions = [
    "Explore the beauty of nature.",
    "Feel the calmness of the ocean.",
    "Discover the beauty of green forests.",
    "Enjoy the beautiful sunset.",
    "Experience the beauty of the purple sky."
];

let image = document.querySelector("#mainImage");
let title = document.querySelector("#title");
let description = document.querySelector("#description");

let index = 0;

function changeContent() {

    image.classList.remove("slide-down");

    void image.offsetWidth;

    image.src = images[index];

    document.body.style.background = gradients[index];

    title.innerText = titles[index];

    description.innerText = descriptions[index];

    image.classList.add("slide-down");

    index++;

    if (index === images.length) {
        index = 0;
    }
}

changeContent();

setInterval(changeContent, 3000);

changeContent();

setInterval(changeContent, 3000);