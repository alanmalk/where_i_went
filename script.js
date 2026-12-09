const theSlideShow = document.getElementById('open_the_slideshow'); // Attach to the first photo.
const root = document.documentElement; // Targets :root

theSlideShow.addEventListener('click', () => {
  root.style.setProperty('--slideshow-visibility', "flex"); 
});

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
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex-1].style.display = "block";
  console.log('SlideIndex is now:', slideIndex);
} 

function closeBryceSlideshow() {
  slideIndex = 1;          // Back to the beginning, if we start over
  console.log('After closing the slide show, SlideIndex is now:', slideIndex);
  root.style.setProperty('--slideshow-visibility', 'none');
}
