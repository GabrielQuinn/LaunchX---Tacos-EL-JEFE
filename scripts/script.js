const images = [ // Images to be used in gallery
    "./Imagenes/shrimp_tacos.jpg",
    "./Imagenes/ingredientes.jpg",
    "./Imagenes/tacos-mexicanos.jpg"
];

// Declare variables
let imgElem = document.getElementById("galleryDisplay");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let imgIndex = 0; // Current image

imgElem.src = images[imgIndex]; // Set starting image

// Left button clicked
leftBtn.addEventListener("click", () => {
    imgIndex-1 < 0 ? imgIndex = images.length : imgIndex -= 1;
    imgElem.src = images[imgIndex]; // Update image
});

// Right button clicked
rightBtn.addEventListener("click", () => {
    imgIndex+1 >= images.length ? imgIndex = 0 : imgIndex += 1;
    imgElem.src = images[imgIndex]; // Update image
});
