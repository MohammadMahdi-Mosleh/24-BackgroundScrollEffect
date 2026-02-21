// DOM VARIABLES
const bgImg = document.querySelector(".bg-image") as HTMLDivElement;

window.addEventListener("scroll", updateImage);

function updateImage() {
    bgImg.style.opacity = String(1 - (window.pageYOffset / 600));
    bgImg.style.backgroundSize = String(100 - (window.pageYOffset / 10)) + "%";

}