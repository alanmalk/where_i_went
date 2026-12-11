let activeSlideshow = null;
let slideIndex = 1;
document.querySelectorAll('.slideshow-wrapper').forEach((wrapper) => {
  const trigger = wrapper.querySelector('.slideshowtrigger');
  const container = wrapper.querySelector('.slideshow-container');
  const prevButton = container.querySelector('.prev');
  const nextButton = container.querySelector('.next');
  const closeButton = container.querySelector('.close-slideshow');
  const slides = container.getElementsByClassName('mySlides');

  // Automatically create and populate "1 / N" counter badges
  Array.from(slides).forEach((slide, index) => {
    let numberText = slide.querySelector('.numbertext');
    if (!numberText) {
      numberText = document.createElement('div');
      numberText.className = 'numbertext';
      slide.prepend(numberText);
    }
    numberText.textContent = `${index + 1} / ${slides.length}`;
  });
  
  function showSlides(n) {
    if (slides.length === 0) return;
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = 'none';
    }
    slides[slideIndex - 1].style.display = 'block';
    console.log('SlideIndex is now:', slideIndex);
  }
  
document.addEventListener('keydown', (event) => {
  console.log('Event Listener recorded a keydown event:', event);
  // Ignore key presses if the user is typing inside a form field
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    return;
  }
  if (event.key === 'ArrowRight') {
    nextButton?.click();
  } else if (event.key === 'ArrowLeft') {
    prevButton?.click();
  } else if (event.key === 'Escape') {
    closeBryceSlideshow();
  }
  console.log('Event Listener failed to act on keydown event:', event);
});

  // Next control
  function plusSlides(n) {
    showSlides(slideIndex += n);
  }
  
// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}


  function closeAnySlideshow() {
    slideIndex = 1;
    showSlides(slideIndex);
    container.style.setProperty('--slideshow-visibility', 'none');
    if (activeSlideshow?.close === closeAnySlideshow) {
      activeSlideshow = null;
    }
    console.log('After closing the slide show, SlideIndex is now:', slideIndex);
  }

    function openAnySlideshow() {
    // If another slideshow is already open, close it first
    if (activeSlideshow && activeSlideshow.close !== closeAnySlideshow) {
      activeSlideshow.close();
    }

    // Set the CSS variable on THIS container instead of :root
    container.style.setProperty('--slideshow-visibility', 'flex');
    activeSlideshow = { nextButton, prevButton, close: closeAnySlideshow };

    container.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center'
    });
  }

  // Event Listeners scoped to this specific slideshow
  trigger?.addEventListener('click', openAnySlideshow);
  prevButton?.addEventListener('click', () => plusSlides(-1));
  nextButton?.addEventListener('click', () => plusSlides(1));
  closeButton?.addEventListener('click', closeAnySlideshow);
)};
