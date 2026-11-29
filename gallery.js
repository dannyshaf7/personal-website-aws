const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector(".caption");
const closeButton = lightbox.querySelector(".close");
const nextButton = lightbox.querySelector(".next");
const prevButton = lightbox.querySelector(".prev");
const photos = document.querySelectorAll(".gallery img");
let currentIndex = 0;

photos.forEach(function (photo, index) {
    photo.addEventListener("click", function () {
        currentIndex = index;
        showPhoto(currentIndex);
    })
})

function showPhoto(index) {
    const photo = photos[index];
    // 1. Put this photo's address into the viewer's image
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt;
    // 2. Put this photo's caption into the viewer's caption
    const figure = photo.closest("figure"); // find the figure around this image
    const caption = figure.querySelector("figcaption"); // find figcaption inside it
    lightboxCaption.textContent = caption.textContent;
    // 3. Show the viewer
    lightbox.classList.add("open");
}

function showNext() {
    if (currentIndex >= photos.length -1) { // on last photo, jump to the first
            currentIndex = 0;
        }
        else {
            currentIndex += 1;
        }
        showPhoto(currentIndex);
}

function showPrev() {
    if (currentIndex <= 0) {
            currentIndex = photos.length - 1; // on first photo, jump to the last
        }
        else {
            currentIndex -= 1;
        }
        showPhoto(currentIndex);
}

nextButton.addEventListener("click", showNext);
prevButton.addEventListener("click", showPrev);

closeButton.addEventListener("click", function () {
    lightbox.classList.remove("open");
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        lightbox.classList.remove("open");
    }
    if (lightbox.classList.contains("open")) {
        if (event.key === "ArrowRight") {
            showNext();
        }
        if (event.key === "ArrowLeft") {
            showPrev();
        }
    }
    
});

document.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        lightbox.classList.remove("open");
    }
});