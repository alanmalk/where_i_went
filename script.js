// List your slideshow images here
const images = [
  "photos/small_bryce/Bryce-Selected - 1.jpeg",
  "photos/small_bryce/Bryce-Selected - 2.jpeg",
  "photos/small_bryce/Bryce-Selected - 3.jpeg",
  "photos/small_bryce/Bryce-Selected - 4.jpeg",
  "photos/small_bryce/Bryce-Selected - 5.jpeg",
  "photos/small_bryce/Bryce-Selected - 6.jpeg",
];

let currentIndex = 0;
const modal = document.getElementById("slideshowModal");
const slideImage = document.getElementById("slideImage");

function openSlideshow(index) {
  currentIndex = index;
  slideImage.src = images[currentIndex];
  modal.style.display = "flex"; // Shows the modal and centers the image
}

function closeSlideshow() {
  modal.style.display = "none";
}

function changeSlide(step) {
  currentIndex = (currentIndex + step + images.length) % images.length; // Loops cleanly
  slideImage.src = images[currentIndex];
}

///////////////////////////////////////

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
} 
