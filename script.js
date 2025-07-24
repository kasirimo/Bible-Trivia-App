const boxes = document.querySelectorAll(".container > div");
const btn = document.getElementById("btn");

let slides = 1;
show(slides);

document.addEventListener("DOMContentLoaded", () => {
    btn.addEventListener("click", plusSlides);
}
);

function plusSlides() {
    show(slides += 1);
}

function show(n) {
    let i;

    if (n > boxes.length) {
        slides = 1;
    }

    if (n < 1) {
        slides = boxes.length;
    }

    for (i = 0; i < boxes.length; i++) {
        boxes[i].style.display = "none";
    }

    boxes[slides-1].style.display = "block";
}

setInterval(() => {
    plusSlides();
}, 3000)